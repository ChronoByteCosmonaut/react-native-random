import { StatusBar } from "expo-status-bar";
import { useMemo } from "react";
import { StyleSheet, Text, View, ScrollView } from "react-native";
import { Random } from "react-native-random";

export default function App() {
  const tests = useMemo(() => {
    const itemCount = 1_000_000;

    // --- 1. Pure Integer Benchmark ---
    const largeInts = Array.from({ length: itemCount }, (_, i) => i);
    const startIntJS = performance.now();
    const shuffledIntJS = [...largeInts].sort(() => Math.random() - 0.5);
    const endIntJS = performance.now();
    const startIntNitro = performance.now();
    const shuffledIntNitro = Random.shuffleNumbers(largeInts);
    const endIntNitro = performance.now();

    // --- 2. Pure Object Benchmark (The "Slow" Way) ---
    const largeObjs = Array.from({ length: itemCount }, (_, i) => ({ id: i }));
    const startObjJS = performance.now();
    const shuffledObjJS = [...largeObjs].sort(() => Math.random() - 0.5);
    const endObjJS = performance.now();
    const startObjNitro = performance.now();
    const shuffledObjNitro = Random.shuffleObjects(largeObjs);
    const endObjNitro = performance.now();

    // --- 3. The "Golden Path" (Shuffle Indices + JS Map) ---
    const startGolden = performance.now();
    // Move only numbers to C++
    const shuffledIndices = Random.shuffleNumbers(largeInts);
    // Reorder objects in JS memory (No bridge crossing for objects!)
    const goldenResult = shuffledIndices.map((index) => largeObjs[index]);
    const endGolden = performance.now();

    return {
      int: Random.randomInt(1, 100),
      float: Random.randomFloat(1.5, 5.5),
      itemCount,
      // Int results
      intJS: (endIntJS - startIntJS).toFixed(2),
      intNitro: (endIntNitro - startIntNitro).toFixed(2),
      isIntNitroFaster: endIntNitro - startIntNitro < endIntJS - startIntJS,
      // Object results
      objJS: (endObjJS - startObjJS).toFixed(2),
      objNitro: (endObjNitro - startObjNitro).toFixed(2),
      isObjNitroFaster: endObjNitro - startObjNitro < endObjJS - startObjJS,
      // Golden Path results
      goldenTime: (endGolden - startGolden).toFixed(2),
      goldenFirstFive: goldenResult.slice(0, 5).map((o) => o.id),
    };
  }, []);

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.title}>Nitro Random Stress Test</Text>

        <View style={styles.summary}>
          <Text style={styles.label}>Int: {tests.int}</Text>
          <Text style={styles.label}>Float: {tests.float.toFixed(2)}</Text>
        </View>

        <View style={styles.divider} />
        <Text style={styles.subtitle}>
          Benchmarking {tests.itemCount.toLocaleString()} Items
        </Text>

        {/* --- INTEGER SECTION --- */}
        <Text style={styles.sectionHeader}>Integers (Primitives)</Text>
        <View style={styles.comparisonRow}>
          <View style={styles.miniCard}>
            <Text style={styles.cardLabel}>JS Sort</Text>
            <Text style={styles.cardValue}>{tests.intJS}ms</Text>
          </View>
          <View style={[styles.miniCard, styles.nitroBorder]}>
            <Text style={styles.cardLabel}>Nitro C++</Text>
            <Text style={styles.cardValue}>{tests.intNitro}ms</Text>
          </View>
        </View>

        <View style={styles.divider} />

        {/* --- THE GOLDEN PATH SECTION --- */}
        <Text style={[styles.sectionHeader, { color: "#2ecc71" }]}>
          The "Golden Path" Strategy
        </Text>
        <Text style={styles.description}>
          Shuffle indices in C++ then map in JS
        </Text>
        <View style={[styles.comparisonRow, { justifyContent: "center" }]}>
          <View
            style={[
              styles.miniCard,
              { width: "90%", borderColor: "#2ecc71", borderWidth: 2 },
            ]}
          >
            <Text style={styles.cardLabel}>Total Execution Time</Text>
            <Text style={[styles.cardValue, { color: "#2ecc71" }]}>
              {tests.goldenTime}ms
            </Text>
            <Text style={styles.cardSmall}>
              First 5 IDs: {tests.goldenFirstFive.join(", ")}
            </Text>
          </View>
        </View>

        <View style={styles.divider} />

        {/* --- OBJECTS SECTION --- */}
        <Text style={styles.sectionHeader}>Objects (Direct Bridge)</Text>
        <View style={styles.comparisonRow}>
          <View style={styles.miniCard}>
            <Text style={styles.cardLabel}>JS Sort</Text>
            <Text style={styles.cardValue}>{tests.objJS}ms</Text>
          </View>
          <View style={[styles.miniCard, styles.nitroBorder]}>
            <Text style={styles.cardLabel}>Nitro C++</Text>
            <Text style={styles.cardValue}>{tests.objNitro}ms</Text>
          </View>
        </View>
        <Text style={styles.conclusion}>
          {tests.isObjNitroFaster
            ? "🚀 C++ wins!"
            : "⚠️ JSI Bridge tax is high for 1M objects"}
        </Text>
      </ScrollView>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f8f9fa", paddingTop: 60 },
  scrollContent: { alignItems: "center", paddingBottom: 40 },
  title: { fontSize: 24, fontWeight: "bold", color: "#1a1a1a" },
  subtitle: { fontSize: 16, color: "#666", marginBottom: 20 },
  summary: { flexDirection: "row", gap: 20, marginBottom: 10 },
  sectionHeader: {
    fontSize: 18,
    fontWeight: "700",
    alignSelf: "flex-start",
    marginLeft: "7.5%",
    color: "#444",
  },
  description: {
    fontSize: 12,
    color: "#888",
    alignSelf: "flex-start",
    marginLeft: "7.5%",
    marginBottom: 10,
  },
  comparisonRow: {
    flexDirection: "row",
    width: "90%",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  miniCard: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 12,
    width: "47%",
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 5,
  },
  nitroBorder: { borderWidth: 2, borderColor: "#007AFF" },
  cardLabel: { fontSize: 12, color: "#888", fontWeight: "bold" },
  cardValue: { fontSize: 22, fontWeight: "800", color: "#333" },
  cardSmall: { fontSize: 10, color: "#999", marginTop: 5 },
  conclusion: { fontWeight: "bold", color: "#e74c3c", marginBottom: 15 },
  divider: {
    height: 1,
    width: "90%",
    backgroundColor: "#e0e0e0",
    marginVertical: 20,
  },
  label: { fontSize: 14, color: "#555" },
});
