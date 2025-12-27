import { router } from "expo-router";
import { FlatList, Text } from "react-native";
import { Container } from "../../components/Container";
import { PrimaryButton, OutlineButton } from "../../components/Button";
import { Card } from "../../components/Card";
import { Badge } from "../../components/Badge";
import { useApp } from "../../context/AppContext";

export default function CitizenHome() {
  const { complaints, setRole } = useApp();
  const my = complaints.filter((c) => c.id_masyarakat === "USER-1");

  return (
    <Container>
      <PrimaryButton title="Buat Pengaduan Baru" onPress={() => router.push("/citizen/create")} />
      <OutlineButton
        title="Keluar"
        onPress={() => {
          setRole("guest");
          router.replace("/");
        }}
      />

      <Text style={{ fontSize: 16, fontWeight: "800", marginVertical: 10 }}>Pengaduan Saya</Text>

      <FlatList
        data={my}
        keyExtractor={(i) => i.id_pengaduan}
        ListEmptyComponent={<Text style={{ textAlign: "center", marginTop: 20 }}>Belum ada pengaduan.</Text>}
        renderItem={({ item }) => (
          <Card>
            <Text style={{ fontSize: 16, fontWeight: "800" }}>{item.judul}</Text>
            <Text>Tanggal: {item.tanggal}</Text>
            <Text>Lokasi: {item.lokasi}</Text>
            <Badge text={item.status} />
            <PrimaryButton title="Lihat Detail" onPress={() => router.push(`/complaints/${item.id_pengaduan}`)} />
          </Card>
        )}
      />
    </Container>
  );
}
