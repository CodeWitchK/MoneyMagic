import { Image } from "expo-image";
import { router } from "expo-router";
import { useState, useEffect } from "react";
import { Platform, StyleSheet, View, Text, Pressable } from "react-native";

import { FontAwesome } from "@expo/vector-icons";

import { HelloWave } from "@/components/hello-wave";
import ParallaxScrollView from "@/components/parallax-scroll-view";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { Link } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { Colors } from "@/constants/theme";

const Landing = () => {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ThemedView style={{ backgroundColor: Colors.light.background, flex: 1 }}>
        <View style={styles.headerContainer}>
          <Text style={styles.headerText}>Money Magic</Text>
        </View>
        <View
          style={[
            styles.introContainer,
            { backgroundColor: Colors.light.surface },
          ]}
        >
          <Text style={styles.subHeaderText}>
            Welcome to Money Magic, the app that helps you conjure up your
            financial future with a sprinkle of magic and a minor buff to
            executive dysfunction resistance!
          </Text>
        </View>
        <View
          style={{
            flexDirection: "column",
            alignItems: "flex-start",
            margin: 20,
            borderWidth: 0.5,
            borderRadius: 16,
            backgroundColor: Colors.light.surface,
            borderColor: Colors.light.border,
            padding: 8,
          }}
        >
          <View
            style={{
              justifyContent: "center",
              alignItems: "center",
              marginBottom: 8,
              marginLeft: 12,
            }}
          >
            <Text style={styles.subHeaderTextBold}>
              A money mapping app for witches with:
            </Text>
          </View>
          <View
            style={{
              margin: 12,
              justifyContent: "flex-start",
              alignItems: "flex-start",
            }}
          >
            <Text style={styles.subHeaderText}>
              - A concoction of income sources
            </Text>
            <Text style={styles.subHeaderText}>
              - Ethereal and erratic expenses
            </Text>
            <Text style={styles.subHeaderText}>
              - The concentration of a goldfish.
            </Text>
          </View>
        </View>
        <Pressable
          style={styles.button}
          onPress={() => router.push("/explore")}
        >
          <View
            style={{
              flexDirection: "row",
              justifyContent: "center",
              alignItems: "center",
              gap: 8,
            }}
          >
            <FontAwesome name="magic" size={24} color="#fff" />
            <Text style={{ color: "#fff", fontSize: 18, fontWeight: "bold" }}>
              Explore the Magic
            </Text>
          </View>
        </Pressable>
      </ThemedView>
    </SafeAreaView>
  );
};
export default Landing;

const styles = StyleSheet.create({
  button: {
    backgroundColor: Colors.light.primary,
    padding: 12,
    borderRadius: 8,
    alignSelf: "center",
    marginTop: 20,
  },
  headerContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 16,
    gap: 8,
    marginBottom: 16,
    borderColor: Colors.light.border,
    borderBottomWidth: 2,
  },
  headerText: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 16,
    color: Colors.light.text,
  },
  subHeaderText: {
    fontSize: 18,
    color: Colors.light.text,
    textAlign: "center",
  },
  subHeaderTextBold: {
    fontSize: 16,
    color: Colors.light.text,
    textAlign: "center",
    fontWeight: "bold",
  },

  introContainer: {
    alignContent: "center",
    justifyContent: "center",
    margin: 16,
    padding: 8,
    gap: 8,
    borderWidth: 2,
    borderColor: Colors.light.border,
    borderRadius: 50,
    backgroundColor: Colors.light.surface,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: "absolute",
  },
});
