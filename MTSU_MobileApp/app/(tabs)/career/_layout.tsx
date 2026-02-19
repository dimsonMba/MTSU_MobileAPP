import { Stack } from "expo-router";
import React from "react";

import colors from "@/constants/colors";

export default function CareerLayout() {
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
        name="resume-builder"
        options={{
          title: "Resume Builder",
        }}
      />
    </Stack>
  );
}
