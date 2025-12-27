import React from "react";
import { SafeAreaView, View, StyleSheet } from "react-native";

export function Container({ children }: { children: React.ReactNode }) {
  return (
    <SafeAreaView style={s.safe}>
      <View style={s.wrap}>{children}</View>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#f5f7fb" },
  wrap: { flex: 1, padding: 16 },
});
