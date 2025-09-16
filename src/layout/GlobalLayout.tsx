import TopComponent from "@/src/components/Bars/TopComponent";
import { Stack } from "expo-router";
import {
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
} from "react-native";

import React from "react";

export default function GlobalLayout({
  children,
}: React.PropsWithChildren<{}>) {
  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      <SafeAreaView style={styles.safeArea}>
        <StatusBar barStyle="dark-content" />
        <TopComponent />
        <KeyboardAvoidingView
          style={styles.container}
          behavior={Platform.OS === "ios" ? "padding" : "height"}
        >
          <ScrollView nestedScrollEnabled={true} contentContainerStyle={styles.scrollViewContent} style={styles.scrollView}>
            {children}
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#eaeef7ff",
    height: "100%",
    width: "100%",
  },
  container: {
    flex: 1,
    padding: 0,
    justifyContent: "flex-start",
    alignItems: "center",
    width: "100%",
    height: "100%",
  },
  scrollView: {
    flex: 1,
    width: "100%",
    height: "100%",
  },
  scrollViewContent: {
    flexGrow: 1,
    minHeight: '100%',
  },
});
