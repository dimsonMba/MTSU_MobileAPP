import React from "react";
import { View, StyleSheet, ViewStyle, StyleProp } from "react-native";
import colors from "@/constants/colors";

interface CardProps {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  variant?: "default" | "primary" | "outlined";
  padding?: number;
}

export function Card({
  children,
  style,
  variant = "default",
  padding = 16,
}: CardProps) {
  return (
    <View
      style={[
        styles.card,
        variant === "primary" && styles.cardPrimary,
        variant === "outlined" && styles.cardOutlined,
        { padding },
        style,
      ]}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
  },
  cardPrimary: {
    backgroundColor: colors.primary,
  },
  cardOutlined: {
    backgroundColor: "transparent",
    borderWidth: 1,
    borderColor: colors.border,
    shadowOpacity: 0,
    elevation: 0,
  },
});
