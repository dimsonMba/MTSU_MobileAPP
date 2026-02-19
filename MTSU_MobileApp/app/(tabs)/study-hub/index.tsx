import React, { useState, useRef, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Animated,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import {
  Search,
  FileText,
  Sparkles,
  BookOpen,
  PenLine,
  Upload,
  Zap,
  Brain,
  Globe,
} from "lucide-react-native";

import colors from "@/constants/colors";
import { mockPDFs, mockFlashcards } from "@/mocks/data";

export default function StudyHubScreen() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [searchMode, setSearchMode] = useState<"pdfs" | "scholar">("pdfs");
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const progressAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 500,
      useNativeDriver: true,
    }).start();
  }, [fadeAnim]);

  const handleAnalyzePDF = () => {
    setIsAnalyzing(true);
    progressAnim.setValue(0);
    Animated.timing(progressAnim, {
      toValue: 1,
      duration: 3000,
      useNativeDriver: false,
    }).start(() => {
      setIsAnalyzing(false);
    });
  };

  const progressWidth = progressAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ["0%", "100%"],
  });

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Animated.View style={[styles.content, { opacity: fadeAnim }]}>
          <View style={styles.header}>
            <Text style={styles.title}>Study Hub</Text>
            <Text style={styles.subtitle}>
              Your AI-powered learning workspace
            </Text>
          </View>

          <View style={styles.searchContainer}>
            <View style={styles.searchBox}>
              <Search size={20} color={colors.textMuted} />
              <TextInput
                style={styles.searchInput}
                placeholder="Search your documents..."
                placeholderTextColor={colors.textMuted}
                value={searchQuery}
                onChangeText={setSearchQuery}
              />
            </View>
            <View style={styles.searchToggle}>
              <TouchableOpacity
                style={[
                  styles.toggleBtn,
                  searchMode === "pdfs" && styles.toggleBtnActive,
                ]}
                onPress={() => setSearchMode("pdfs")}
              >
                <FileText
                  size={14}
                  color={searchMode === "pdfs" ? "#FFF" : colors.textSecondary}
                />
                <Text
                  style={[
                    styles.toggleText,
                    searchMode === "pdfs" && styles.toggleTextActive,
                  ]}
                >
                  My PDFs
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  styles.toggleBtn,
                  searchMode === "scholar" && styles.toggleBtnActive,
                ]}
                onPress={() => setSearchMode("scholar")}
              >
                <Globe
                  size={14}
                  color={
                    searchMode === "scholar" ? "#FFF" : colors.textSecondary
                  }
                />
                <Text
                  style={[
                    styles.toggleText,
                    searchMode === "scholar" && styles.toggleTextActive,
                  ]}
                >
                  Scholar
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.actionsGrid}>
            <TouchableOpacity
              style={[styles.actionCard, styles.aiCard]}
              onPress={() => router.push("/study-hub/ai-chat")}
            >
              <View style={styles.aiIconContainer}>
                <Sparkles size={24} color="#FFF" />
              </View>
              <Text style={styles.aiCardTitle}>AI Assistant</Text>
              <Text style={styles.aiCardSubtitle}>
                Ask anything about your studies
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.actionCard}
              onPress={() => router.push("/study-hub/flashcards")}
            >
              <View
                style={[
                  styles.iconContainer,
                  { backgroundColor: colors.warning + "15" },
                ]}
              >
                <BookOpen size={22} color={colors.warning} />
              </View>
              <Text style={styles.actionTitle}>Flashcards</Text>
              <Text style={styles.actionSubtitle}>
                {mockFlashcards.length} cards
              </Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.actionCard}>
              <View
                style={[
                  styles.iconContainer,
                  { backgroundColor: colors.success + "15" },
                ]}
              >
                <PenLine size={22} color={colors.success} />
              </View>
              <Text style={styles.actionTitle}>Notes</Text>
              <Text style={styles.actionSubtitle}>Quick jot</Text>
            </TouchableOpacity>
          </View>

          {isAnalyzing && (
            <View style={styles.analysisCard}>
              <View style={styles.analysisHeader}>
                <Brain size={20} color={colors.primary} />
                <Text style={styles.analysisTitle}>
                  AI is analyzing your PDF...
                </Text>
              </View>
              <View style={styles.progressContainer}>
                <Animated.View
                  style={[styles.progressBar, { width: progressWidth }]}
                />
              </View>
              <Text style={styles.analysisHint}>
                Extracting key concepts and generating flashcards
              </Text>
            </View>
          )}

          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Your Documents</Text>
              <TouchableOpacity
                style={styles.uploadBtn}
                onPress={handleAnalyzePDF}
              >
                <Upload size={16} color={colors.primary} />
                <Text style={styles.uploadText}>Upload</Text>
              </TouchableOpacity>
            </View>

            {mockPDFs.map((pdf) => (
              <TouchableOpacity key={pdf.id} style={styles.pdfItem}>
                <View style={styles.pdfIcon}>
                  <FileText size={24} color={colors.error} />
                </View>
                <View style={styles.pdfInfo}>
                  <Text style={styles.pdfName}>{pdf.name}</Text>
                  <Text style={styles.pdfMeta}>
                    {pdf.className} · {pdf.pages} pages · {pdf.uploadedAt}
                  </Text>
                </View>
                <TouchableOpacity style={styles.generateBtn}>
                  <Zap size={16} color={colors.primary} />
                </TouchableOpacity>
              </TouchableOpacity>
            ))}
          </View>

          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>AI Suggestions</Text>
            </View>
            <View style={styles.suggestionsContainer}>
              <TouchableOpacity style={styles.suggestionChip}>
                <Text style={styles.suggestionText}>
                  📝 Review Binary Trees
                </Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.suggestionChip}>
                <Text style={styles.suggestionText}>🧮 Practice Integrals</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.suggestionChip}>
                <Text style={styles.suggestionText}>✍️ Draft outline due</Text>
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
  searchContainer: {
    marginBottom: 24,
  },
  searchBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.card,
    borderRadius: 14,
    paddingHorizontal: 16,
    height: 50,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
  },
  searchInput: {
    flex: 1,
    marginLeft: 12,
    fontSize: 16,
    color: colors.text,
  },
  searchToggle: {
    flexDirection: "row",
    gap: 10,
  },
  toggleBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: colors.card,
  },
  toggleBtnActive: {
    backgroundColor: colors.primary,
  },
  toggleText: {
    fontSize: 13,
    fontWeight: "600",
    color: colors.textSecondary,
  },
  toggleTextActive: {
    color: "#FFF",
  },
  actionsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
    marginBottom: 24,
  },
  actionCard: {
    backgroundColor: colors.card,
    borderRadius: 16,
    padding: 16,
    width: "47%",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
  },
  aiCard: {
    width: "100%",
    backgroundColor: colors.primary,
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
  },
  aiIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: "rgba(255,255,255,0.2)",
    alignItems: "center",
    justifyContent: "center",
  },
  aiCardTitle: {
    fontSize: 17,
    fontWeight: "700",
    color: "#FFF",
  },
  aiCardSubtitle: {
    fontSize: 13,
    color: "rgba(255,255,255,0.8)",
    marginTop: 2,
  },
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  actionTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: colors.text,
  },
  actionSubtitle: {
    fontSize: 12,
    color: colors.textMuted,
    marginTop: 2,
  },
  analysisCard: {
    backgroundColor: colors.primary + "10",
    borderRadius: 16,
    padding: 16,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: colors.primary + "30",
  },
  analysisHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 12,
  },
  analysisTitle: {
    fontSize: 15,
    fontWeight: "600",
    color: colors.primary,
  },
  progressContainer: {
    height: 6,
    backgroundColor: colors.primary + "20",
    borderRadius: 3,
    overflow: "hidden",
    marginBottom: 8,
  },
  progressBar: {
    height: "100%",
    backgroundColor: colors.primary,
    borderRadius: 3,
  },
  analysisHint: {
    fontSize: 12,
    color: colors.textSecondary,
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
  uploadBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: colors.primary + "15",
  },
  uploadText: {
    fontSize: 13,
    fontWeight: "600",
    color: colors.primary,
  },
  pdfItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.card,
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.03,
    shadowRadius: 4,
    elevation: 1,
  },
  pdfIcon: {
    width: 44,
    height: 44,
    borderRadius: 10,
    backgroundColor: colors.error + "10",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  pdfInfo: {
    flex: 1,
  },
  pdfName: {
    fontSize: 14,
    fontWeight: "600",
    color: colors.text,
    marginBottom: 4,
  },
  pdfMeta: {
    fontSize: 12,
    color: colors.textMuted,
  },
  generateBtn: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: colors.primary + "10",
    alignItems: "center",
    justifyContent: "center",
  },
  suggestionsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  suggestionChip: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
  },
  suggestionText: {
    fontSize: 13,
    color: colors.text,
  },
});
