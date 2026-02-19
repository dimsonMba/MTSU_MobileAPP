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
import { useRouter } from "expo-router";
import {
  FileText,
  Briefcase,
  Target,
  TrendingUp,
  ChevronRight,
  Sparkles,
  Calendar,
  MapPin,
  Building,
  Star,
} from "lucide-react-native";

import colors from "@/constants/colors";

const mockInternships = [
  {
    id: "1",
    company: "Google",
    position: "Software Engineering Intern",
    location: "Mountain View, CA",
    logo: "https://images.unsplash.com/photo-1573804633927-bfcbcd909acd?w=80&h=80&fit=crop",
    deadline: "Feb 15, 2026",
    saved: true,
  },
  {
    id: "2",
    company: "Microsoft",
    position: "Product Management Intern",
    location: "Redmond, WA",
    logo: "https://images.unsplash.com/photo-1633419461186-7d40a38105ec?w=80&h=80&fit=crop",
    deadline: "Feb 20, 2026",
    saved: false,
  },
  {
    id: "3",
    company: "Amazon",
    position: "Data Science Intern",
    location: "Seattle, WA",
    logo: "https://images.unsplash.com/photo-1523474253046-8cd2748b5fd2?w=80&h=80&fit=crop",
    deadline: "Mar 1, 2026",
    saved: true,
  },
];

const careerTips = [
  {
    id: "1",
    title: "Resume Keywords",
    description: "Optimize for ATS systems",
    icon: "📝",
  },
  {
    id: "2",
    title: "Interview Prep",
    description: "STAR method guide",
    icon: "🎯",
  },
  {
    id: "3",
    title: "Networking",
    description: "LinkedIn optimization",
    icon: "🤝",
  },
];

