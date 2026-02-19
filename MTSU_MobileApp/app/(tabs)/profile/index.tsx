import React, { useRef, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Animated,
  Switch,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  User,
  Bell,
  Shield,
  HelpCircle,
  LogOut,
  ChevronRight,
  Moon,
  Smartphone,
  BookOpen,
  Car,
  CreditCard,
  Settings,
  Mail,
  MapPin,
  GraduationCap,
  Edit3,
} from "lucide-react-native";

import colors from "@/constants/colors";
import { mockUser } from "@/mocks/data";

const menuSections = [
  {
    title: "Account",
    items: [
      { key: "personal", label: "Personal Information", icon: User },
      { key: "notifications", label: "Notifications", icon: Bell },
      { key: "privacy", label: "Privacy & Security", icon: Shield },
    ],
  },
  {
    title: "Preferences",
    items: [
      { key: "appearance", label: "Appearance", icon: Moon, hasToggle: true },
      { key: "parking", label: "Parking Permit", icon: Car },
      { key: "meal", label: "Meal Plan", icon: CreditCard },
    ],
  },
  {
    title: "Support",
    items: [
      { key: "help", label: "Help Center", icon: HelpCircle },
      { key: "feedback", label: "Send Feedback", icon: Mail },
      { key: "about", label: "About MTSU Connect", icon: Smartphone },
    ],
  },
];

