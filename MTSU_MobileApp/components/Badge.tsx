import React from "react";
import { View, Text, StyleSheet, StyleProp, ViewStyle } from "react-native";
import colors from "@/constants/colors";

type BadgeVariant =
  | "success"
  | "warning"
  | "error"
  | "info"
  | "primary"
  | "default";

interface BadgeProps {
  label: string;
  variant?: BadgeVariant;
  size?: "small" | "medium";
  style?: StyleProp<ViewStyle>;
}

const variantColors: Record<BadgeVariant, { bg: string; text: string }> = {
  success: { bg: colors.success + "20", text: colors.success },
  warning: { bg: colors.warning + "20", text: colors.warning },
  error: { bg: colors.error + "20", text: colors.error },
  info: { bg: colors.info + "20", text: colors.info },
  primary: { bg: colors.primary + "20", text: colors.primary },
  default: { bg: colors.border, text: colors.textSecondary },
};

export function Badge({
  label,
  variant = "default",
  size = "medium",
  style,
}: BadgeProps) {
  const colorSet = variantColors[variant];

  return (
    <View
      style={[
        styles.badge,
        size === "small" && styles.badgeSmall,
        { backgroundColor: colorSet.bg },
        style,
      ]}
    >
      <Text
        style={[
          styles.text,
          size === "small" && styles.textSmall,
          { color: colorSet.text },
        ]}
      >
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  badgeSmall: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
  },
  text: {
    fontSize: 13,
    fontWeight: "700" as const,
  },
  textSmall: {
    fontSize: 11,
  },
});
