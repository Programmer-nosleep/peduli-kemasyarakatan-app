export const STATUSES = {
  MENUNGGU_VERIFIKASI: 'MENUNGGU_VERIFIKASI',
  DITOLAK : "Ditolak",
  DIPROSES: "Diproses Petugas",
  SELESAI: "Selesai",
}

export type StatusValue = (typeof STATUSES)[keyof typeof STATUSES];
