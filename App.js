import React from "react";
import { StatusBar } from "react-native";
import { useFonts } from "expo-font";
import { Ionicons } from "@expo/vector-icons";
import MainNavigation from "./navigation/MainNavigation";

export default function App() {
  const [loaded, error] = useFonts(Ionicons.font);
  if (!loaded && !error) return null;
  return (
    <>
      <StatusBar barStyle="light-content" />
      <MainNavigation />
    </>
  );
}
