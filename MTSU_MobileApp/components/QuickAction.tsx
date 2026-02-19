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

interface QuickActionProps {
  icon: React.ReactNode;
  label: string;
  iconBgColor?: string;
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
}

export function QuickAction({
  icon,
  label,
  iconBgColor = colors.primary + "15",
  onPress,
  style,
}: QuickActionProps) {
  return (
    <TouchableOpacity style={[styles.container, style]} onPress={onPress}>
      <View style={[styles.iconContainer, { backgroundColor: iconBgColor }]}>
        {icon}
      </View>
      <Text style={styles.label}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    gap: 8,
  },
  iconContainer: {
    width: 56,
    height: 56,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  label: {
    fontSize: 12,
    fontWeight: "500" as const,
    color: colors.textSecondary,
  },
});
