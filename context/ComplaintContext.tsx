import React, { createContext, useContext, useMemo, useState } from "react";

const STATUSES = {
  MENUNGGU_VERIFIKASI: "Menunggu Verifikasi",
  DITOLAK: "Ditolak",
  DIPROSES: "Diproses Petugas",
  SELESAI: "Selesai",
} as const;

type Complaint = {
  id_pengaduan: string;
  id_user: string;
  tanggal: string;
  isi_laporan: string;
  judul: string;
  lokasi: string;
  foto: string;
  status: string;
  tindakLanjut: Array<{
    id_tl: string;
    id_pengaduan: string;
    id_petugas: string;
    tanggal_tl: string;
    keterangan: string;
    status: string;
  }>;
};

type Ctx = {
  complaints: Complaint[];
  addComplaint: (data: {
    isi_laporan: string;
    judul: string;
    lokasi: string;
    foto?: string;
  }) => void;
  updateComplaintStatus: (
    id_pengaduan: string,
    status: string,
    keterangan?: string,
    id_petugas?: string
  ) => void;
  STATUSES: typeof STATUSES;
};

const ComplaintContext = createContext<Ctx | null>(null);

export function ComplaintProvider({ children }: { children: React.ReactNode }) {
  const [complaints, setComplaints] = useState<Complaint[]>([]);

  const addComplaint: Ctx["addComplaint"] = (data) => {
    const newComplaint: Complaint = {
      id_pengaduan: Date.now().toString(),
      id_user: "USER-1",
      tanggal: new Date().toISOString().slice(0, 10),
      isi_laporan: data.isi_laporan,
      judul: data.judul,
      lokasi: data.lokasi,
      foto: data.foto || "-",
      status: STATUSES.MENUNGGU_VERIFIKASI,
      tindakLanjut: [],
    };
    setComplaints((prev) => [newComplaint, ...prev]);
  };

  const updateComplaintStatus: Ctx["updateComplaintStatus"] = (
    id_pengaduan,
    status,
    keterangan,
    id_petugas
  ) => {
    setComplaints((prev) =>
      prev.map((c) =>
        c.id_pengaduan === id_pengaduan
          ? {
              ...c,
              status,
              tindakLanjut:
                keterangan || id_petugas
                  ? [
                      ...c.tindakLanjut,
                      {
                        id_tl: Date.now().toString(),
                        id_pengaduan,
                        id_petugas: id_petugas || "PETUGAS-1",
                        tanggal_tl: new Date().toISOString().slice(0, 10),
                        keterangan: keterangan || "-",
                        status,
                      },
                    ]
                  : c.tindakLanjut,
            }
          : c
      )
    );
  };

  const value = useMemo(
    () => ({ complaints, addComplaint, updateComplaintStatus, STATUSES }),
    [complaints]
  );

  return (
    <ComplaintContext.Provider value={value}>
      {children}
    </ComplaintContext.Provider>
  );
}

export function useComplaints() {
  const ctx = useContext(ComplaintContext);
  if (!ctx) throw new Error("useComplaints must be used inside ComplaintProvider");
  return ctx;
}
