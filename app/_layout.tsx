import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

import { useColorScheme } from '@/hooks/use-color-scheme';
import { ComplaintProvider } from '@/context/ComplaintContext';
import { AppProvider } from '@/context/AppContext';

export const unstable_settings = {
  anchor: '(tabs)',
};

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return ( 
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <AppProvider>
        <Stack>
          <Stack.Screen name="index" options={{ title: "Pilih Peran" }} />
          <Stack.Screen name="citizen/index" options={{ title: "Masyarakat" }} />
          <Stack.Screen name="citizen/create" options={{ title: "Buat Pengaduan" }} />
          <Stack.Screen name="admin/index" options={{ title: "Admin" }} />
          <Stack.Screen name="officer/index" options={{ title: "Petugas" }} />
          <Stack.Screen name="leader/index" options={{ title: "Pimpinan" }} />
          <Stack.Screen name="complaints/[id]" options={{ title: "Detail Pengaduan" }} />
        </Stack>
      </AppProvider>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}
