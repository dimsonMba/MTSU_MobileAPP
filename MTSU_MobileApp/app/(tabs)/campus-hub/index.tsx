import React, { useRef, useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Animated,
  Dimensions,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  Newspaper,
  Trophy,
  Calendar,
  Users,
  Bell,
  ChevronRight,
  MapPin,
  Clock,
} from "lucide-react-native";

import colors from "@/constants/colors";
import { mockEvents, mockNews, campusAlerts } from "@/mocks/data";

const { width } = Dimensions.get("window");

const categories = [
  { key: "all", label: "All", icon: Newspaper },
  { key: "sports", label: "Sports", icon: Trophy },
  { key: "events", label: "Events", icon: Calendar },
  { key: "clubs", label: "Clubs", icon: Users },
];

const sportsUpdates = [
  {
    id: "1",
    sport: "Football",
    result: "Blue Raiders 28 - WKU 21",
    status: "Win",
    date: "Jan 28",
  },
  {
    id: "2",
    sport: "Basketball",
    result: "vs. UAB - 7:00 PM",
    status: "Upcoming",
    date: "Feb 3",
  },
  {
    id: "3",
    sport: "Volleyball",
    result: "MTSU 3 - FIU 1",
    status: "Win",
    date: "Jan 25",
  },
];

export default function CampusHubScreen() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 500,
      useNativeDriver: true,
    }).start();
  }, [fadeAnim]);

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "sports":
        return colors.success;
      case "academic":
        return colors.primary;
      case "social":
        return colors.warning;
      case "career":
        return colors.info;
      default:
        return colors.textSecondary;
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Animated.View style={[styles.content, { opacity: fadeAnim }]}>
          <View style={styles.header}>
            <Text style={styles.title}>Campus Hub</Text>
            <TouchableOpacity style={styles.notificationBtn}>
              <Bell size={22} color={colors.text} />
              <View style={styles.notificationBadge}>
                <Text style={styles.badgeText}>2</Text>
              </View>
            </TouchableOpacity>
          </View>

          {campusAlerts.length > 0 && (
            <View style={styles.alertsSection}>
              {campusAlerts.map((alert) => (
                <View
                  key={alert.id}
                  style={[
                    styles.alertCard,
                    {
                      backgroundColor:
                        alert.type === "warning"
                          ? colors.warning + "15"
                          : colors.info + "15",
                    },
                  ]}
                >
                  <Bell
                    size={16}
                    color={
                      alert.type === "warning" ? colors.warning : colors.info
                    }
                  />
                  <Text style={styles.alertText}>{alert.message}</Text>
                </View>
              ))}
            </View>
          )}

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.categoriesScroll}
            contentContainerStyle={styles.categoriesContent}
          >
            {categories.map((cat) => {
              const Icon = cat.icon;
              const isActive = selectedCategory === cat.key;
              return (
                <TouchableOpacity
                  key={cat.key}
                  style={[
                    styles.categoryBtn,
                    isActive && styles.categoryBtnActive,
                  ]}
                  onPress={() => setSelectedCategory(cat.key)}
                >
                  <Icon
                    size={16}
                    color={isActive ? "#FFF" : colors.textSecondary}
                  />
                  <Text
                    style={[
                      styles.categoryText,
                      isActive && styles.categoryTextActive,
                    ]}
                  >
                    {cat.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>

          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Latest News</Text>
              <TouchableOpacity>
                <Text style={styles.seeAllText}>See all</Text>
              </TouchableOpacity>
            </View>

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              pagingEnabled
              snapToInterval={width - 60}
              decelerationRate="fast"
              contentContainerStyle={styles.newsScroll}
            >
              {mockNews.map((news) => (
                <TouchableOpacity key={news.id} style={styles.newsCard}>
                  <Image
                    source={{ uri: news.image }}
                    style={styles.newsImage}
                  />
                  <View style={styles.newsOverlay} />
                  <View style={styles.newsContent}>
                    <View style={styles.newsCategoryBadge}>
                      <Text style={styles.newsCategoryText}>
                        {news.category}
                      </Text>
                    </View>
                    <Text style={styles.newsTitle}>{news.title}</Text>
                    <Text style={styles.newsDate}>{news.date}</Text>
                  </View>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>

          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Blue Raiders Sports</Text>
              <TouchableOpacity style={styles.seeAllBtn}>
                <Text style={styles.seeAllText}>Schedule</Text>
                <ChevronRight size={16} color={colors.primary} />
              </TouchableOpacity>
            </View>

            {sportsUpdates.map((sport) => (
              <View key={sport.id} style={styles.sportCard}>
                <View style={styles.sportLeft}>
                  <Trophy
                    size={20}
                    color={
                      sport.status === "Win" ? colors.success : colors.primary
                    }
                  />
                </View>
                <View style={styles.sportInfo}>
                  <Text style={styles.sportName}>{sport.sport}</Text>
                  <Text style={styles.sportResult}>{sport.result}</Text>
                </View>
                <View style={styles.sportRight}>
                  <View
                    style={[
                      styles.statusBadge,
                      {
                        backgroundColor:
                          sport.status === "Win"
                            ? colors.success + "15"
                            : colors.primary + "15",
                      },
                    ]}
                  >
                    <Text
                      style={[
                        styles.statusText,
                        {
                          color:
                            sport.status === "Win"
                              ? colors.success
                              : colors.primary,
                        },
                      ]}
                    >
                      {sport.status}
                    </Text>
                  </View>
                  <Text style={styles.sportDate}>{sport.date}</Text>
                </View>
              </View>
            ))}
          </View>

          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Upcoming Events</Text>
              <TouchableOpacity style={styles.seeAllBtn}>
                <Text style={styles.seeAllText}>Calendar</Text>
                <ChevronRight size={16} color={colors.primary} />
              </TouchableOpacity>
            </View>

            {mockEvents.map((event) => (
              <TouchableOpacity key={event.id} style={styles.eventCard}>
                <View style={styles.eventDate}>
                  <Text style={styles.eventDateDay}>
                    {event.date.split(" ")[1]}
                  </Text>
                  <Text style={styles.eventDateMonth}>
                    {event.date.split(" ")[0]}
                  </Text>
                </View>
                <View style={styles.eventInfo}>
                  <View
                    style={[
                      styles.eventCategoryDot,
                      { backgroundColor: getCategoryColor(event.category) },
                    ]}
                  />
                  <View style={styles.eventDetails}>
                    <Text style={styles.eventTitle}>{event.title}</Text>
                    <View style={styles.eventMeta}>
                      <MapPin size={12} color={colors.textMuted} />
                      <Text style={styles.eventLocation}>{event.location}</Text>
                    </View>
                    <View style={styles.eventMeta}>
                      <Clock size={12} color={colors.textMuted} />
                      <Text style={styles.eventTime}>{event.time}</Text>
                    </View>
                  </View>
                </View>
                <ChevronRight size={20} color={colors.textMuted} />
              </TouchableOpacity>
            ))}
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Student Organizations</Text>
            <View style={styles.orgsGrid}>
              {[
                { name: "ACM Club", members: 120, icon: "💻" },
                { name: "Photography", members: 85, icon: "📸" },
                { name: "Debate Team", members: 45, icon: "🎤" },
                { name: "Robotics", members: 60, icon: "🤖" },
              ].map((org, index) => (
                <TouchableOpacity key={index} style={styles.orgCard}>
                  <Text style={styles.orgIcon}>{org.icon}</Text>
                  <Text style={styles.orgName}>{org.name}</Text>
                  <Text style={styles.orgMembers}>{org.members} members</Text>
                </TouchableOpacity>
              ))}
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
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "800",
    color: colors.text,
  },
  notificationBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.card,
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },
  notificationBadge: {
    position: "absolute",
    top: 6,
    right: 6,
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: colors.error,
    alignItems: "center",
    justifyContent: "center",
  },
  badgeText: {
    fontSize: 10,
    fontWeight: "700",
    color: "#FFF",
  },
  alertsSection: {
    gap: 10,
    marginBottom: 20,
  },
  alertCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    padding: 12,
    borderRadius: 12,
  },
  alertText: {
    flex: 1,
    fontSize: 13,
    color: colors.text,
  },
  categoriesScroll: {
    marginBottom: 24,
    marginHorizontal: -20,
  },
  categoriesContent: {
    paddingHorizontal: 20,
    gap: 10,
  },
  categoryBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: colors.card,
  },
  categoryBtnActive: {
    backgroundColor: colors.primary,
  },
  categoryText: {
    fontSize: 14,
    fontWeight: "600",
    color: colors.textSecondary,
  },
  categoryTextActive: {
    color: "#FFF",
  },
  section: {
    marginBottom: 28,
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
  seeAllBtn: {
    flexDirection: "row",
    alignItems: "center",
  },
  seeAllText: {
    fontSize: 14,
    fontWeight: "600",
    color: colors.primary,
  },
  newsScroll: {
    gap: 14,
  },
  newsCard: {
    width: width - 60,
    height: 180,
    borderRadius: 20,
    overflow: "hidden",
    marginRight: 14,
  },
  newsImage: {
    width: "100%",
    height: "100%",
    position: "absolute",
  },
  newsOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.4)",
  },
  newsContent: {
    flex: 1,
    justifyContent: "flex-end",
    padding: 16,
  },
  newsCategoryBadge: {
    alignSelf: "flex-start",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    backgroundColor: "rgba(255,255,255,0.25)",
    marginBottom: 8,
  },
  newsCategoryText: {
    fontSize: 11,
    fontWeight: "600",
    color: "#FFF",
  },
  newsTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#FFF",
    marginBottom: 4,
  },
  newsDate: {
    fontSize: 12,
    color: "rgba(255,255,255,0.8)",
  },
  sportCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.card,
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
  },
  sportLeft: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: colors.background,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  sportInfo: {
    flex: 1,
  },
  sportName: {
    fontSize: 14,
    fontWeight: "600",
    color: colors.text,
  },
  sportResult: {
    fontSize: 13,
    color: colors.textSecondary,
    marginTop: 2,
  },
  sportRight: {
    alignItems: "flex-end",
    gap: 4,
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  statusText: {
    fontSize: 11,
    fontWeight: "700",
  },
  sportDate: {
    fontSize: 11,
    color: colors.textMuted,
  },
  eventCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.card,
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
  },
  eventDate: {
    width: 50,
    height: 50,
    borderRadius: 12,
    backgroundColor: colors.primary + "15",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  eventDateDay: {
    fontSize: 18,
    fontWeight: "800",
    color: colors.primary,
  },
  eventDateMonth: {
    fontSize: 11,
    fontWeight: "600",
    color: colors.primary,
    textTransform: "uppercase",
  },
  eventInfo: {
    flex: 1,
    flexDirection: "row",
    alignItems: "flex-start",
  },
  eventCategoryDot: {
    width: 4,
    height: 40,
    borderRadius: 2,
    marginRight: 10,
  },
  eventDetails: {
    flex: 1,
  },
  eventTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: colors.text,
    marginBottom: 4,
  },
  eventMeta: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    marginTop: 2,
  },
  eventLocation: {
    fontSize: 12,
    color: colors.textMuted,
  },
  eventTime: {
    fontSize: 12,
    color: colors.textMuted,
  },
  orgsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
    marginTop: 14,
  },
  orgCard: {
    width: "47%",
    backgroundColor: colors.card,
    borderRadius: 14,
    padding: 16,
    alignItems: "center",
  },
  orgIcon: {
    fontSize: 28,
    marginBottom: 8,
  },
  orgName: {
    fontSize: 14,
    fontWeight: "600",
    color: colors.text,
  },
  orgMembers: {
    fontSize: 12,
    color: colors.textMuted,
    marginTop: 2,
  },
});
