import * as P1_TWK from "./seed-twk"
import * as P1_TIU from "./seed-tiu"
import * as P1_TKP from "./seed-tkp"
import * as P2_TWK from "./paket2/seed-twk"
import * as P2_TIU from "./paket2/seed-tiu"
import * as P2_TKP from "./paket2/seed-tkp"
import * as P3_TWK from "./paket3/seed-twk"
import * as P3_TIU from "./paket3/seed-tiu"
import * as P3_TKP from "./paket3/seed-tkp"
import * as P4_TWK from "./paket4/seed-twk"
import * as P4_TIU from "./paket4/seed-tiu"
import * as P4_TKP from "./paket4/seed-tkp"
import * as P5_TWK from "./paket5/seed-twk"
import * as P5_TIU from "./paket5/seed-tiu"
import * as P5_TKP from "./paket5/seed-tkp"
import type { SeedQuestion } from "./types"

/** Paket soal yang tersedia. Tambah paket baru = tambah folder prisma/seeds/paketN + satu baris di sini. */
export const PACKAGES: Record<string, { TWK: SeedQuestion[]; TIU: SeedQuestion[]; TKP: SeedQuestion[] }> = {
  "1": { TWK: P1_TWK.TWK_QUESTIONS, TIU: P1_TIU.TIU_QUESTIONS, TKP: P1_TKP.TKP_QUESTIONS },
  "2": { TWK: P2_TWK.TWK_QUESTIONS, TIU: P2_TIU.TIU_QUESTIONS, TKP: P2_TKP.TKP_QUESTIONS },
  "3": { TWK: P3_TWK.TWK_QUESTIONS, TIU: P3_TIU.TIU_QUESTIONS, TKP: P3_TKP.TKP_QUESTIONS },
  "4": { TWK: P4_TWK.TWK_QUESTIONS, TIU: P4_TIU.TIU_QUESTIONS, TKP: P4_TKP.TKP_QUESTIONS },
  "5": { TWK: P5_TWK.TWK_QUESTIONS, TIU: P5_TIU.TIU_QUESTIONS, TKP: P5_TKP.TKP_QUESTIONS },
}
