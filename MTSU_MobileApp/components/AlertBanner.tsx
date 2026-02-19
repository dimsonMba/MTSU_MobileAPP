import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  StyleProp,
  ViewStyle,
} from "react-native";
import { AlertCircle, Bell, Info, X } from "lucide-react-native";
import colors from "@/constants/colors";

type AlertType = "warning" | "info" | "error" | "success";

interface AlertBannerProps {
  message: string;
  type?: AlertType;
  onDismiss?: () => void;
  style?: StyleProp<ViewStyle>;
}

const alertConfig: Record<
  AlertType,
  { bg: string; icon: string; color: string }
> = {
  warning: { bg: colors.warning + "15", icon: "alert", color: colors.warning },
  info: { bg: colors.info + "15", icon: "info", color: colors.info },
  error: { bg: colors.error + "15", icon: "alert", color: colors.error },
  success: { bg: colors.success + "15", icon: "bell", color: colors.success },
};

export function AlertBanner({
  message,
  type = "warning",
  onDismiss,
  style,
}: AlertBannerProps) {
  const config = alertConfig[type];

  const IconComponent =
    type === "info" ? Info : type === "success" ? Bell : AlertCircle;

  return (
    <View style={[styles.container, { backgroundColor: config.bg }, style]}>
      <IconComponent size={16} color={config.color} />
      <Text style={styles.text} numberOfLines={2}>
        {message}
      </Text>
      {onDismiss && (
        <TouchableOpacity onPress={onDismiss} style={styles.dismissBtn}>
          <X size={16} color={colors.textMuted} />
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 12,
    gap: 10,
  },
  text: {
    flex: 1,
    fontSize: 13,
    color: colors.text,
  },
  dismissBtn: {
    padding: 4,
  },
});
