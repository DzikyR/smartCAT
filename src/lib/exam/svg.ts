import sanitizeHtml from "sanitize-html"
import { splitRich } from "./rich-text"

/**
 * Sanitasi SVG inline (allowlist) untuk soal figural. Yang diizinkan hanya elemen
 * gambar dasar & atributnya — tanpa script, foreignObject, image, use, a, animate,
 * atribut on*, style, maupun href. url(...) hanya boleh menunjuk id internal (#…).
 * Dipanggil saat soal disimpan DAN saat soal disajikan (pertahanan berlapis).
 */

const SVG_TAGS = [
  "svg",
  "g",
  "defs",
  "title",
  "desc",
  "rect",
  "circle",
  "ellipse",
  "line",
  "polyline",
  "polygon",
  "path",
  "text",
  "tspan",
  "pattern",
  "marker",
  "clipPath",
  "mask",
  "linearGradient",
  "radialGradient",
  "stop",
]

const PRESENTATION = [
  "fill",
  "fill-opacity",
  "fill-rule",
  "stroke",
  "stroke-width",
  "stroke-opacity",
  "stroke-dasharray",
  "stroke-dashoffset",
  "stroke-linecap",
  "stroke-linejoin",
  "stroke-miterlimit",
  "opacity",
  "transform",
  "clip-path",
  "clip-rule",
  "mask",
  "marker-start",
  "marker-mid",
  "marker-end",
  "font-size",
  "font-family",
  "font-weight",
  "font-style",
  "text-anchor",
  "dominant-baseline",
  "letter-spacing",
  "visibility",
  "id",
  "role",
  "aria-label",
  "aria-hidden",
]

const GEOMETRY = ["x", "y", "x1", "y1", "x2", "y2", "cx", "cy", "r", "rx", "ry", "width", "height", "points", "d", "dx", "dy", "rotate", "pathLength"]

const ALLOWED_ATTRS: Record<string, string[]> = {
  svg: [...PRESENTATION, "viewBox", "preserveAspectRatio", "xmlns", "width", "height", "x", "y"],
  pattern: [...PRESENTATION, ...GEOMETRY, "patternUnits", "patternContentUnits", "patternTransform", "viewBox"],
  marker: [...PRESENTATION, "markerWidth", "markerHeight", "markerUnits", "refX", "refY", "orient", "viewBox"],
  clipPath: [...PRESENTATION, "clipPathUnits"],
  mask: [...PRESENTATION, ...GEOMETRY, "maskUnits", "maskContentUnits"],
  linearGradient: [...PRESENTATION, "x1", "y1", "x2", "y2", "gradientUnits", "gradientTransform"],
  radialGradient: [...PRESENTATION, "cx", "cy", "r", "fx", "fy", "gradientUnits", "gradientTransform"],
  stop: ["offset", "stop-color", "stop-opacity", "id"],
  "*": [...PRESENTATION, ...GEOMETRY],
}

/** Batas ukuran satu blok SVG (soal matriks 3×3 yang wajar < 20 KB). */
export const MAX_SVG_LENGTH = 40_000

const UNSAFE_URL = /url\(\s*(?!['"]?#)[^)]*\)/gi
const UNSAFE_SCHEME = /(?:javascript|vbscript|data)\s*:/gi

function cleanSvg(svg: string): string {
  if (svg.length > MAX_SVG_LENGTH) return ""
  // Buang isi elemen berbahaya tanpa memandang huruf besar/kecil (parser dibuat case-sensitive demi viewBox/clipPath).
  const stripped = svg.replace(/<(script|style|foreignObject|noscript|iframe|object|embed)\b[\s\S]*?<\/\1\s*>/gi, "")
  const cleaned = sanitizeHtml(stripped, {
    allowedTags: SVG_TAGS,
    allowedAttributes: ALLOWED_ATTRS,
    allowedSchemes: [],
    allowProtocolRelative: false,
    disallowedTagsMode: "discard",
    nonTextTags: ["script", "style", "textarea", "option", "foreignObject", "noscript"],
    selfClosing: [],
    parser: { lowerCaseTags: false, lowerCaseAttributeNames: false, recognizeSelfClosing: true },
  })
    .replace(UNSAFE_URL, "none")
    .replace(UNSAFE_SCHEME, "")
    .trim()
  if (!/^<svg[\s>]/.test(cleaned)) return ""
  return responsive(cleaned)
}

/**
 * Agar responsif: root <svg> wajib punya viewBox; lebar tetap diganti dengan lebar
 * viewBox (dibatasi CSS max-width:100%), tinggi dihapus agar mengikuti rasio.
 */
function responsive(svg: string) {
  return svg.replace(/^<svg([^>]*)>/, (_m, attrs: string) => {
    let a = attrs
    const width = /\swidth="([\d.]+)(?:px)?"/.exec(a)?.[1]
    const height = /\sheight="([\d.]+)(?:px)?"/.exec(a)?.[1]
    if (!/\sviewBox="/.test(a) && width && height) a += ` viewBox="0 0 ${width} ${height}"`
    const vbWidth = /\sviewBox="\s*[-\d.]+[\s,]+[-\d.]+[\s,]+([\d.]+)/.exec(a)?.[1]
    a = a.replace(/\s(width|height)="[^"]*"/g, "")
    if (vbWidth) a += ` width="${Math.min(Number(vbWidth), 640)}"`
    if (!/\sxmlns="/.test(a)) a += ` xmlns="http://www.w3.org/2000/svg"`
    if (!/\srole="/.test(a)) a += ` role="img"`
    return `<svg${a}>`
  })
}

/**
 * Sanitasi teks soal/opsi/pembahasan: bagian teks dibiarkan (di-escape React saat
 * render), setiap blok <svg> dibersihkan; blok yang tidak lolos dibuang.
 */
export function sanitizeRichText(text: string): string {
  if (!/<svg[\s>]/i.test(text)) return text
  return splitRich(text)
    .map((s) => (s.kind === "svg" ? cleanSvg(s.value) : s.value))
    .join("")
}

/** Opsi [{id,text}] dengan teks tersanitasi. */
export function sanitizeOptions<T extends { text: string }>(options: T[] | null | undefined): T[] | null {
  return options ? options.map((o) => ({ ...o, text: sanitizeRichText(o.text) })) : null
}
