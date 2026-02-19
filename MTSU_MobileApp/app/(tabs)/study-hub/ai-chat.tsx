import React, { useState, useRef, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Animated,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Send, Sparkles, User } from "lucide-react-native";

import colors from "@/constants/colors";

interface Message {
  id: string;
  text: string;
  isAI: boolean;
  timestamp: Date;
}

const initialMessages: Message[] = [
  {
    id: "1",
    text: "Hi! I'm your MTSU AI Study Assistant. I can help you with questions about your courses, explain concepts from your uploaded PDFs, or help you prepare for exams. What would you like to learn about today?",
    isAI: true,
    timestamp: new Date(),
  },
];

const suggestedQuestions = [
  "Explain binary search trees",
  "Help me with integration",
  "Summarize my CSCI notes",
  "Quiz me on this week's topics",
];

export default function AIChatScreen() {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [inputText, setInputText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollViewRef = useRef<ScrollView>(null);
  const typingAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (isTyping) {
      Animated.loop(
        Animated.sequence([
          Animated.timing(typingAnim, {
            toValue: 1,
            duration: 500,
            useNativeDriver: true,
          }),
          Animated.timing(typingAnim, {
            toValue: 0,
            duration: 500,
            useNativeDriver: true,
          }),
        ]),
      ).start();
    } else {
      typingAnim.setValue(0);
    }
  }, [isTyping]);

  const sendMessage = (text?: string) => {
    const messageText = text || inputText.trim();
    if (!messageText) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: messageText,
      isAI: false,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputText("");
    setIsTyping(true);

    setTimeout(() => {
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: getAIResponse(messageText),
        isAI: true,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, aiResponse]);
      setIsTyping(false);
    }, 1500);
  };

  const getAIResponse = (question: string): string => {
    const q = question.toLowerCase();
    if (q.includes("binary") || q.includes("tree")) {
      return "A Binary Search Tree (BST) is a data structure where each node has at most two children. The left subtree contains only nodes with values less than the parent, and the right subtree contains only nodes with values greater than the parent. This property makes searching very efficient with O(log n) average time complexity. Would you like me to explain insertion, deletion, or traversal operations?";
    }
    if (q.includes("integration") || q.includes("integral")) {
      return "Integration is the reverse of differentiation. Key techniques include:\n\n1. **Substitution** - when you see a function and its derivative\n2. **Integration by Parts** - ∫udv = uv - ∫vdu\n3. **Partial Fractions** - for rational functions\n\nWhich technique would you like me to explain in detail with examples?";
    }
    if (q.includes("quiz") || q.includes("test")) {
      return "Great idea! Let's do a quick quiz. Here's your first question:\n\n**Q: What is the time complexity of searching in a balanced BST?**\n\nA) O(1)\nB) O(log n)\nC) O(n)\nD) O(n²)\n\nTake your time and let me know your answer!";
    }
    return "That's a great question! Based on your course materials, I can help you understand this concept better. Could you be more specific about what aspect you'd like me to explain? I have access to your uploaded PDFs from Data Structures, Calculus III, and Technical Writing.";
  };

  return (
    <SafeAreaView style={styles.container} edges={["bottom"]}>
      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        keyboardVerticalOffset={100}
      >
        <ScrollView
          ref={scrollViewRef}
          style={styles.messagesContainer}
          contentContainerStyle={styles.messagesContent}
          onContentSizeChange={() =>
            scrollViewRef.current?.scrollToEnd({ animated: true })
          }
        >
          {messages.map((message) => (
            <View
              key={message.id}
              style={[
                styles.messageBubble,
                message.isAI ? styles.aiBubble : styles.userBubble,
              ]}
            >
              {message.isAI && (
                <View style={styles.aiAvatar}>
                  <Sparkles size={14} color={colors.primary} />
                </View>
              )}
              <View
                style={[
                  styles.messageContent,
                  message.isAI ? styles.aiContent : styles.userContent,
                ]}
              >
                <Text
                  style={[
                    styles.messageText,
                    message.isAI ? styles.aiText : styles.userText,
                  ]}
                >
                  {message.text}
                </Text>
              </View>
              {!message.isAI && (
                <View style={styles.userAvatar}>
                  <User size={14} color="#FFF" />
                </View>
              )}
            </View>
          ))}

          {isTyping && (
            <View style={[styles.messageBubble, styles.aiBubble]}>
              <View style={styles.aiAvatar}>
                <Sparkles size={14} color={colors.primary} />
              </View>
              <View
                style={[
                  styles.messageContent,
                  styles.aiContent,
                  styles.typingContent,
                ]}
              >
                <Animated.View
                  style={[styles.typingDot, { opacity: typingAnim }]}
                />
                <Animated.View
                  style={[styles.typingDot, { opacity: typingAnim }]}
                />
                <Animated.View
                  style={[styles.typingDot, { opacity: typingAnim }]}
                />
              </View>
            </View>
          )}

          {messages.length === 1 && (
            <View style={styles.suggestions}>
              <Text style={styles.suggestionsTitle}>Try asking:</Text>
              {suggestedQuestions.map((question, index) => (
                <TouchableOpacity
                  key={index}
                  style={styles.suggestionChip}
                  onPress={() => sendMessage(question)}
                >
                  <Text style={styles.suggestionText}>{question}</Text>
                </TouchableOpacity>
              ))}
            </View>
          )}
        </ScrollView>

        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder="Ask me anything..."
            placeholderTextColor={colors.textMuted}
            value={inputText}
            onChangeText={setInputText}
            multiline
            maxLength={500}
          />
          <TouchableOpacity
            style={[
              styles.sendBtn,
              !inputText.trim() && styles.sendBtnDisabled,
            ]}
            onPress={() => sendMessage()}
            disabled={!inputText.trim()}
          >
            <Send
              size={20}
              color={inputText.trim() ? "#FFF" : colors.textMuted}
            />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  keyboardView: {
    flex: 1,
  },
  messagesContainer: {
    flex: 1,
  },
  messagesContent: {
    padding: 16,
    paddingBottom: 24,
  },
  messageBubble: {
    flexDirection: "row",
    alignItems: "flex-end",
    marginBottom: 16,
    gap: 10,
  },
  aiBubble: {
    justifyContent: "flex-start",
  },
  userBubble: {
    justifyContent: "flex-end",
  },
  aiAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.primary + "15",
    alignItems: "center",
    justifyContent: "center",
  },
  userAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  messageContent: {
    maxWidth: "75%",
    padding: 14,
    borderRadius: 18,
  },
  aiContent: {
    backgroundColor: colors.card,
    borderBottomLeftRadius: 4,
  },
  userContent: {
    backgroundColor: colors.primary,
    borderBottomRightRadius: 4,
  },
  typingContent: {
    flexDirection: "row",
    gap: 6,
    paddingVertical: 18,
    paddingHorizontal: 20,
  },
  typingDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.textMuted,
  },
  messageText: {
    fontSize: 15,
    lineHeight: 22,
  },
  aiText: {
    color: colors.text,
  },
  userText: {
    color: "#FFF",
  },
  suggestions: {
    marginTop: 16,
    gap: 10,
  },
  suggestionsTitle: {
    fontSize: 13,
    fontWeight: "600",
    color: colors.textSecondary,
    marginBottom: 4,
  },
  suggestionChip: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
  },
  suggestionText: {
    fontSize: 14,
    color: colors.text,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "flex-end",
    padding: 16,
    paddingTop: 12,
    backgroundColor: colors.card,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    gap: 12,
  },
  input: {
    flex: 1,
    minHeight: 44,
    maxHeight: 120,
    backgroundColor: colors.background,
    borderRadius: 22,
    paddingHorizontal: 18,
    paddingVertical: 12,
    fontSize: 15,
    color: colors.text,
  },
  sendBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  sendBtnDisabled: {
    backgroundColor: colors.border,
  },
});
