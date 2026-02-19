import React from "react";
import {
  TouchableOpacity,
  View,
  Text,
  StyleSheet,
  StyleProp,
  ViewStyle,
} from "react-native";
import colors from "@/constants/colors";

interface IconButtonProps {
  icon: React.ReactNode;
  onPress?: () => void;
  size?: number;
  badge?: number | boolean;
  style?: StyleProp<ViewStyle>;
  variant?: "default" | "primary" | "ghost";
}

export function IconButton({
  icon,
  onPress,
  size = 44,
  badge,
  style,
  variant = "default",
}: IconButtonProps) {
  const hasBadge = badge !== undefined && badge !== false && badge !== 0;

  return (
    <TouchableOpacity
      style={[
        styles.button,
        variant === "primary" && styles.buttonPrimary,
        variant === "ghost" && styles.buttonGhost,
        { width: size, height: size, borderRadius: size / 2 },
        style,
      ]}
      onPress={onPress}
    >
      {icon}
      {hasBadge && (
        <View style={styles.badge}>
          {typeof badge === "number" && (
            <Text style={styles.badgeText}>{badge > 99 ? "99+" : badge}</Text>
          )}
        </View>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: colors.card,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  buttonPrimary: {
    backgroundColor: colors.primary,
  },
  buttonGhost: {
    backgroundColor: "transparent",
    shadowOpacity: 0,
    elevation: 0,
  },
  badge: {
    position: "absolute",
    top: 6,
    right: 6,
    minWidth: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: colors.error,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 4,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: "700" as const,
    color: "#FFF",
  },
});
