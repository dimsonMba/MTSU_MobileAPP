import React, { useRef, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Animated,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  Bell,
  MessageCircle,
  Users,
  FileText,
  Sparkles,
  ChevronRight,
  MapPin,
  Clock,
  TrendingUp,
  Cloud,
  AlertCircle,
} from "lucide-react-native";

import colors from "@/constants/colors";
import {
  mockUser,
  mockSchedule,
  mockGrades,
  mockStudyGroups,
  weatherData,
  campusAlerts,
} from "@/mocks/data";

export default function HomeScreen() {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(20)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 600,
        useNativeDriver: true,
      }),
    ]).start();
  }, [fadeAnim, slideAnim]);

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning";
    if (hour < 17) return "Good afternoon";
    return "Good evening";
  };

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Animated.View
          style={[
            styles.content,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          <View style={styles.header}>
            <View style={styles.headerLeft}>
              <Image source={{ uri: mockUser.avatar }} style={styles.avatar} />
              <View style={styles.headerText}>
                <Text style={styles.greeting}>{getGreeting()}</Text>
                <Text style={styles.userName}>{mockUser.name}</Text>
              </View>
            </View>
            <TouchableOpacity style={styles.notificationBtn}>
              <Bell size={22} color={colors.text} />
              <View style={styles.notificationBadge} />
            </TouchableOpacity>
          </View>

          {campusAlerts.length > 0 && (
            <View style={styles.alertBanner}>
              <AlertCircle size={16} color={colors.warning} />
              <Text style={styles.alertText} numberOfLines={1}>
                {campusAlerts[0].message}
              </Text>
            </View>
          )}

          <View style={styles.welcomeCard}>
            <View style={styles.welcomeTop}>
              <View>
                <Text style={styles.welcomeProgram}>{mockUser.program}</Text>
                <Text style={styles.welcomeMajor}>{mockUser.major}</Text>
              </View>
              <View style={styles.gpaContainer}>
                <Text style={styles.gpaLabel}>GPA</Text>
                <Text style={styles.gpaValue}>{mockUser.gpa.toFixed(2)}</Text>
              </View>
            </View>
            <View style={styles.welcomeBottom}>
              <View style={styles.welcomeStat}>
                <Text style={styles.statValue}>{mockUser.year}</Text>
                <Text style={styles.statLabel}>Standing</Text>
              </View>
              <View style={styles.welcomeDivider} />
              <View style={styles.welcomeStat}>
                <Text style={styles.statValue}>{mockSchedule.length}</Text>
                <Text style={styles.statLabel}>Classes</Text>
              </View>
              <View style={styles.welcomeDivider} />
              <View style={styles.welcomeStat}>
                <Text style={styles.statValue}>{mockUser.studentId}</Text>
                <Text style={styles.statLabel}>Student ID</Text>
              </View>
            </View>
          </View>

          <View style={styles.bentoGrid}>
            <View style={styles.bentoRow}>
              <View style={[styles.bentoCard, styles.bentoLarge]}>
                <View style={styles.bentoHeader}>
                  <Clock size={18} color={colors.primary} />
                  <Text style={styles.bentoTitle}>Today&#39;s Classes</Text>
                </View>
                {mockSchedule.slice(0, 2).map((classItem, index) => (
                  <View key={classItem.id} style={styles.classItem}>
                    <View
                      style={[
                        styles.classIndicator,
                        { backgroundColor: classItem.color },
                      ]}
                    />
                    <View style={styles.classInfo}>
                      <Text style={styles.className}>{classItem.code}</Text>
                      <Text style={styles.classTime}>{classItem.time}</Text>
                      <View style={styles.classLocation}>
                        <MapPin size={12} color={colors.textMuted} />
                        <Text style={styles.classLocationText}>
                          {classItem.location}
                        </Text>
                      </View>
                    </View>
                  </View>
                ))}
                <TouchableOpacity style={styles.bentoAction}>
                  <Text style={styles.bentoActionText}>View full schedule</Text>
                  <ChevronRight size={16} color={colors.primary} />
                </TouchableOpacity>
              </View>

              <View style={styles.bentoColumn}>
                <View
                  style={[
                    styles.bentoCard,
                    styles.bentoSmall,
                    styles.weatherCard,
                  ]}
                >
                  <Cloud size={28} color="#FFFFFF" />
                  <Text style={styles.weatherTemp}>{weatherData.temp}°F</Text>
                  <Text style={styles.weatherCondition}>
                    {weatherData.condition}
                  </Text>
                </View>

                <View style={[styles.bentoCard, styles.bentoSmall]}>
                  <TrendingUp size={18} color={colors.success} />
                  <Text style={styles.gradeTitle}>Recent Grade</Text>
                  <Text style={styles.gradeValue}>{mockGrades[0].grade}</Text>
                  <Text style={styles.gradeClass}>
                    {mockGrades[0].className}
                  </Text>
                </View>
              </View>
            </View>

            <View style={styles.bentoRow}>
              <View style={[styles.bentoCard, styles.bentoMedium]}>
                <View style={styles.bentoHeader}>
                  <Users size={18} color={colors.primary} />
                  <Text style={styles.bentoTitle}>Study Groups</Text>
                </View>
                {mockStudyGroups.slice(0, 2).map((group) => (
                  <TouchableOpacity key={group.id} style={styles.groupItem}>
                    <Text style={styles.groupAvatar}>{group.avatar}</Text>
                    <View style={styles.groupInfo}>
                      <Text style={styles.groupName}>{group.name}</Text>
                      <Text style={styles.groupMembers}>
                        <Text style={styles.onlineCount}>{group.online}</Text>{" "}
                        online · {group.members} members
                      </Text>
                    </View>
                  </TouchableOpacity>
                ))}
              </View>

              <View style={[styles.bentoCard, styles.bentoMedium]}>
                <View style={styles.bentoHeader}>
                  <TrendingUp size={18} color={colors.primary} />
                  <Text style={styles.bentoTitle}>Grades</Text>
                </View>
                {mockGrades.slice(0, 3).map((grade) => (
                  <View key={grade.id} style={styles.gradeItem}>
                    <View style={styles.gradeItemLeft}>
                      <Text style={styles.gradeItemName}>
                        {grade.assignment}
                      </Text>
                      <Text style={styles.gradeItemClass}>
                        {grade.className}
                      </Text>
                    </View>
                    <View
                      style={[
                        styles.gradeBadge,
                        {
                          backgroundColor:
                            grade.score >= 90
                              ? colors.success + "20"
                              : colors.info + "20",
                        },
                      ]}
                    >
                      <Text
                        style={[
                          styles.gradeBadgeText,
                          {
                            color:
                              grade.score >= 90 ? colors.success : colors.info,
                          },
                        ]}
                      >
                        {grade.grade}
                      </Text>
                    </View>
                  </View>
                ))}
              </View>
            </View>
          </View>

          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.quickActions}>
            <TouchableOpacity style={styles.actionBtn}>
              <View
                style={[
                  styles.actionIcon,
                  { backgroundColor: colors.primary + "15" },
                ]}
              >
                <MessageCircle size={22} color={colors.primary} />
              </View>
              <Text style={styles.actionLabel}>Chat</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionBtn}>
              <View
                style={[
                  styles.actionIcon,
                  { backgroundColor: colors.success + "15" },
                ]}
              >
                <Users size={22} color={colors.success} />
              </View>
              <Text style={styles.actionLabel}>Study Group</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionBtn}>
              <View
                style={[
                  styles.actionIcon,
                  { backgroundColor: colors.warning + "15" },
                ]}
              >
                <FileText size={22} color={colors.warning} />
              </View>
              <Text style={styles.actionLabel}>Upload PDF</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionBtn}>
              <View
                style={[
                  styles.actionIcon,
                  { backgroundColor: colors.info + "15" },
                ]}
              >
                <Sparkles size={22} color={colors.info} />
              </View>
              <Text style={styles.actionLabel}>AI Chat</Text>
            </TouchableOpacity>
          </View>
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
    paddingBottom: 24,
  },
  content: {
    padding: 20,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    marginRight: 12,
  },
  headerText: {
    gap: 2,
  },
  greeting: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  userName: {
    fontSize: 20,
    fontWeight: "700",
    color: colors.text,
  },
  notificationBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.card,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  notificationBadge: {
    position: "absolute",
    top: 10,
    right: 10,
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: colors.error,
    borderWidth: 2,
    borderColor: colors.card,
  },
  alertBanner: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.warning + "15",
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 12,
    marginBottom: 20,
    gap: 10,
  },
  alertText: {
    flex: 1,
    fontSize: 13,
    color: colors.text,
  },
  welcomeCard: {
    backgroundColor: colors.primary,
    borderRadius: 20,
    padding: 20,
    marginBottom: 20,
  },
  welcomeTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 20,
  },
  welcomeProgram: {
    fontSize: 13,
    color: "rgba(255,255,255,0.7)",
    marginBottom: 4,
  },
  welcomeMajor: {
    fontSize: 22,
    fontWeight: "700",
    color: "#FFFFFF",
  },
  gpaContainer: {
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.15)",
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 12,
  },
  gpaLabel: {
    fontSize: 11,
    color: "rgba(255,255,255,0.7)",
    fontWeight: "600",
  },
  gpaValue: {
    fontSize: 24,
    fontWeight: "800",
    color: "#FFFFFF",
  },
  welcomeBottom: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  welcomeStat: {
    flex: 1,
    alignItems: "center",
  },
  welcomeDivider: {
    width: 1,
    height: 32,
    backgroundColor: "rgba(255,255,255,0.2)",
  },
  statValue: {
    fontSize: 15,
    fontWeight: "700",
    color: "#FFFFFF",
    marginBottom: 2,
  },
  statLabel: {
    fontSize: 11,
    color: "rgba(255,255,255,0.7)",
  },
  bentoGrid: {
    gap: 12,
    marginBottom: 24,
  },
  bentoRow: {
    flexDirection: "row",
    gap: 12,
  },
  bentoColumn: {
    flex: 1,
    gap: 12,
  },
  bentoCard: {
    backgroundColor: colors.card,
    borderRadius: 16,
    padding: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
  },
  bentoLarge: {
    flex: 1.5,
  },
  bentoMedium: {
    flex: 1,
  },
  bentoSmall: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  weatherCard: {
    backgroundColor: colors.primary,
  },
  weatherTemp: {
    fontSize: 28,
    fontWeight: "800",
    color: "#FFFFFF",
    marginTop: 8,
  },
  weatherCondition: {
    fontSize: 12,
    color: "rgba(255,255,255,0.8)",
  },
  bentoHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 12,
  },
  bentoTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: colors.text,
  },
  classItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 12,
  },
  classIndicator: {
    width: 4,
    height: 40,
    borderRadius: 2,
    marginRight: 12,
  },
  classInfo: {
    flex: 1,
  },
  className: {
    fontSize: 14,
    fontWeight: "600",
    color: colors.text,
  },
  classTime: {
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 2,
  },
  classLocation: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    marginTop: 4,
  },
  classLocationText: {
    fontSize: 11,
    color: colors.textMuted,
  },
  bentoAction: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 8,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  bentoActionText: {
    fontSize: 13,
    fontWeight: "600",
    color: colors.primary,
  },
  gradeTitle: {
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 8,
  },
  gradeValue: {
    fontSize: 28,
    fontWeight: "800",
    color: colors.text,
  },
  gradeClass: {
    fontSize: 11,
    color: colors.textMuted,
  },
  groupItem: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  groupAvatar: {
    fontSize: 24,
    marginRight: 10,
  },
  groupInfo: {
    flex: 1,
  },
  groupName: {
    fontSize: 13,
    fontWeight: "600",
    color: colors.text,
  },
  groupMembers: {
    fontSize: 11,
    color: colors.textMuted,
  },
  onlineCount: {
    color: colors.success,
    fontWeight: "600",
  },
  gradeItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  gradeItemLeft: {
    flex: 1,
  },
  gradeItemName: {
    fontSize: 13,
    fontWeight: "500",
    color: colors.text,
  },
  gradeItemClass: {
    fontSize: 11,
    color: colors.textMuted,
  },
  gradeBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  gradeBadgeText: {
    fontSize: 13,
    fontWeight: "700",
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: colors.text,
    marginBottom: 16,
  },
  quickActions: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  actionBtn: {
    alignItems: "center",
    gap: 8,
  },
  actionIcon: {
    width: 56,
    height: 56,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  actionLabel: {
    fontSize: 12,
    fontWeight: "500",
    color: colors.textSecondary,
  },
});
