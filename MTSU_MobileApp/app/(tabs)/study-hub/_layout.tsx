import { Stack } from "expo-router";
import React from "react";

import colors from "@/constants/colors";

export default function StudyHubLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: {
          backgroundColor: colors.background,
        },
        headerTitleStyle: {
          fontWeight: "700",
          fontSize: 18,
        },
        headerTintColor: colors.text,
        headerShadowVisible: false,
      }}
    >
      <Stack.Screen
        name="index"
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="flashcards"
        options={{
          title: "Flashcards",
          presentation: "modal",
        }}
      />
      <Stack.Screen
        name="ai-chat"
        options={{
          title: "AI Assistant",
        }}
      />
    </Stack>
  );
}
