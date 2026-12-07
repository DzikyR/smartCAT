/**
 * Teks soal "kaya": teks biasa yang boleh memuat blok <svg>…</svg> (soal TIU figural,
 * matriks 3×3). Modul ini TANPA dependensi agar aman dipakai di komponen klien —
 * sanitasi ada di ./svg.ts (server) dan sudah dijalankan sebelum teks sampai ke klien.
 */

export type RichSegment = { kind: "text"; value: string } | { kind: "svg"; value: string }

const SVG_BLOCK = /<svg[\s>][\s\S]*?<\/svg\s*>/gi

/** Pisah teks menjadi bagian teks & SVG. Teks dirender ter-escape oleh React. */
export function splitRich(text: string): RichSegment[] {
  const out: RichSegment[] = []
  let last = 0
  for (const m of text.matchAll(SVG_BLOCK)) {
    const at = m.index ?? 0
    if (at > last) out.push({ kind: "text", value: text.slice(last, at) })
    out.push({ kind: "svg", value: m[0] })
    last = at + m[0].length
  }
  if (last < text.length) out.push({ kind: "text", value: text.slice(last) })
  return out
}

export const hasSvg = (text: string | null | undefined) => !!text && /<svg[\s>]/i.test(text)

/** Teks tanpa SVG (untuk ringkasan, judul, ekspor Excel). */
export function plainText(text: string | null | undefined, svgLabel = "[gambar]") {
  return (text ?? "").replace(SVG_BLOCK, ` ${svgLabel} `).replace(/[ \t]+/g, " ").trim()
}
