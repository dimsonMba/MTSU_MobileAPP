import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  User,
  Briefcase,
  GraduationCap,
  Wrench,
  Sparkles,
  ChevronRight,
  Check,
  FileText,
} from "lucide-react-native";

import colors from "@/constants/colors";
import { mockUser } from "@/mocks/data";

type Step = "personal" | "education" | "experience" | "skills" | "preview";

const steps: { key: Step; title: string; icon: typeof User }[] = [
  { key: "personal", title: "Personal Info", icon: User },
  { key: "education", title: "Education", icon: GraduationCap },
  { key: "experience", title: "Experience", icon: Briefcase },
  { key: "skills", title: "Skills", icon: Wrench },
  { key: "preview", title: "Preview", icon: FileText },
];

export default function ResumeBuilderScreen() {
  const [currentStep, setCurrentStep] = useState<Step>("personal");
  const [personalInfo, setPersonalInfo] = useState({
    name: mockUser.name,
    email: mockUser.email,
    phone: "(615) 555-0123",
    location: "Murfreesboro, TN",
    linkedin: "linkedin.com/in/jordanmitchell",
  });
  const [education, setEducation] = useState({
    school: "Middle Tennessee State University",
    degree: mockUser.program,
    major: mockUser.major,
    gpa: mockUser.gpa.toString(),
    graduationDate: "May 2026",
  });
  const [experience, setExperience] = useState({
    company: "MTSU IT Department",
    position: "Student Assistant",
    startDate: "Aug 2024",
    endDate: "Present",
    description:
      "Provided technical support to students and faculty. Maintained lab equipment and software.",
  });
  const [skills, setSkills] = useState<string[]>([
    "Python",
    "Java",
    "React",
    "SQL",
    "Git",
  ]);
  const [newSkill, setNewSkill] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [isOptimizing, setIsOptimizing] = useState(false);

  const currentStepIndex = steps.findIndex((s) => s.key === currentStep);

  const goNext = () => {
    const nextIndex = currentStepIndex + 1;
    if (nextIndex < steps.length) {
      setCurrentStep(steps[nextIndex].key);
    }
  };

  const goBack = () => {
    const prevIndex = currentStepIndex - 1;
    if (prevIndex >= 0) {
      setCurrentStep(steps[prevIndex].key);
    }
  };

  const addSkill = () => {
    if (newSkill.trim() && !skills.includes(newSkill.trim())) {
      setSkills([...skills, newSkill.trim()]);
      setNewSkill("");
    }
  };

  const removeSkill = (skill: string) => {
    setSkills(skills.filter((s) => s !== skill));
  };

  const optimizeWithAI = () => {
    setIsOptimizing(true);
    setTimeout(() => {
      setIsOptimizing(false);
    }, 2000);
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case "personal":
        return (
          <View style={styles.formSection}>
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Full Name</Text>
              <TextInput
                style={styles.input}
                value={personalInfo.name}
                onChangeText={(text) =>
                  setPersonalInfo({ ...personalInfo, name: text })
                }
                placeholder="Your name"
                placeholderTextColor={colors.textMuted}
              />
            </View>
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Email</Text>
              <TextInput
                style={styles.input}
                value={personalInfo.email}
                onChangeText={(text) =>
                  setPersonalInfo({ ...personalInfo, email: text })
                }
                placeholder="your.email@mtsu.edu"
                placeholderTextColor={colors.textMuted}
                keyboardType="email-address"
              />
            </View>
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Phone</Text>
              <TextInput
                style={styles.input}
                value={personalInfo.phone}
                onChangeText={(text) =>
                  setPersonalInfo({ ...personalInfo, phone: text })
                }
                placeholder="(615) 555-0123"
                placeholderTextColor={colors.textMuted}
                keyboardType="phone-pad"
              />
            </View>
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Location</Text>
              <TextInput
                style={styles.input}
                value={personalInfo.location}
                onChangeText={(text) =>
                  setPersonalInfo({ ...personalInfo, location: text })
                }
                placeholder="City, State"
                placeholderTextColor={colors.textMuted}
              />
            </View>
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>LinkedIn (optional)</Text>
              <TextInput
                style={styles.input}
                value={personalInfo.linkedin}
                onChangeText={(text) =>
                  setPersonalInfo({ ...personalInfo, linkedin: text })
                }
                placeholder="linkedin.com/in/yourprofile"
                placeholderTextColor={colors.textMuted}
              />
            </View>
          </View>
        );

      case "education":
        return (
          <View style={styles.formSection}>
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>School</Text>
              <TextInput
                style={styles.input}
                value={education.school}
                onChangeText={(text) =>
                  setEducation({ ...education, school: text })
                }
                placeholder="University name"
                placeholderTextColor={colors.textMuted}
              />
            </View>
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Degree</Text>
              <TextInput
                style={styles.input}
                value={education.degree}
                onChangeText={(text) =>
                  setEducation({ ...education, degree: text })
                }
                placeholder="Bachelor of Science"
                placeholderTextColor={colors.textMuted}
              />
            </View>
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Major</Text>
              <TextInput
                style={styles.input}
                value={education.major}
                onChangeText={(text) =>
                  setEducation({ ...education, major: text })
                }
                placeholder="Computer Science"
                placeholderTextColor={colors.textMuted}
              />
            </View>
            <View style={styles.row}>
              <View style={[styles.inputGroup, { flex: 1 }]}>
                <Text style={styles.inputLabel}>GPA</Text>
                <TextInput
                  style={styles.input}
                  value={education.gpa}
                  onChangeText={(text) =>
                    setEducation({ ...education, gpa: text })
                  }
                  placeholder="3.5"
                  placeholderTextColor={colors.textMuted}
                  keyboardType="decimal-pad"
                />
              </View>
              <View style={[styles.inputGroup, { flex: 1.5 }]}>
                <Text style={styles.inputLabel}>Graduation</Text>
                <TextInput
                  style={styles.input}
                  value={education.graduationDate}
                  onChangeText={(text) =>
                    setEducation({ ...education, graduationDate: text })
                  }
                  placeholder="May 2026"
                  placeholderTextColor={colors.textMuted}
                />
              </View>
            </View>
          </View>
        );

      case "experience":
        return (
          <View style={styles.formSection}>
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Company</Text>
              <TextInput
                style={styles.input}
                value={experience.company}
                onChangeText={(text) =>
                  setExperience({ ...experience, company: text })
                }
                placeholder="Company name"
                placeholderTextColor={colors.textMuted}
              />
            </View>
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Position</Text>
              <TextInput
                style={styles.input}
                value={experience.position}
                onChangeText={(text) =>
                  setExperience({ ...experience, position: text })
                }
                placeholder="Job title"
                placeholderTextColor={colors.textMuted}
              />
            </View>
            <View style={styles.row}>
              <View style={[styles.inputGroup, { flex: 1 }]}>
                <Text style={styles.inputLabel}>Start Date</Text>
                <TextInput
                  style={styles.input}
                  value={experience.startDate}
                  onChangeText={(text) =>
                    setExperience({ ...experience, startDate: text })
                  }
                  placeholder="Aug 2024"
                  placeholderTextColor={colors.textMuted}
                />
              </View>
              <View style={[styles.inputGroup, { flex: 1 }]}>
                <Text style={styles.inputLabel}>End Date</Text>
                <TextInput
                  style={styles.input}
                  value={experience.endDate}
                  onChangeText={(text) =>
                    setExperience({ ...experience, endDate: text })
                  }
                  placeholder="Present"
                  placeholderTextColor={colors.textMuted}
                />
              </View>
            </View>
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Description</Text>
              <TextInput
                style={[styles.input, styles.textArea]}
                value={experience.description}
                onChangeText={(text) =>
                  setExperience({ ...experience, description: text })
                }
                placeholder="Describe your responsibilities and achievements..."
                placeholderTextColor={colors.textMuted}
                multiline
                numberOfLines={4}
              />
            </View>
          </View>
        );

      case "skills":
        return (
          <View style={styles.formSection}>
            <View style={styles.skillsContainer}>
              {skills.map((skill) => (
                <TouchableOpacity
                  key={skill}
                  style={styles.skillChip}
                  onPress={() => removeSkill(skill)}
                >
                  <Text style={styles.skillText}>{skill}</Text>
                  <Text style={styles.skillRemove}>×</Text>
                </TouchableOpacity>
              ))}
            </View>
            <View style={styles.addSkillRow}>
              <TextInput
                style={[styles.input, { flex: 1 }]}
                value={newSkill}
                onChangeText={setNewSkill}
                placeholder="Add a skill..."
                placeholderTextColor={colors.textMuted}
                onSubmitEditing={addSkill}
              />
              <TouchableOpacity style={styles.addSkillBtn} onPress={addSkill}>
                <Text style={styles.addSkillBtnText}>Add</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.aiSection}>
              <Text style={styles.aiSectionTitle}>AI Tailoring</Text>
              <Text style={styles.aiSectionSubtitle}>
                Paste a job description to optimize your resume
              </Text>
              <TextInput
                style={[styles.input, styles.textArea]}
                value={jobDescription}
                onChangeText={setJobDescription}
                placeholder="Paste job description here..."
                placeholderTextColor={colors.textMuted}
                multiline
                numberOfLines={4}
              />
              <TouchableOpacity
                style={[styles.aiBtn, isOptimizing && styles.aiBtnDisabled]}
                onPress={optimizeWithAI}
                disabled={isOptimizing || !jobDescription.trim()}
              >
                <Sparkles size={18} color="#FFF" />
                <Text style={styles.aiBtnText}>
                  {isOptimizing ? "Optimizing..." : "Tailor with AI"}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        );

      case "preview":
        return (
          <View style={styles.previewContainer}>
            <View style={styles.resumePreview}>
              <Text style={styles.resumeName}>{personalInfo.name}</Text>
              <Text style={styles.resumeContact}>
                {personalInfo.email} · {personalInfo.phone} ·{" "}
                {personalInfo.location}
              </Text>

              <View style={styles.resumeSection}>
                <Text style={styles.resumeSectionTitle}>EDUCATION</Text>
                <Text style={styles.resumeSchool}>{education.school}</Text>
                <Text style={styles.resumeDegree}>
                  {education.degree} in {education.major}
                </Text>
                <Text style={styles.resumeMeta}>
                  GPA: {education.gpa} | Expected: {education.graduationDate}
                </Text>
              </View>

              <View style={styles.resumeSection}>
                <Text style={styles.resumeSectionTitle}>EXPERIENCE</Text>
                <Text style={styles.resumeCompany}>{experience.company}</Text>
                <Text style={styles.resumePosition}>{experience.position}</Text>
                <Text style={styles.resumeMeta}>
                  {experience.startDate} - {experience.endDate}
                </Text>
                <Text style={styles.resumeDescription}>
                  {experience.description}
                </Text>
              </View>

              <View style={styles.resumeSection}>
                <Text style={styles.resumeSectionTitle}>SKILLS</Text>
                <Text style={styles.resumeSkills}>{skills.join(" · ")}</Text>
              </View>
            </View>

            <TouchableOpacity style={styles.downloadBtn}>
              <FileText size={18} color="#FFF" />
              <Text style={styles.downloadBtnText}>Export as PDF</Text>
            </TouchableOpacity>
          </View>
        );
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={["bottom"]}>
      <View style={styles.stepsContainer}>
        {steps.map((step, index) => {
          const StepIcon = step.icon;
          const isActive = currentStepIndex === index;
          const isCompleted = currentStepIndex > index;

          return (
            <TouchableOpacity
              key={step.key}
              style={[
                styles.stepItem,
                isActive && styles.stepItemActive,
                isCompleted && styles.stepItemCompleted,
              ]}
              onPress={() => setCurrentStep(step.key)}
            >
              {isCompleted ? (
                <Check size={16} color={colors.success} />
              ) : (
                <StepIcon
                  size={16}
                  color={isActive ? colors.primary : colors.textMuted}
                />
              )}
            </TouchableOpacity>
          );
        })}
      </View>

      <Text style={styles.stepTitle}>{steps[currentStepIndex].title}</Text>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {renderStepContent()}
      </ScrollView>

      <View style={styles.navigation}>
        {currentStepIndex > 0 && (
          <TouchableOpacity style={styles.backBtn} onPress={goBack}>
            <Text style={styles.backBtnText}>Back</Text>
          </TouchableOpacity>
        )}
        {currentStepIndex < steps.length - 1 && (
          <TouchableOpacity style={styles.nextBtn} onPress={goNext}>
            <Text style={styles.nextBtnText}>Continue</Text>
            <ChevronRight size={18} color="#FFF" />
          </TouchableOpacity>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  stepsContainer: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 12,
    paddingVertical: 16,
    paddingHorizontal: 20,
  },
  stepItem: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.card,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: colors.border,
  },
  stepItemActive: {
    borderColor: colors.primary,
    backgroundColor: colors.primary + "15",
  },
  stepItemCompleted: {
    borderColor: colors.success,
    backgroundColor: colors.success + "15",
  },
  stepTitle: {
    fontSize: 24,
    fontWeight: "700",
    color: colors.text,
    textAlign: "center",
    marginBottom: 20,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
    paddingTop: 0,
  },
  formSection: {
    gap: 16,
  },
  inputGroup: {
    gap: 6,
  },
  inputLabel: {
    fontSize: 13,
    fontWeight: "600",
    color: colors.textSecondary,
  },
  input: {
    backgroundColor: colors.card,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    color: colors.text,
    borderWidth: 1,
    borderColor: colors.border,
  },
  textArea: {
    height: 100,
    textAlignVertical: "top",
  },
  row: {
    flexDirection: "row",
    gap: 12,
  },
  skillsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  skillChip: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.primary + "15",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    gap: 6,
  },
  skillText: {
    fontSize: 14,
    fontWeight: "500",
    color: colors.primary,
  },
  skillRemove: {
    fontSize: 18,
    color: colors.primary,
    fontWeight: "600",
  },
  addSkillRow: {
    flexDirection: "row",
    gap: 10,
  },
  addSkillBtn: {
    backgroundColor: colors.primary,
    paddingHorizontal: 20,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  addSkillBtnText: {
    fontSize: 14,
    fontWeight: "700",
    color: "#FFF",
  },
  aiSection: {
    marginTop: 24,
    padding: 16,
    backgroundColor: colors.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.primary + "30",
  },
  aiSectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: colors.text,
    marginBottom: 4,
  },
  aiSectionSubtitle: {
    fontSize: 13,
    color: colors.textSecondary,
    marginBottom: 12,
  },
  aiBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    backgroundColor: colors.primary,
    paddingVertical: 14,
    borderRadius: 12,
    marginTop: 12,
  },
  aiBtnDisabled: {
    backgroundColor: colors.textMuted,
  },
  aiBtnText: {
    fontSize: 15,
    fontWeight: "700",
    color: "#FFF",
  },
  previewContainer: {
    gap: 20,
  },
  resumePreview: {
    backgroundColor: colors.card,
    borderRadius: 16,
    padding: 24,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  resumeName: {
    fontSize: 22,
    fontWeight: "800",
    color: colors.text,
    textAlign: "center",
    marginBottom: 6,
  },
  resumeContact: {
    fontSize: 12,
    color: colors.textSecondary,
    textAlign: "center",
    marginBottom: 20,
  },
  resumeSection: {
    marginBottom: 16,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  resumeSectionTitle: {
    fontSize: 12,
    fontWeight: "700",
    color: colors.primary,
    letterSpacing: 1,
    marginBottom: 8,
  },
  resumeSchool: {
    fontSize: 14,
    fontWeight: "600",
    color: colors.text,
  },
  resumeDegree: {
    fontSize: 13,
    color: colors.textSecondary,
    marginTop: 2,
  },
  resumeMeta: {
    fontSize: 12,
    color: colors.textMuted,
    marginTop: 4,
  },
  resumeCompany: {
    fontSize: 14,
    fontWeight: "600",
    color: colors.text,
  },
  resumePosition: {
    fontSize: 13,
    color: colors.textSecondary,
    marginTop: 2,
  },
  resumeDescription: {
    fontSize: 12,
    color: colors.text,
    lineHeight: 18,
    marginTop: 8,
  },
  resumeSkills: {
    fontSize: 13,
    color: colors.text,
    lineHeight: 20,
  },
  downloadBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    backgroundColor: colors.primary,
    paddingVertical: 16,
    borderRadius: 14,
  },
  downloadBtnText: {
    fontSize: 16,
    fontWeight: "700",
    color: "#FFF",
  },
  navigation: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 20,
    backgroundColor: colors.card,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  backBtn: {
    paddingVertical: 14,
    paddingHorizontal: 24,
  },
  backBtnText: {
    fontSize: 15,
    fontWeight: "600",
    color: colors.textSecondary,
  },
  nextBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: colors.primary,
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 12,
    marginLeft: "auto",
  },
  nextBtnText: {
    fontSize: 15,
    fontWeight: "700",
    color: "#FFF",
  },
});
