import React from "react";
import {
  ScrollView,
  TouchableOpacity,
  Text,
  View,
  StyleSheet,
  StyleProp,
  ViewStyle,
} from "react-native";
import { LucideIcon } from "lucide-react-native";
import colors from "@/constants/colors";

interface Category {
  key: string;
  label: string;
  icon?: LucideIcon;
}

interface CategoryPillsProps {
  categories: Category[];
  selected: string;
  onSelect: (key: string) => void;
  style?: StyleProp<ViewStyle>;
}

export function CategoryPills({
  categories,
  selected,
  onSelect,
  style,
}: CategoryPillsProps) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={[styles.scroll, style]}
      contentContainerStyle={styles.content}
    >
      {categories.map((cat) => {
        const Icon = cat.icon;
        const isActive = selected === cat.key;

        return (
          <TouchableOpacity
            key={cat.key}
            style={[styles.pill, isActive && styles.pillActive]}
            onPress={() => onSelect(cat.key)}
          >
            {Icon && (
              <View style={styles.iconWrapper}>
                <Icon
                  size={14}
                  color={isActive ? "#FFF" : colors.textSecondary}
                />
              </View>
            )}
            <Text style={[styles.text, isActive && styles.textActive]}>
              {cat.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    marginHorizontal: -20,
  },
  content: {
    paddingHorizontal: 20,
    gap: 10,
  },
  pill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: colors.card,
  },
  pillActive: {
    backgroundColor: colors.primary,
  },
  iconWrapper: {
    width: 14,
    height: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  text: {
    fontSize: 14,
    fontWeight: "600" as const,
    color: colors.textSecondary,
  },
  textActive: {
    color: "#FFF",
  },
});