export default function CareerScreen() {
  const router = useRouter();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(20)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 500,
        useNativeDriver: true,
      }),
    ]).start();
  }, [fadeAnim, slideAnim]);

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
            <Text style={styles.title}>Career Vault</Text>
            <Text style={styles.subtitle}>Your career accelerator</Text>
          </View>

          <TouchableOpacity
            style={styles.resumeCard}
            onPress={() => router.push("/career/resume-builder")}
          >
            <View style={styles.resumeIconContainer}>
              <FileText size={28} color="#FFF" />
            </View>
            <View style={styles.resumeInfo}>
              <Text style={styles.resumeTitle}>Resume Builder</Text>
              <Text style={styles.resumeSubtitle}>
                Create & tailor your resume with AI
              </Text>
            </View>
            <View style={styles.resumeArrow}>
              <ChevronRight size={24} color="#FFF" />
            </View>
            <View style={styles.resumeAiBadge}>
              <Sparkles size={12} color={colors.primary} />
              <Text style={styles.resumeAiText}>AI Powered</Text>
            </View>
          </TouchableOpacity>

          <View style={styles.statsGrid}>
            <View style={styles.statCard}>
              <View
                style={[
                  styles.statIcon,
                  { backgroundColor: colors.success + "15" },
                ]}
              >
                <Target size={20} color={colors.success} />
              </View>
              <Text style={styles.statValue}>12</Text>
              <Text style={styles.statLabel}>Applications</Text>
            </View>
            <View style={styles.statCard}>
              <View
                style={[
                  styles.statIcon,
                  { backgroundColor: colors.info + "15" },
                ]}
              >
                <Briefcase size={20} color={colors.info} />
              </View>
              <Text style={styles.statValue}>3</Text>
              <Text style={styles.statLabel}>Interviews</Text>
            </View>
            <View style={styles.statCard}>
              <View
                style={[
                  styles.statIcon,
                  { backgroundColor: colors.warning + "15" },
                ]}
              >
                <TrendingUp size={20} color={colors.warning} />
              </View>
              <Text style={styles.statValue}>85%</Text>
              <Text style={styles.statLabel}>Profile Score</Text>
            </View>
          </View>

          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Saved Opportunities</Text>
              <TouchableOpacity>
                <Text style={styles.seeAllText}>See all</Text>
              </TouchableOpacity>
            </View>

            {mockInternships.map((job) => (
              <TouchableOpacity key={job.id} style={styles.jobCard}>
                <Image source={{ uri: job.logo }} style={styles.jobLogo} />
                <View style={styles.jobInfo}>
                  <Text style={styles.jobPosition}>{job.position}</Text>
                  <View style={styles.jobMeta}>
                    <Building size={12} color={colors.textMuted} />
                    <Text style={styles.jobCompany}>{job.company}</Text>
                  </View>
                  <View style={styles.jobMeta}>
                    <MapPin size={12} color={colors.textMuted} />
                    <Text style={styles.jobLocation}>{job.location}</Text>
                  </View>
                </View>
                <View style={styles.jobRight}>
                  {job.saved && (
                    <Star
                      size={16}
                      color={colors.warning}
                      fill={colors.warning}
                    />
                  )}
                  <View style={styles.deadlineBadge}>
                    <Calendar size={10} color={colors.error} />
                    <Text style={styles.deadlineText}>{job.deadline}</Text>
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Career Resources</Text>
            <View style={styles.tipsGrid}>
              {careerTips.map((tip) => (
                <TouchableOpacity key={tip.id} style={styles.tipCard}>
                  <Text style={styles.tipIcon}>{tip.icon}</Text>
                  <Text style={styles.tipTitle}>{tip.title}</Text>
                  <Text style={styles.tipDescription}>{tip.description}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <View style={styles.upcomingSection}>
            <Text style={styles.sectionTitle}>Upcoming Events</Text>
            <View style={styles.eventCard}>
              <View style={styles.eventDate}>
                <Text style={styles.eventDay}>15</Text>
                <Text style={styles.eventMonth}>FEB</Text>
              </View>
              <View style={styles.eventInfo}>
                <Text style={styles.eventTitle}>MTSU Career Fair 2026</Text>
                <Text style={styles.eventLocation}>Student Union Ballroom</Text>
                <Text style={styles.eventTime}>10:00 AM - 4:00 PM</Text>
              </View>
              <TouchableOpacity style={styles.rsvpBtn}>
                <Text style={styles.rsvpText}>RSVP</Text>
              </TouchableOpacity>
            </View>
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
    marginBottom: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: "800",
    color: colors.text,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 15,
    color: colors.textSecondary,
  },
  resumeCard: {
    backgroundColor: colors.primary,
    borderRadius: 20,
    padding: 20,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
    overflow: "hidden",
  },
  resumeIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 16,
    backgroundColor: "rgba(255,255,255,0.2)",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 16,
  },
  resumeInfo: {
    flex: 1,
  },
  resumeTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#FFF",
  },
  resumeSubtitle: {
    fontSize: 13,
    color: "rgba(255,255,255,0.8)",
    marginTop: 4,
  },
  resumeArrow: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(255,255,255,0.2)",
    alignItems: "center",
    justifyContent: "center",
  },
  resumeAiBadge: {
    position: "absolute",
    top: 12,
    right: 12,
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: "#FFF",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  resumeAiText: {
    fontSize: 10,
    fontWeight: "700",
    color: colors.primary,
  },
  statsGrid: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 24,
  },
  statCard: {
    flex: 1,
    backgroundColor: colors.card,
    borderRadius: 16,
    padding: 16,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
  },
  statIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 10,
  },
  statValue: {
    fontSize: 22,
    fontWeight: "800",
    color: colors.text,
  },
  statLabel: {
    fontSize: 11,
    color: colors.textMuted,
    marginTop: 2,
  },
  section: {
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 14,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: colors.text,
  },
  seeAllText: {
    fontSize: 14,
    fontWeight: "600",
    color: colors.primary,
  },
  jobCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.card,
    borderRadius: 16,
    padding: 14,
    marginBottom: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.03,
    shadowRadius: 4,
    elevation: 1,
  },
  jobLogo: {
    width: 48,
    height: 48,
    borderRadius: 12,
    marginRight: 12,
    backgroundColor: colors.background,
  },
  jobInfo: {
    flex: 1,
  },
  jobPosition: {
    fontSize: 14,
    fontWeight: "600",
    color: colors.text,
    marginBottom: 4,
  },
  jobMeta: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    marginTop: 2,
  },
  jobCompany: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  jobLocation: {
    fontSize: 11,
    color: colors.textMuted,
  },
  jobRight: {
    alignItems: "flex-end",
    gap: 8,
  },
  deadlineBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    backgroundColor: colors.error + "10",
  },
  deadlineText: {
    fontSize: 10,
    fontWeight: "600",
    color: colors.error,
  },
  tipsGrid: {
    flexDirection: "row",
    gap: 10,
    marginTop: 14,
  },
  tipCard: {
    flex: 1,
    backgroundColor: colors.card,
    borderRadius: 14,
    padding: 14,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.03,
    shadowRadius: 4,
    elevation: 1,
  },
  tipIcon: {
    fontSize: 24,
    marginBottom: 8,
  },
  tipTitle: {
    fontSize: 13,
    fontWeight: "600",
    color: colors.text,
    textAlign: "center",
  },
  tipDescription: {
    fontSize: 11,
    color: colors.textMuted,
    textAlign: "center",
    marginTop: 2,
  },
  upcomingSection: {
    marginBottom: 24,
  },
  eventCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.card,
    borderRadius: 16,
    padding: 16,
    marginTop: 14,
    borderLeftWidth: 4,
    borderLeftColor: colors.primary,
  },
  eventDate: {
    alignItems: "center",
    marginRight: 16,
  },
  eventDay: {
    fontSize: 28,
    fontWeight: "800",
    color: colors.primary,
  },
  eventMonth: {
    fontSize: 12,
    fontWeight: "600",
    color: colors.textSecondary,
  },
  eventInfo: {
    flex: 1,
  },
  eventTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: colors.text,
  },
  eventLocation: {
    fontSize: 13,
    color: colors.textSecondary,
    marginTop: 4,
  },
  eventTime: {
    fontSize: 12,
    color: colors.textMuted,
    marginTop: 2,
  },
  rsvpBtn: {
    backgroundColor: colors.primary,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  rsvpText: {
    fontSize: 12,
    fontWeight: "700",
    color: "#FFF",
  },
});
