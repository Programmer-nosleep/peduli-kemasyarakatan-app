import React, { createContext, useContext, useMemo, useState } from "react";
import { STATUSES, StatusValue } from "../constants/statuses";
import { CATEGORIES, OFFICERS } from "../constants/seed";

type Role = "guest" | "citizen" | "admin" | "officer" | "leader";

type TimelineItem = {
  id: string;
  tanggal: string;
  tipe: "STATUS" | "TANGGAPAN" | "KOMENTAR";
  oleh: string; // USER-1 / ADMIN-1 / PET-1 dll
  status?: StatusValue;
  isi: string;
};

export type Complaint = {
  id_pengaduan: string;
  id_masyarakat: string;
  judul: string;
  isi_laporan: string;
  lokasi: string;
  foto: string;
  tanggal: string;

  id_kategori?: string;
  status: StatusValue;

  id_petugas?: string; // assigned
  tanggapan: Array<{
    id_tanggapan: string;
    id_petugas: string;
    isi_tanggapan: string;
    tanggal: string;
  }>;
  komentar: Array<{
    id_komentar: string;
    oleh: string;
    isi: string;
    tanggal: string;
  }>;
  timeline: TimelineItem[];
};

type AppCtx = {
  role: Role;
  setRole: (r: Role) => void;

  categories: typeof CATEGORIES;
  officers: typeof OFFICERS;

  complaints: Complaint[];

  createComplaint: (data: {
    judul: string;
    isi_laporan: string;
    lokasi: string;
    foto?: string;
    id_kategori?: string;
  }) => void;

  adminVerify: (args: {
    id_pengaduan: string;
    approve: boolean;
    alasan?: string;
    id_kategori?: string;
    id_petugas?: string;
  }) => void;

  officerAddResponse: (args: {
    id_pengaduan: string;
    id_petugas: string;
    isi_tanggapan: string;
    markDone?: boolean;
  }) => void;

  addComment: (args: {
    id_pengaduan: string;
    oleh: string;
    isi: string;
  }) => void;

  getComplaintById: (id: string) => Complaint | undefined;
};

const Ctx = createContext<AppCtx | null>(null);

const today = () => new Date().toISOString().slice(0, 10);
const uid = () => Date.now().toString();

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [role, setRole] = useState<Role>("guest");
  const [complaints, setComplaints] = useState<Complaint[]>([]);

  const pushTimeline = (c: Complaint, item: Omit<TimelineItem, "id" | "tanggal">) => {
    c.timeline.unshift({
      id: uid(),
      tanggal: today(),
      ...item,
    });
  };

  const createComplaint: AppCtx["createComplaint"] = (data) => {
    const c: Complaint = {
      id_pengaduan: uid(),
      id_masyarakat: "USER-1",
      judul: data.judul,
      isi_laporan: data.isi_laporan,
      lokasi: data.lokasi,
      foto: data.foto || "-",
      tanggal: today(),
      id_kategori: data.id_kategori,
      status: STATUSES.MENUNGGU_VERIFIKASI,
      tanggapan: [],
      komentar: [],
      timeline: [],
    };

    pushTimeline(c, {
      tipe: "STATUS",
      oleh: "USER-1",
      status: STATUSES.MENUNGGU_VERIFIKASI,
      isi: "Pengaduan dibuat dan menunggu verifikasi.",
    });

    setComplaints((prev) => [c, ...prev]);
  };

  const adminVerify: AppCtx["adminVerify"] = ({
    id_pengaduan,
    approve,
    alasan,
    id_kategori,
    id_petugas,
  }) => {
    setComplaints((prev) =>
      prev.map((c) => {
        if (c.id_pengaduan !== id_pengaduan) return c;

        const next = { ...c };

        if (!approve) {
          next.status = STATUSES.DITOLAK;
          pushTimeline(next, {
            tipe: "STATUS",
            oleh: "ADMIN-1",
            status: STATUSES.DITOLAK,
            isi: alasan?.trim() ? `Ditolak: ${alasan}` : "Ditolak oleh admin.",
          });
          return next;
        }

        // approve
        next.status = STATUSES.DIPROSES;
        next.id_kategori = id_kategori || next.id_kategori;
        next.id_petugas = id_petugas || next.id_petugas || OFFICERS[0]?.id_petugas;

        pushTimeline(next, {
          tipe: "STATUS",
          oleh: "ADMIN-1",
          status: STATUSES.DIPROSES,
          isi: `Disetujui & diteruskan ke petugas (${next.id_petugas}).`,
        });

        return next;
      })
    );
  };

  const officerAddResponse: AppCtx["officerAddResponse"] = ({
    id_pengaduan,
    id_petugas,
    isi_tanggapan,
    markDone,
  }) => {
    setComplaints((prev) =>
      prev.map((c) => {
        if (c.id_pengaduan !== id_pengaduan) return c;

        const next = { ...c };

        next.tanggapan = [
          {
            id_tanggapan: uid(),
            id_petugas,
            isi_tanggapan,
            tanggal: today(),
          },
          ...next.tanggapan,
        ];

        pushTimeline(next, {
          tipe: "TANGGAPAN",
          oleh: id_petugas,
          isi: isi_tanggapan,
        });

        if (markDone) {
          next.status = STATUSES.SELESAI;
          pushTimeline(next, {
            tipe: "STATUS",
            oleh: id_petugas,
            status: STATUSES.SELESAI,
            isi: "Pengaduan ditandai selesai.",
          });
        }

        return next;
      })
    );
  };

  const addComment: AppCtx["addComment"] = ({ id_pengaduan, oleh, isi }) => {
    setComplaints((prev) =>
      prev.map((c) => {
        if (c.id_pengaduan !== id_pengaduan) return c;

        const next = { ...c };
        next.komentar = [
          { id_komentar: uid(), oleh, isi, tanggal: today() },
          ...next.komentar,
        ];

        pushTimeline(next, {
          tipe: "KOMENTAR",
          oleh,
          isi,
        });

        return next;
      })
    );
  };

  const getComplaintById: AppCtx["getComplaintById"] = (id) =>
    complaints.find((c) => c.id_pengaduan === id);

  const value = useMemo(
    () => ({
      role,
      setRole,
      categories: CATEGORIES,
      officers: OFFICERS,
      complaints,
      createComplaint,
      adminVerify,
      officerAddResponse,
      addComment,
      getComplaintById,
    }),
    [role, complaints]
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useApp() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useApp harus dipakai di dalam AppProvider");
  return ctx;
}
