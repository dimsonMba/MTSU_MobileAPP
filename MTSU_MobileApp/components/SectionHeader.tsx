import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  StyleProp,
  ViewStyle,
} from "react-native";
import { ChevronRight } from "lucide-react-native";
import colors from "@/constants/colors";

interface SectionHeaderProps {
  title: string;
  actionText?: string;
  onAction?: () => void;
  showChevron?: boolean;
  style?: StyleProp<ViewStyle>;
}

export function SectionHeader({
  title,
  actionText,
  onAction,
  showChevron = false,
  style,
}: SectionHeaderProps) {
  return (
    <View style={[styles.container, style]}>
      <Text style={styles.title}>{title}</Text>
      {actionText && (
        <TouchableOpacity style={styles.actionBtn} onPress={onAction}>
          <Text style={styles.actionText}>{actionText}</Text>
          {showChevron && <ChevronRight size={16} color={colors.primary} />}
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 14,
  },
  title: {
    fontSize: 18,
    fontWeight: "700" as const,
    color: colors.text,
  },
  actionBtn: {
    flexDirection: "row",
    alignItems: "center",
  },
  actionText: {
    fontSize: 14,
    fontWeight: "600" as const,
    color: colors.primary,
  },
});
