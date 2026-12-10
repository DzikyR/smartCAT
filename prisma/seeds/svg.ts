/** Pembangun SVG figural seeder TIU (inline, currentColor, viewBox) — dipakai semua paket. */
export const BLACK = "currentColor"
export const WHITE = "none"

export const svg = (w: number, h: number, body: string) =>
  `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round">${body}</svg>`

export const text = (x: number, y: number, s: string, size = 22) =>
  `<text x="${x}" y="${y}" font-size="${size}" font-family="sans-serif" font-weight="bold" text-anchor="middle" dominant-baseline="middle" fill="currentColor" stroke="none">${s}</text>`

export const frame = (size = 80) => `<rect x="1" y="1" width="${size - 2}" height="${size - 2}" rx="6" stroke-opacity="0.35"/>`

/** Satu panel 80×80 sebagai opsi. */
export const panel = (inner: string) => svg(80, 80, frame() + inner)

/** Deret panel 80×80 dengan teks pemisah, mis. analogi "A : B = C : ?". */
export function strip(items: (string | { sep: string })[]) {
  let x = 0
  let body = ""
  for (const it of items) {
    if (typeof it === "string") {
      body += `<g transform="translate(${x} 0)">${frame()}${it}</g>`
      x += 88
    } else {
      body += text(x + 10, 40, it.sep, 24)
      x += 20
    }
  }
  return svg(x - 8, 80, body)
}

export const QUESTION = text(40, 42, "?", 34)
export const rot = (deg: number, inner: string, cx = 40, cy = 40) => (deg % 360 === 0 ? inner : `<g transform="rotate(${deg} ${cx} ${cy})">${inner}</g>`)

export const hexPoints = (cx: number, cy: number, r: number) =>
  Array.from({ length: 6 }, (_, k) => {
    const a = (Math.PI / 3) * k
    return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`
  }).join(" ")
export const polyPoints = (cx: number, cy: number, r: number, n: number) =>
  Array.from({ length: n }, (_, k) => {
    const a = -Math.PI / 2 + ((2 * Math.PI) / n) * k
    return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`
  }).join(" ")

export const dots = (n: number, y = 46, spacing = 9) =>
  Array.from({ length: n }, (_, i) => `<circle cx="${40 + (i - (n - 1) / 2) * spacing}" cy="${y}" r="3" fill="currentColor" stroke="none"/>`).join("")

/** Kisi 3×3 kecil di panel 80×80 dengan sel terarsir [baris, kolom]. */
export const grid3 = (shaded: [number, number][]) => {
  let body = ""
  for (let r = 0; r < 3; r++)
    for (let c = 0; c < 3; c++) {
      const on = shaded.some(([sr, sc]) => sr === r && sc === c)
      body += `<rect x="${10 + 20 * c}" y="${10 + 20 * r}" width="20" height="20" fill="${on ? BLACK : WHITE}"/>`
    }
  return body
}

/** Matriks 3×3 sel 70×70; sel terakhir ditandai "?". */
export function matrix(cells: string[]) {
  let body = ""
  cells.forEach((c, i) => {
    const x = (i % 3) * 76
    const y = Math.floor(i / 3) * 76
    body += `<g transform="translate(${x} ${y})"><rect x="1" y="1" width="68" height="68" rx="5" stroke-opacity="0.35"/>${i === 8 ? text(35, 37, "?", 30) : c}</g>`
  })
  return svg(222, 222, body)
}
export const mPanel = (inner: string) => svg(70, 70, `<rect x="1" y="1" width="68" height="68" rx="5" stroke-opacity="0.35"/>${inner}`)
