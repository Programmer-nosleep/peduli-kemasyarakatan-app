import { router } from "expo-router";
import { FlatList, Text } from "react-native";
import { Container } from "../../components/Container";
import { OutlineButton, PrimaryButton } from "../../components/Button";
import { Card } from "../../components/Card";
import { Badge } from "../../components/Badge";
import { useApp } from "../../context/AppContext";
import { STATUSES } from "../../constants/statuses";

export default function OfficerHome() {
  const { complaints, setRole } = useApp();

  const assigned = complaints.filter((c) => c.status === STATUSES.DIPROSES);

  return (
    <Container>
      <OutlineButton
        title="Keluar"
        onPress={() => {
          setRole("guest");
          router.replace("/");
        }}
      />

      <Text style={{ fontSize: 16, fontWeight: "800", marginVertical: 10 }}>Daftar Tugas</Text>

      <FlatList
        data={assigned}
        keyExtractor={(i) => i.id_pengaduan}
        ListEmptyComponent={<Text style={{ textAlign: "center", marginTop: 20 }}>Belum ada tugas.</Text>}
        renderItem={({ item }) => (
          <Card>
            <Text style={{ fontSize: 16, fontWeight: "800" }}>{item.judul}</Text>
            <Text>Lokasi: {item.lokasi}</Text>
            <Text>Petugas: {item.id_petugas || "-"}</Text>
            <Badge text={item.status} />
            <PrimaryButton title="Buka Detail & Tindak Lanjut" onPress={() => router.push(`/complaints/${item.id_pengaduan}`)} />
          </Card>
        )}
      />
    </Container>
  );
}
