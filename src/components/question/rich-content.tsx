import { splitRich } from "@/lib/exam/rich-text"
import { cn } from "@/lib/utils"

/**
 * Render teks soal/opsi/pembahasan: teks biasa di-escape React (pre-wrap), blok <svg>
 * dirender inline. SVG WAJIB sudah disanitasi di server (sanitizeRichText) — data soal
 * hanya sampai ke komponen ini lewat question-cache / halaman server yang menyanitasi.
 * Gambar responsif: maksimal selebar wadah, tinggi mengikuti rasio viewBox,
 * warna currentColor mengikuti tema terang/gelap.
 */
export function RichContent({ text, className, inline = false }: { text: string; className?: string; inline?: boolean }) {
  const segments = splitRich(text)
  const Wrapper = inline ? "span" : "div"
  return (
    <Wrapper className={cn("leading-relaxed whitespace-pre-wrap break-words", className)}>
      {segments.map((s, i) =>
        s.kind === "text" ? (
          <span key={i}>{s.value}</span>
        ) : (
          <span
            key={i}
            role="img"
            className={cn(
              "my-2 block max-w-full overflow-x-auto text-foreground [&>svg]:h-auto [&>svg]:max-w-full",
              inline && "inline-block align-middle"
            )}
            // Aman: sudah melewati sanitizer allowlist SVG (src/lib/exam/svg.ts) di server.
            dangerouslySetInnerHTML={{ __html: s.value }}
          />
        )
      )}
    </Wrapper>
  )
}
