import { useLocalSearchParams, router } from "expo-router";
import { Alert, FlatList, Text, View } from "react-native";
import { useState } from "react";
import { Container } from "../../components/Container";
import { Card } from "../../components/Card";
import { Badge } from "../../components/Badge";
import { Field } from "../../components/Field";
import { PrimaryButton, OutlineButton } from "../../components/Button";
import { useApp } from "../../context/AppContext";
import { STATUSES } from "../../constants/statuses";

export default function ComplaintDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const {
    role,
    getComplaintById,
    adminVerify,
    officerAddResponse,
    addComment,
    categories,
    officers,
  } = useApp();

  const complaint = getComplaintById(String(id));

  const [alasan, setAlasan] = useState("");
  const [idKategori, setIdKategori] = useState(complaint?.id_kategori || categories[0]?.id_kategori || "");
  const [idPetugas, setIdPetugas] = useState(complaint?.id_petugas || officers[0]?.id_petugas || "");
  const [tanggapan, setTanggapan] = useState("");
  const [komentar, setKomentar] = useState("");

  if (!complaint) {
    return (
      <Container>
        <Text>Pengaduan tidak ditemukan.</Text>
        <OutlineButton title="Kembali" onPress={() => router.back()} />
      </Container>
    );
  }

  const kategoriNama =
    categories.find((k) => k.id_kategori === complaint.id_kategori)?.nama || "-";

  return (
    <Container>
      <Card>
        <Text style={{ fontSize: 18, fontWeight: "900" }}>{complaint.judul}</Text>
        <Text>Tanggal: {complaint.tanggal}</Text>
        <Text>Lokasi: {complaint.lokasi}</Text>
        <Text>Kategori: {kategoriNama} ({complaint.id_kategori || "-"})</Text>
        <Text>Petugas: {complaint.id_petugas || "-"}</Text>
        <Badge text={complaint.status} />

        <Text style={{ marginTop: 10, fontWeight: "800" }}>Isi Laporan</Text>
        <Text>{complaint.isi_laporan}</Text>
      </Card>

      {/* ACTION BY ROLE */}
      {role === "admin" && complaint.status === STATUSES.MENUNGGU_VERIFIKASI && (
        <Card>
          <Text style={{ fontSize: 16, fontWeight: "900", marginBottom: 6 }}>Aksi Admin</Text>

          <Field
            label="ID Kategori"
            value={idKategori}
            onChangeText={setIdKategori}
            placeholder="KAT-1"
          />
          <Field
            label="Assign Petugas (ID)"
            value={idPetugas}
            onChangeText={setIdPetugas}
            placeholder="PET-1"
          />

          <PrimaryButton
            title="Setujui & Proses"
            onPress={() => {
              adminVerify({
                id_pengaduan: complaint.id_pengaduan,
                approve: true,
                id_kategori: idKategori,
                id_petugas: idPetugas,
              });
              Alert.alert("Sukses", "Pengaduan diteruskan ke petugas.");
            }}
          />

          <Field
            label="Alasan penolakan"
            value={alasan}
            onChangeText={setAlasan}
            placeholder="Contoh: data kurang lengkap"
          />
          <OutlineButton
            title="Tolak"
            onPress={() => {
              adminVerify({
                id_pengaduan: complaint.id_pengaduan,
                approve: false,
                alasan,
              });
              Alert.alert("OK", "Pengaduan ditolak.");
            }}
          />
        </Card>
      )}

      {role === "officer" && complaint.status === STATUSES.DIPROSES && (
        <Card>
          <Text style={{ fontSize: 16, fontWeight: "900", marginBottom: 6 }}>Aksi Petugas</Text>
          <Field
            label="Tulis tanggapan / tindak lanjut"
            value={tanggapan}
            onChangeText={setTanggapan}
            multiline
            placeholder="Contoh: sudah ditinjau, dilakukan perbaikan..."
          />

          <PrimaryButton
            title="Tambah Tanggapan"
            onPress={() => {
              if (!tanggapan.trim()) return Alert.alert("Validasi", "Isi tanggapan dulu.");
              officerAddResponse({
                id_pengaduan: complaint.id_pengaduan,
                id_petugas: complaint.id_petugas || "PET-1",
                isi_tanggapan: tanggapan,
              });
              setTanggapan("");
              Alert.alert("Sukses", "Tanggapan ditambahkan.");
            }}
          />

          <PrimaryButton
            title="Tanggapan + Tandai Selesai"
            onPress={() => {
              if (!tanggapan.trim()) return Alert.alert("Validasi", "Isi tanggapan dulu.");
              officerAddResponse({
                id_pengaduan: complaint.id_pengaduan,
                id_petugas: complaint.id_petugas || "PET-1",
                isi_tanggapan: tanggapan,
                markDone: true,
              });
              setTanggapan("");
              Alert.alert("Sukses", "Ditandai selesai.");
            }}
          />
        </Card>
      )}

      {(role === "citizen" || role === "admin" || role === "officer") && (
        <Card>
          <Text style={{ fontSize: 16, fontWeight: "900", marginBottom: 6 }}>Komentar</Text>
          <Field
            label="Tulis komentar"
            value={komentar}
            onChangeText={setKomentar}
            multiline
            placeholder="Tambah info / pertanyaan..."
          />
          <PrimaryButton
            title="Kirim Komentar"
            onPress={() => {
              if (!komentar.trim()) return Alert.alert("Validasi", "Isi komentar dulu.");
              addComment({
                id_pengaduan: complaint.id_pengaduan,
                oleh:
                  role === "citizen" ? "USER-1" : role === "admin" ? "ADMIN-1" : "PET-1",
                isi: komentar,
              });
              setKomentar("");
              Alert.alert("Sukses", "Komentar ditambahkan.");
            }}
          />

          <Text style={{ fontWeight: "800", marginTop: 10, marginBottom: 6 }}>Riwayat komentar</Text>
          <FlatList
            data={complaint.komentar}
            keyExtractor={(i) => i.id_komentar}
            ListEmptyComponent={<Text>Tidak ada komentar.</Text>}
            renderItem={({ item }) => (
              <View style={{ marginBottom: 8 }}>
                <Text style={{ fontWeight: "800" }}>{item.oleh} • {item.tanggal}</Text>
                <Text>{item.isi}</Text>
              </View>
            )}
          />
        </Card>
      )}

      {/* TIMELINE */}
      <Card>
        <Text style={{ fontSize: 16, fontWeight: "900", marginBottom: 6 }}>Timeline</Text>
        <FlatList
          data={complaint.timeline}
          keyExtractor={(i) => i.id}
          ListEmptyComponent={<Text>Belum ada timeline.</Text>}
          renderItem={({ item }) => (
            <View style={{ marginBottom: 10 }}>
              <Text style={{ fontWeight: "900" }}>
                {item.tanggal} • {item.tipe} • {item.oleh}
              </Text>
              {item.status ? <Badge text={item.status} /> : null}
              <Text>{item.isi}</Text>
            </View>
          )}
        />
      </Card>

      <OutlineButton title="Kembali" onPress={() => router.back()} />
    </Container>
  );
}
