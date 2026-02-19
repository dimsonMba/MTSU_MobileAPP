import React, { useState, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
  Animated,
  PanResponder,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { X, Check, RotateCcw } from "lucide-react-native";

import colors from "@/constants/colors";
import { mockFlashcards } from "@/mocks/data";

const { width, height } = Dimensions.get("window");
const CARD_WIDTH = width - 60;
const CARD_HEIGHT = height * 0.45;

export default function FlashcardsScreen() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const position = useRef(new Animated.ValueXY()).current;
  const flipAnim = useRef(new Animated.Value(0)).current;

  const rotate = position.x.interpolate({
    inputRange: [-width / 2, 0, width / 2],
    outputRange: ["-15deg", "0deg", "15deg"],
    extrapolate: "clamp",
  });

  const flipFront = flipAnim.interpolate({
    inputRange: [0, 180],
    outputRange: ["0deg", "180deg"],
  });

  const flipBack = flipAnim.interpolate({
    inputRange: [0, 180],
    outputRange: ["180deg", "360deg"],
  });

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onPanResponderMove: (_, gesture) => {
        position.setValue({ x: gesture.dx, y: gesture.dy });
      },
      onPanResponderRelease: (_, gesture) => {
        if (gesture.dx > 120) {
          swipeRight();
        } else if (gesture.dx < -120) {
          swipeLeft();
        } else {
          resetPosition();
        }
      },
    }),
  ).current;

  const swipeLeft = () => {
    Animated.timing(position, {
      toValue: { x: -width - 100, y: 0 },
      duration: 300,
      useNativeDriver: true,
    }).start(() => nextCard());
  };

  const swipeRight = () => {
    Animated.timing(position, {
      toValue: { x: width + 100, y: 0 },
      duration: 300,
      useNativeDriver: true,
    }).start(() => nextCard());
  };

  const resetPosition = () => {
    Animated.spring(position, {
      toValue: { x: 0, y: 0 },
      useNativeDriver: true,
    }).start();
  };

  const nextCard = () => {
    setCurrentIndex((prev) => (prev + 1) % mockFlashcards.length);
    position.setValue({ x: 0, y: 0 });
    flipAnim.setValue(0);
    setIsFlipped(false);
  };

  const flipCard = () => {
    Animated.spring(flipAnim, {
      toValue: isFlipped ? 0 : 180,
      friction: 8,
      tension: 10,
      useNativeDriver: true,
    }).start();
    setIsFlipped(!isFlipped);
  };

  const currentCard = mockFlashcards[currentIndex];

  const leftOpacity = position.x.interpolate({
    inputRange: [-width / 4, 0],
    outputRange: [1, 0],
    extrapolate: "clamp",
  });

  const rightOpacity = position.x.interpolate({
    inputRange: [0, width / 4],
    outputRange: [0, 1],
    extrapolate: "clamp",
  });

  return (
    <SafeAreaView style={styles.container} edges={["bottom"]}>
      <View style={styles.content}>
        <View style={styles.progress}>
          <Text style={styles.progressText}>
            {currentIndex + 1} / {mockFlashcards.length}
          </Text>
          <View style={styles.progressBar}>
            <View
              style={[
                styles.progressFill,
                {
                  width: `${((currentIndex + 1) / mockFlashcards.length) * 100}%`,
                },
              ]}
            />
          </View>
        </View>

        <View style={styles.cardContainer}>
          <Animated.View
            style={[
              styles.card,
              {
                transform: [
                  { translateX: position.x },
                  { translateY: position.y },
                  { rotate },
                  { rotateY: flipFront },
                ],
                backfaceVisibility: "hidden",
              },
            ]}
            {...panResponder.panHandlers}
          >
            <TouchableOpacity
              style={styles.cardContent}
              onPress={flipCard}
              activeOpacity={0.95}
            >
              <Text style={styles.cardLabel}>TAP TO FLIP</Text>
              <Text style={styles.cardText}>{currentCard.front}</Text>
              <View style={styles.cardClass}>
                <Text style={styles.cardClassText}>
                  {currentCard.className}
                </Text>
              </View>
            </TouchableOpacity>

            <Animated.View
              style={[
                styles.swipeIndicator,
                styles.leftIndicator,
                { opacity: leftOpacity },
              ]}
            >
              <X size={32} color={colors.error} />
            </Animated.View>
            <Animated.View
              style={[
                styles.swipeIndicator,
                styles.rightIndicator,
                { opacity: rightOpacity },
              ]}
            >
              <Check size={32} color={colors.success} />
            </Animated.View>
          </Animated.View>

          <Animated.View
            style={[
              styles.card,
              styles.cardBack,
              {
                transform: [
                  { translateX: position.x },
                  { translateY: position.y },
                  { rotate },
                  { rotateY: flipBack },
                ],
                backfaceVisibility: "hidden",
              },
            ]}
          >
            <TouchableOpacity
              style={[styles.cardContent, styles.cardContentBack]}
              onPress={flipCard}
              activeOpacity={0.95}
            >
              <Text style={styles.cardLabel}>ANSWER</Text>
              <Text style={styles.cardTextBack}>{currentCard.back}</Text>
            </TouchableOpacity>
          </Animated.View>
        </View>

        <View style={styles.actions}>
          <TouchableOpacity
            style={[styles.actionBtn, styles.skipBtn]}
            onPress={swipeLeft}
          >
            <X size={28} color={colors.error} />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.resetBtn}
            onPress={() => setCurrentIndex(0)}
          >
            <RotateCcw size={20} color={colors.textSecondary} />
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.actionBtn, styles.knowBtn]}
            onPress={swipeRight}
          >
            <Check size={28} color={colors.success} />
          </TouchableOpacity>
        </View>

        <View style={styles.hint}>
          <Text style={styles.hintText}>
            Swipe left if you need more practice
          </Text>
          <Text style={styles.hintText}>Swipe right if you got it!</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    flex: 1,
    padding: 20,
    alignItems: "center",
  },
  progress: {
    width: "100%",
    marginBottom: 30,
  },
  progressText: {
    fontSize: 14,
    fontWeight: "600",
    color: colors.textSecondary,
    textAlign: "center",
    marginBottom: 10,
  },
  progressBar: {
    height: 4,
    backgroundColor: colors.border,
    borderRadius: 2,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    backgroundColor: colors.primary,
    borderRadius: 2,
  },
  cardContainer: {
    width: CARD_WIDTH,
    height: CARD_HEIGHT,
    alignItems: "center",
    justifyContent: "center",
  },
  card: {
    position: "absolute",
    width: CARD_WIDTH,
    height: CARD_HEIGHT,
    borderRadius: 24,
    backgroundColor: colors.card,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 24,
    elevation: 8,
  },
  cardBack: {
    backgroundColor: colors.primary,
  },
  cardContent: {
    flex: 1,
    padding: 30,
    alignItems: "center",
    justifyContent: "center",
  },
  cardContentBack: {
    backgroundColor: colors.primary,
    borderRadius: 24,
  },
  cardLabel: {
    fontSize: 11,
    fontWeight: "700",
    color: colors.textMuted,
    letterSpacing: 1.5,
    marginBottom: 20,
  },
  cardText: {
    fontSize: 22,
    fontWeight: "600",
    color: colors.text,
    textAlign: "center",
    lineHeight: 32,
  },
  cardTextBack: {
    fontSize: 20,
    fontWeight: "600",
    color: "#FFF",
    textAlign: "center",
    lineHeight: 30,
  },
  cardClass: {
    position: "absolute",
    bottom: 30,
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
    backgroundColor: colors.background,
  },
  cardClassText: {
    fontSize: 12,
    fontWeight: "600",
    color: colors.textSecondary,
  },
  swipeIndicator: {
    position: "absolute",
    top: 20,
    padding: 10,
    borderRadius: 50,
    backgroundColor: "rgba(255,255,255,0.9)",
  },
  leftIndicator: {
    left: 20,
  },
  rightIndicator: {
    right: 20,
  },
  actions: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 40,
    gap: 24,
  },
  actionBtn: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 4,
  },
  skipBtn: {
    backgroundColor: colors.card,
    borderWidth: 2,
    borderColor: colors.error + "30",
  },
  knowBtn: {
    backgroundColor: colors.card,
    borderWidth: 2,
    borderColor: colors.success + "30",
  },
  resetBtn: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.card,
    alignItems: "center",
    justifyContent: "center",
  },
  hint: {
    marginTop: 30,
    alignItems: "center",
    gap: 4,
  },
  hintText: {
    fontSize: 12,
    color: colors.textMuted,
  },
});
