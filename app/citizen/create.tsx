import { router } from "expo-router";
import { Alert, Text } from "react-native";
import { Container } from "../../components/Container";
import { PrimaryButton } from "../../components/Button";
import { Field } from "../../components/Field";
import { useApp } from "../../context/AppContext";
import { useState } from "react";

export default function CreateComplaint() {
  const { createComplaint, categories } = useApp();
  const [judul, setJudul] = useState("");
  const [isi, setIsi] = useState("");
  const [lokasi, setLokasi] = useState("");
  const [foto, setFoto] = useState("");
  const [idKategori, setIdKategori] = useState(categories[0]?.id_kategori || "");

  const submit = () => {
    if (!judul || !isi || !lokasi) {
      Alert.alert("Validasi", "Judul, isi laporan, dan lokasi wajib diisi.");
      return;
    }
    createComplaint({ judul, isi_laporan: isi, lokasi, foto, id_kategori: idKategori });
    Alert.alert("Sukses", "Pengaduan terkirim.");
    router.back();
  };

  return (
    <Container>
      <Text style={{ fontSize: 16, fontWeight: "800", marginBottom: 10 }}>Form Pengaduan</Text>

      <Field label="Judul" value={judul} onChangeText={setJudul} placeholder="Contoh: Jalan berlubang" />
      <Field label="Isi Laporan" value={isi} onChangeText={setIsi} multiline placeholder="Ceritakan detailnya..." />
      <Field label="Lokasi" value={lokasi} onChangeText={setLokasi} placeholder="Alamat / patokan" />
      <Field label="Foto (opsional)" value={foto} onChangeText={setFoto} placeholder="Link / nama file" />
      <Field label="ID Kategori (sementara)" value={idKategori} onChangeText={setIdKategori} placeholder="KAT-1" />

      <PrimaryButton title="Kirim" onPress={submit} />
    </Container>
  );
}
