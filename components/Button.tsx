import React from "react";
import { TouchableOpacity, Text, StyleSheet } from "react-native";

export function PrimaryButton({ title, onPress }: { title: string; onPress: () => void }) {
  return (
    <TouchableOpacity style={s.primary} onPress={onPress}>
      <Text style={s.primaryText}>{title}</Text>
    </TouchableOpacity>
  );
}

export function OutlineButton({ title, onPress }: { title: string; onPress: () => void }) {
  return (
    <TouchableOpacity style={s.outline} onPress={onPress}>
      <Text style={s.outlineText}>{title}</Text>
    </TouchableOpacity>
  );
}

const s = StyleSheet.create({
  primary: {
    backgroundColor: "#2563eb",
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 10,
    marginBottom: 8,
    alignItems: "center",
  },
  primaryText: { color: "#fff", fontWeight: "700" },

  outline: {
    borderWidth: 1,
    borderColor: "#ef4444",
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 10,
    marginBottom: 8,
    alignItems: "center",
  },
  outlineText: { color: "#ef4444", fontWeight: "700" },
});
