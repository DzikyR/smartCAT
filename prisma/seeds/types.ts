/** Bentuk soal seeder SKD CPNS 2026 (dikonversi ke Question/ExamQuestion oleh seed-cpns2026.ts). */
export type Letter = "A" | "B" | "C" | "D" | "E"

type Base = {
  topic: string
  /** 1 = Mudah, 2 = Sedang, 3 = Sulit */
  difficulty: 1 | 2 | 3
  prompt: string
  /** Tepat 5 pilihan A–E; boleh memuat <svg> */
  options: [string, string, string, string, string]
  pembahasan: string
}

/** TWK / TIU: satu kunci, benar = 5. */
export type SeedPG = Base & { subtes: "TWK" | "TIU"; key: Letter }

/** TKP: bobot 1–5 untuk A–E, tiap nilai tepat sekali. */
export type SeedTKP = Base & { subtes: "TKP"; scores: [number, number, number, number, number] }

export type SeedQuestion = SeedPG | SeedTKP
