import { router } from "expo-router";
import { FlatList, Text } from "react-native";
import { Container } from "../../components/Container";
import { OutlineButton, PrimaryButton } from "../../components/Button";
import { Card } from "../../components/Card";
import { Badge } from "../../components/Badge";
import { useApp } from "../../context/AppContext";
import { STATUSES } from "../../constants/statuses";

export default function AdminHome() {
  const { complaints, setRole } = useApp();
  const waiting = complaints.filter((c) => c.status === STATUSES.MENUNGGU_VERIFIKASI);

  return (
    <Container>
      <OutlineButton
        title="Keluar"
        onPress={() => {
          setRole("guest");
          router.replace("/");
        }}
      />

      <Text style={{ fontSize: 16, fontWeight: "800", marginVertical: 10 }}>
        Menunggu Verifikasi
      </Text>

      <FlatList
        data={waiting}
        keyExtractor={(i) => i.id_pengaduan}
        ListEmptyComponent={<Text style={{ textAlign: "center", marginTop: 20 }}>Tidak ada pengaduan baru.</Text>}
        renderItem={({ item }) => (
          <Card>
            <Text style={{ fontSize: 16, fontWeight: "800" }}>{item.judul}</Text>
            <Text>Pelapor: {item.id_masyarakat}</Text>
            <Text>Lokasi: {item.lokasi}</Text>
            <Badge text={item.status} />
            <PrimaryButton title="Buka Detail & Verifikasi" onPress={() => router.push(`/complaints/${item.id_pengaduan}`)} />
          </Card>
        )}
      />
    </Container>
  );
}
