import { router } from "expo-router";
import { Text, StyleSheet } from "react-native";
import { Container } from "../components/Container";
import { PrimaryButton } from "../components/Button";
import { useApp } from "../context/AppContext";

export default function RoleSelection() {
  const { setRole } = useApp();

  return (
    <Container>
      <Text style={s.title}>Sistem Informasi Pengaduan Masyarakat</Text>
      <Text style={s.sub}>Pilih peran untuk mencoba alur sistem</Text>

      <PrimaryButton
        title="Masuk sebagai Masyarakat"
        onPress={() => {
          setRole("citizen");
          router.replace("/citizen");
        }}
      />
      <PrimaryButton
        title="Masuk sebagai Admin"
        onPress={() => {
          setRole("admin");
          router.replace("/admin");
        }}
      />
      <PrimaryButton
        title="Masuk sebagai Petugas"
        onPress={() => {
          setRole("officer");
          router.replace("/officer");
        }}
      />
      <PrimaryButton
        title="Masuk sebagai Pimpinan"
        onPress={() => {
          setRole("leader");
          router.replace("/leader");
        }}
      />
    </Container>
  );
}

const s = StyleSheet.create({
  title: { fontSize: 22, fontWeight: "800", textAlign: "center", marginTop: 8 },
  sub: { fontSize: 14, textAlign: "center", marginBottom: 16, marginTop: 6 },
});
