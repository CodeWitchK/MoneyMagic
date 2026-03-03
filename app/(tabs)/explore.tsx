import { Image } from "expo-image";
import { useState } from "react";
import { StyleSheet, Text, View, TextInput, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Header } from "@react-navigation/elements";

import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { Fonts, Colors } from "@/constants/theme";

type IncomeEvent = {
  id: string;
  source: string;
  amount: number;
  date: string;
  frequency?: "weekly" | "biweekly" | "monthly" | "yearly";
  notes?: string;
};

type ExpenseEvent = {
  id: string;
  source: string;
  amount: number;
  date: string;
  frequency?: "weekly" | "biweekly" | "monthly" | "yearly";
  notes?: string;
};

type BudgetData = {
  incomeEvents: IncomeEvent[];
  expenseEvents: ExpenseEvent[];
};

const Explore = () => {
  const [incomeEvents, setIncomeEvents] = useState<number[]>([0, 0, 0]);
  const [expenseEvents, setExpenseEvents] = useState<number[]>([0, 0, 0]);

  const totalIncome = incomeEvents.reduce((sum, n) => sum + n, 0);
  const totalExpenses = expenseEvents.reduce((sum, n) => sum + n, 0);
  const remaining = totalIncome - totalExpenses;
  const toInputValue = (n: number) => (n === 0 ? "" : String(n));
  const fromInputValue = (text: string) =>
    text.trim() === "" ? 0 : Number(text);

  return (
    <ScrollView style={{ flex: 1 }}>
      <ThemedView style={{ flex: 1, backgroundColor: Colors.light.background }}>
        <Header title="Grimoire Entry" />
        <View
          style={{
            alignItems: "center",
            justifyContent: "center",
            borderColor: Colors.light.border,
            borderWidth: 1,
            borderRadius: 16,
            margin: 8,
            padding: 16,
            backgroundColor: Colors.light.surface,
          }}
        >
          <Text style={{ fontSize: 18 }}>
            Start creating your financial grimoire!
          </Text>
        </View>
        <View
          style={{
            flexDirection: "column",
            margin: 16,
            borderWidth: 0.5,
            borderRadius: 16,
            backgroundColor: Colors.light.surface,
            borderColor: Colors.light.border,
            padding: 8,
          }}
        >
          <Text style={{ fontSize: 18 }}>
            This is where you can conjure up your income sources and expenses
            into more predictable spells.
          </Text>
        </View>
        <View style={styles.container}>
          <View style={styles.titleContainer}>
            <Text style={{ fontSize: 18 }}>Income:</Text>
          </View>
          <View style={{ flexDirection: "row", justifyContent: "center" }}>
            <Text style={{ fontSize: 18 }}>A:</Text>
            <TextInput
              placeholder="Enter amount"
              keyboardType="numeric"
              style={styles.textInputContainer}
              value={toInputValue(incomeEvents[0])}
              onChangeText={(text) => {
                const next = [...incomeEvents];
                next[0] = fromInputValue(text);
                setIncomeEvents(next);
              }}
            />
          </View>
          <View style={{ flexDirection: "row", justifyContent: "center" }}>
            <Text style={{ fontSize: 18 }}>B:</Text>
            <TextInput
              placeholder="Enter your income"
              keyboardType="numeric"
              style={styles.textInputContainer}
              value={toInputValue(incomeEvents[1])}
              onChangeText={(text) => {
                const next = [...incomeEvents];
                next[1] = fromInputValue(text);
                setIncomeEvents(next);
              }}
            />
          </View>
          <View style={{ flexDirection: "row", justifyContent: "center" }}>
            <Text style={{ fontSize: 18 }}>C:</Text>
            <TextInput
              placeholder="Enter your income"
              keyboardType="numeric"
              style={styles.textInputContainer}
              value={toInputValue(incomeEvents[2])}
              onChangeText={(text) => {
                const next = [...incomeEvents];
                next[2] = fromInputValue(text);
                setIncomeEvents(next);
              }}
            />
          </View>
        </View>
        <View style={styles.container}>
          <View style={styles.titleContainer}>
            <Text style={{ fontSize: 18 }}>Expenses:</Text>
          </View>
          <View style={{ flexDirection: "row", justifyContent: "center" }}>
            <Text style={{ fontSize: 18 }}>A:</Text>
            <TextInput
              placeholder="Enter your expenses"
              keyboardType="numeric"
              style={styles.textInputContainer}
              value={toInputValue(expenseEvents[0])}
              onChangeText={(text) => {
                const next = [...expenseEvents];
                next[0] = fromInputValue(text);
                setExpenseEvents(next);
              }}
            />
          </View>
          <View style={{ flexDirection: "row", justifyContent: "center" }}>
            <Text style={{ fontSize: 18 }}>B:</Text>
            <TextInput
              placeholder="Enter your expenses"
              keyboardType="numeric"
              style={styles.textInputContainer}
              value={toInputValue(expenseEvents[1])}
              onChangeText={(text) => {
                const next = [...expenseEvents];
                next[1] = fromInputValue(text);
                setExpenseEvents(next);
              }}
            />
          </View>
          <View style={{ flexDirection: "row", justifyContent: "center" }}>
            <Text style={{ fontSize: 18 }}>C:</Text>
            <TextInput
              placeholder="Enter your expenses"
              keyboardType="numeric"
              style={styles.textInputContainer}
              value={toInputValue(expenseEvents[2])}
              onChangeText={(text) => {
                const next = [...expenseEvents];
                next[2] = fromInputValue(text);
                setExpenseEvents(next);
              }}
            />
          </View>
          <View style={styles.container}>
            <View style={styles.titleContainer}>
              <Text style={{ fontSize: 18 }}>Remaining: {remaining}</Text>
            </View>
          </View>
        </View>
      </ThemedView>
    </ScrollView>
  );
};

export default Explore;

const styles = StyleSheet.create({
  container: {
    flexDirection: "column",
    margin: 16,
    borderWidth: 0.5,
    borderRadius: 16,
    backgroundColor: Colors.light.surface,
    borderColor: Colors.dark.border,
    padding: 8,
  },
  headerImage: {
    color: "#808080",
    bottom: -90,
    left: -35,
    position: "absolute",
  },
  titleContainer: {
    flexDirection: "row",
    alignContent: "center",
    justifyContent: "center",
    marginBottom: 16,
  },
  textInputContainer: {
    borderWidth: 2,
    borderColor: Colors.light.border,
    borderRadius: 8,
    padding: 8,
    backgroundColor: Colors.light.background,
    margin: 8,
  },
});