export default function ProfileScreen() {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const [darkMode, setDarkMode] = React.useState(false);

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 500,
      useNativeDriver: true,
    }).start();
  }, [fadeAnim]);

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Animated.View style={[styles.content, { opacity: fadeAnim }]}>
          <View style={styles.header}>
            <Text style={styles.title}>Profile</Text>
            <TouchableOpacity style={styles.settingsBtn}>
              <Settings size={22} color={colors.text} />
            </TouchableOpacity>
          </View>

          <View style={styles.profileCard}>
            <View style={styles.profileTop}>
              <View style={styles.avatarContainer}>
                <Image
                  source={{ uri: mockUser.avatar }}
                  style={styles.avatar}
                />
                <TouchableOpacity style={styles.editAvatarBtn}>
                  <Edit3 size={14} color="#FFF" />
                </TouchableOpacity>
              </View>
              <View style={styles.profileInfo}>
                <Text style={styles.profileName}>{mockUser.name}</Text>
                <Text style={styles.profileId}>{mockUser.studentId}</Text>
                <View style={styles.profileBadge}>
                  <GraduationCap size={12} color={colors.primary} />
                  <Text style={styles.profileBadgeText}>{mockUser.year}</Text>
                </View>
              </View>
            </View>

            <View style={styles.profileDetails}>
              <View style={styles.detailItem}>
                <BookOpen size={16} color={colors.textSecondary} />
                <Text style={styles.detailText}>{mockUser.major}</Text>
              </View>
              <View style={styles.detailItem}>
                <Mail size={16} color={colors.textSecondary} />
                <Text style={styles.detailText}>{mockUser.email}</Text>
              </View>
              <View style={styles.detailItem}>
                <MapPin size={16} color={colors.textSecondary} />
                <Text style={styles.detailText}>Murfreesboro, TN</Text>
              </View>
            </View>

            <View style={styles.statsRow}>
              <View style={styles.statItem}>
                <Text style={styles.statValue}>{mockUser.gpa.toFixed(2)}</Text>
                <Text style={styles.statLabel}>GPA</Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.statItem}>
                <Text style={styles.statValue}>89</Text>
                <Text style={styles.statLabel}>Credits</Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.statItem}>
                <Text style={styles.statValue}>Spring</Text>
                <Text style={styles.statLabel}>Semester</Text>
              </View>
            </View>
          </View>

          <View style={styles.quickActions}>
            <TouchableOpacity style={styles.quickAction}>
              <View
                style={[
                  styles.quickActionIcon,
                  { backgroundColor: colors.primary + "15" },
                ]}
              >
                <CreditCard size={20} color={colors.primary} />
              </View>
              <Text style={styles.quickActionLabel}>ID Card</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.quickAction}>
              <View
                style={[
                  styles.quickActionIcon,
                  { backgroundColor: colors.success + "15" },
                ]}
              >
                <Car size={20} color={colors.success} />
              </View>
              <Text style={styles.quickActionLabel}>Permit</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.quickAction}>
              <View
                style={[
                  styles.quickActionIcon,
                  { backgroundColor: colors.warning + "15" },
                ]}
              >
                <BookOpen size={20} color={colors.warning} />
              </View>
              <Text style={styles.quickActionLabel}>Transcript</Text>
            </TouchableOpacity>
          </View>

          {menuSections.map((section) => (
            <View key={section.title} style={styles.menuSection}>
              <Text style={styles.menuSectionTitle}>{section.title}</Text>
              <View style={styles.menuCard}>
                {section.items.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <TouchableOpacity
                      key={item.key}
                      style={[
                        styles.menuItem,
                        index < section.items.length - 1 &&
                          styles.menuItemBorder,
                      ]}
                    >
                      <View style={styles.menuItemLeft}>
                        <View style={styles.menuItemIcon}>
                          <Icon size={20} color={colors.textSecondary} />
                        </View>
                        <Text style={styles.menuItemLabel}>{item.label}</Text>
                      </View>
                      {item.hasToggle ? (
                        <Switch
                          value={darkMode}
                          onValueChange={setDarkMode}
                          trackColor={{
                            false: colors.border,
                            true: colors.primary,
                          }}
                          thumbColor="#FFF"
                        />
                      ) : (
                        <ChevronRight size={20} color={colors.textMuted} />
                      )}
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>
          ))}

          <TouchableOpacity style={styles.logoutBtn}>
            <LogOut size={20} color={colors.error} />
            <Text style={styles.logoutText}>Sign Out</Text>
          </TouchableOpacity>

          <Text style={styles.version}>MTSU Connect Plus v1.0.0</Text>
        </Animated.View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 40,
  },
  content: {
    padding: 20,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: "800",
    color: colors.text,
  },
  settingsBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.card,
    alignItems: "center",
    justifyContent: "center",
  },
  profileCard: {
    backgroundColor: colors.card,
    borderRadius: 20,
    padding: 20,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 4,
  },
  profileTop: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },
  avatarContainer: {
    position: "relative",
    marginRight: 16,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 3,
    borderColor: colors.primary,
  },
  editAvatarBtn: {
    position: "absolute",
    bottom: 0,
    right: 0,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: colors.card,
  },
  profileInfo: {
    flex: 1,
  },
  profileName: {
    fontSize: 22,
    fontWeight: "700",
    color: colors.text,
    marginBottom: 4,
  },
  profileId: {
    fontSize: 14,
    color: colors.textSecondary,
    marginBottom: 8,
  },
  profileBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    alignSelf: "flex-start",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    backgroundColor: colors.primary + "15",
  },
  profileBadgeText: {
    fontSize: 12,
    fontWeight: "600",
    color: colors.primary,
  },
  profileDetails: {
    gap: 10,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    marginBottom: 16,
  },
  detailItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  detailText: {
    fontSize: 14,
    color: colors.text,
  },
  statsRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  statItem: {
    alignItems: "center",
  },
  statValue: {
    fontSize: 20,
    fontWeight: "800",
    color: colors.text,
  },
  statLabel: {
    fontSize: 12,
    color: colors.textMuted,
    marginTop: 2,
  },
  statDivider: {
    width: 1,
    height: 36,
    backgroundColor: colors.border,
  },
  quickActions: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginBottom: 24,
  },
  quickAction: {
    alignItems: "center",
    gap: 8,
  },
  quickActionIcon: {
    width: 56,
    height: 56,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  quickActionLabel: {
    fontSize: 12,
    fontWeight: "600",
    color: colors.textSecondary,
  },
  menuSection: {
    marginBottom: 24,
  },
  menuSectionTitle: {
    fontSize: 13,
    fontWeight: "600",
    color: colors.textMuted,
    textTransform: "uppercase",
    letterSpacing: 0.5,
    marginBottom: 10,
    marginLeft: 4,
  },
  menuCard: {
    backgroundColor: colors.card,
    borderRadius: 16,
    overflow: "hidden",
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 16,
  },
  menuItemBorder: {
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  menuItemLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  menuItemIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: colors.background,
    alignItems: "center",
    justifyContent: "center",
  },
  menuItemLabel: {
    fontSize: 15,
    fontWeight: "500",
    color: colors.text,
  },
  logoutBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    backgroundColor: colors.error + "10",
    paddingVertical: 16,
    borderRadius: 14,
    marginBottom: 16,
  },
  logoutText: {
    fontSize: 16,
    fontWeight: "600",
    color: colors.error,
  },
  version: {
    fontSize: 12,
    color: colors.textMuted,
    textAlign: "center",
  },
});
