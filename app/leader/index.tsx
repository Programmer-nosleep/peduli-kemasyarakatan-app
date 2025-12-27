import { router } from "expo-router";
import { Text, View } from "react-native";
import { Container } from "../../components/Container";
import { OutlineButton } from "../../components/Button";
import { Card } from "../../components/Card";
import { useApp } from "../../context/AppContext";
import { STATUSES } from "../../constants/statuses";

export default function LeaderHome() {
  const { complaints, setRole } = useApp();

  const total = complaints.length;
  const menunggu = complaints.filter((c) => c.status === STATUSES.MENUNGGU_VERIFIKASI).length;
  const diproses = complaints.filter((c) => c.status === STATUSES.DIPROSES).length;
  const selesai = complaints.filter((c) => c.status === STATUSES.SELESAI).length;
  const ditolak = complaints.filter((c) => c.status === STATUSES.DITOLAK).length;

  return (
    <Container>
      <OutlineButton
        title="Keluar"
        onPress={() => {
          setRole("guest");
          router.replace("/");
        }}
      />

      <Card>
        <Text style={{ fontSize: 16, fontWeight: "800", marginBottom: 8 }}>Rekap Pengaduan</Text>
        <View style={{ gap: 4 }}>
          <Text>Total: {total}</Text>
          <Text>Menunggu: {menunggu}</Text>
          <Text>Diproses: {diproses}</Text>
          <Text>Selesai: {selesai}</Text>
          <Text>Ditolak: {ditolak}</Text>
        </View>
      </Card>

      <Text style={{ marginTop: 8 }}>
        Ini cocok buat pimpinan: monitor performa pelayanan & beban kerja.
      </Text>
    </Container>
  );
}
