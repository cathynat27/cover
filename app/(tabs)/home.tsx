import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import React from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

export default function HomeScreen() {
  const insets = useSafeAreaInsets();

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingTop: insets.top + 12,
          paddingBottom: 24,
        }}
      >
        {/* ================= HEADER ================= */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <View style={styles.logoCircle}>
              <Ionicons name="shield-checkmark" size={16} color="#fff" />
            </View>
            <Text style={styles.logoText}>YoCover</Text>
          </View>

          <View style={styles.headerRight}>
            <Ionicons name="notifications-outline" size={22} color="#1F2937" />
            <View style={styles.avatar} />
          </View>
        </View>

        <Text style={styles.greeting}>HI Cathy</Text>

        {/* ================= MY COVERS ================= */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Ionicons name="checkmark-circle" size={16} color="#1B7B8C" />
            <Text style={styles.sectionTitle}>My Covers</Text>
          </View>

          <View style={styles.myCoversCard}>
            {/* Teal bars */}
            

            {/* Text */}
            <View style={styles.myCoversContent}>
              <Text style={styles.cardTitle}>Convenience</Text>
              <Text style={styles.cardSubtitle}>at your fingertips</Text>
            </View>
            <View style={styles.leftBar} />
           
            {/* White raised earth container */}
            <View style={styles.earthWrapper}>
              <View style={styles.globeCircle}>
                <Ionicons name="earth" size={42} color="#FFFFFF" />
              </View>
            </View>
             <View style={styles.rightBar} />
          </View>

          <TouchableOpacity style={styles.primaryButton}>
            <Text style={styles.primaryButtonText}>＋ Link Cover</Text>
          </TouchableOpacity>
        </View>

        {/* ================= QUICK ACTIONS ================= */}
        <TouchableOpacity style={styles.quickActions}>
          <Text style={styles.quickActionsText}>Quick Actions</Text>
        </TouchableOpacity>

        {/* ================= WELLNESS ================= */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <MaterialCommunityIcons name="run" size={18} color="#1B7B8C" />
            <Text style={styles.sectionTitle}>Wellness</Text>
          </View>

          <View style={styles.wellnessCard}>
            <Text style={styles.cardTitle}>Lets do it</Text>
            <Text style={styles.cardSubtitle}>one step at a time</Text>

            <View style={styles.wellnessIconsRow}>
              <View style={styles.treadmillIconBox}>
                <Ionicons name="walk" size={32} color="#1F2937" />
              </View>

              <View style={styles.meetingIconBox}>
                <Ionicons name="people" size={32} color="#1F2937" />
              </View>
            </View>

            <View style={styles.wellnessStatsRow}>
              <Stat label="Steps" value="0" />
              <Stat label="BMI" value="10.0" />
            </View>
          </View>
        </View>

        {/* ================= CARE ================= */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Ionicons name="shield-checkmark" size={16} color="#1B7B8C" />
            <Text style={styles.sectionTitle}>Care</Text>
          </View>

          <View style={styles.careCard}>
            <Text style={styles.cardTitle}>Access Healthcare</Text>
            <Text style={styles.cardSubtitle}>seamlessly</Text>

            <View style={styles.careRow}>
              <CareItem icon="stethoscope" label="VISIT" type="material" />
              <CareItem icon="help-circle-outline" label="BENEFITS" type="ion" />
              <CareItem icon="cash-outline" label="SPENT" type="ion" />
              <CareItem
                icon="hospital-building"
                label="HOSPITALS"
                type="material"
              />
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

/* ================= COMPONENTS ================= */

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.statBox}>
      <Text style={styles.statLabel}>{label}</Text>
      <Text style={styles.statValue}>{value}</Text>
    </View>
  );
}

function CareItem({
  icon,
  label,
  type,
}: {
  icon: any;
  label: string;
  type: "material" | "ion";
}) {
  return (
    <View style={styles.careItem}>
      <View style={styles.careIcon}>
        {type === "material" ? (
          <MaterialCommunityIcons name={icon} size={26} color="#1F2937" />
        ) : (
          <Ionicons name={icon} size={26} color="#1F2937" />
        )}
      </View>
      <Text style={styles.careLabel}>{label}</Text>
    </View>
  );
}

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },

  header: {
    paddingHorizontal: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },

  logoCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "#1B7B8C",
    justifyContent: "center",
    alignItems: "center",
  },

  logoText: {
    fontSize: 18,
    fontWeight: "600",
  },

  headerRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },

  avatar: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "#E5E7EB",
  },

  greeting: {
    textAlign: "right",
    paddingHorizontal: 16,
    fontSize: 12,
    color: "#6B7280",
    marginBottom: 8,
  },

  section: {
    paddingHorizontal: 16,
    marginBottom: 16,
  },

  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 8,
  },

  sectionTitle: {
    fontSize: 15,
    fontWeight: "600",
  },

  /* ---------- MY COVERS ---------- */

  myCoversCard: {
    backgroundColor: "#F3F4F6",
    borderRadius: 18,
    minHeight: 130,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    position: "relative",
    overflow: "hidden",
  },

  leftBar: {
    position: "absolute",
    left: 0,
    top: 0,
    bottom: 0,
    width: 16,
    backgroundColor: "#4ECDC4",
  },

  rightBar: {
    position: "absolute",
    right: 0,
    top: 0,
    bottom: 0,
    width: 16,
    backgroundColor: "#4ECDC4",
  },

  myCoversContent: {
    flex: 1,
    paddingLeft: 16,
  },

  earthWrapper: {
    backgroundColor: "#FFFFFF",
    padding: 10,
    borderRadius: 16,
    marginRight: 6,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 6,
  },

  globeCircle: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: "#156C88",
    justifyContent: "center",
    alignItems: "center",
  },

  cardTitle: {
    fontSize: 16,
    fontWeight: "600",
  },

  cardSubtitle: {
    fontSize: 12,
    color: "#6B7280",
    marginTop: 2,
  },

  primaryButton: {
    marginTop: 10,
    backgroundColor: "#275B62",
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: "center",
  },

  primaryButtonText: {
    color: "#FFFFFF",
    fontWeight: "600",
    fontSize: 14,
  },

  quickActions: {
    marginHorizontal: 16,
    backgroundColor: "#275B62",
    borderRadius: 24,
    paddingVertical: 14,
    alignItems: "center",
    marginBottom: 16,
  },

  quickActionsText: {
    color: "#FFFFFF",
    fontWeight: "600",
    fontSize: 14,
  },

  /* ---------- WELLNESS ---------- */

  wellnessCard: {
    backgroundColor: "#F3F4F6",
    borderRadius: 18,
    padding: 16,
  },

  wellnessIconsRow: {
    flexDirection: "row",
    gap: 12,
    marginVertical: 12,
  },

  treadmillIconBox: {
    width: 72,
    height: 72,
    backgroundColor: "#F5E6D3",
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },

  meetingIconBox: {
    width: 72,
    height: 72,
    backgroundColor: "#FFE5E5",
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },

  wellnessStatsRow: {
    flexDirection: "row",
    gap: 8,
  },

  statBox: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    paddingVertical: 10,
    alignItems: "center",
  },

  statLabel: {
    fontSize: 10,
    color: "#6B7280",
  },

  statValue: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1B7B8C",
  },

  /* ---------- CARE ---------- */

  careCard: {
    backgroundColor: "#F3F4F6",
    borderRadius: 18,
    padding: 16,
  },

  careRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 12,
  },

  careItem: {
    alignItems: "center",
    flex: 1,
  },

  careIcon: {
    width: 60,
    height: 60,
    borderRadius: 12,
    backgroundColor: "#A8DADC",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 6,
  },

  careLabel: {
    fontSize: 9,
    fontWeight: "600",
  },
});
