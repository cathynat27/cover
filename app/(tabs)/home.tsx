import { LogoFull } from "@/src/components/ui/LogoFull";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* ================= HEADER ================= */}
        <View style={styles.header}>
          <View style={styles.logoContainer}>
             <LogoFull width={110} height={35} />
          </View>

          <View style={styles.headerRight}>
            <TouchableOpacity>
              <Ionicons name="notifications-outline" size={24} color="#374151" />
            </TouchableOpacity>
            <View style={styles.avatar} />
          </View>
        </View>

        <Text style={styles.greeting}>HI LIZ</Text>

        {/* ================= MY COVERS ================= */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Ionicons name="shield-checkmark" size={18} color="#275B62" />
            <Text style={styles.sectionTitle}>My Covers</Text>
          </View>

          <View style={styles.myCoversCard}>
            {/* Left Column */}
            <View style={styles.myCoversLeft}>
              <Text style={styles.cardTitle}>Convenience</Text>
              <Text style={styles.cardSubtitle}>at your fingertips</Text>
              <View style={styles.illustrationWrapper}>
                 <Image 
                  source={{ uri: 'https://img.freepik.com/free-vector/flat-woman-relaxing-home_23-2148893698.jpg' }} 
                  style={styles.relaxImage}
                  resizeMode="contain"
                 />
              </View>
            </View>
            
            {/* Right Column */}
            <View style={styles.myCoversRight}>
               <View style={styles.globeContainer}>
                  <View style={styles.globeSideBar} />
                  <View style={styles.globeCenter}>
                     <Ionicons name="earth" size={48} color="#275B62" />
                  </View>
                  <View style={styles.globeSideBar} />
               </View>
               
               <TouchableOpacity style={styles.linkCoverButton}>
                  <Text style={styles.linkCoverButtonText}>+ Link Cover</Text>
               </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* ================= QUICK ACTIONS ================= */}
        <TouchableOpacity style={styles.quickActions}>
          <Text style={styles.quickActionsText}>Quick Actions</Text>
        </TouchableOpacity>

        {/* ================= WELLNESS ================= */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <MaterialCommunityIcons name="dumbbell" size={18} color="#275B62" />
            <Text style={styles.sectionTitle}>Wellness</Text>
          </View>

          <View style={styles.wellnessCard}>
            <View style={styles.wellnessContent}>
                <View style={styles.wellnessTextSection}>
                    <Text style={styles.cardTitle}>Lets do it</Text>
                    <Text style={styles.cardSubtitle}>one step at a time</Text>
                </View>
                
                <Image 
                    source={{ uri: 'https://img.freepik.com/free-vector/flat-woman-relaxing-home_23-2148893698.jpg' }} 
                    style={styles.treadmillImage}
                    resizeMode="contain"
                />
                
                <View style={styles.wellnessStatsSection}>
                    <View style={styles.statBox}>
                        <Text style={styles.statLabel}>Steps</Text>
                        <Text style={styles.statValue}>0</Text>
                    </View>
                    <View style={styles.statBox}>
                        <Text style={styles.statLabel}>BMI</Text>
                        <Text style={styles.statValue}>10.0</Text>
                    </View>
                </View>
            </View>
          </View>
        </View>

        {/* ================= CARE ================= */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Ionicons name="medkit" size={18} color="#275B62" />
            <Text style={styles.sectionTitle}>Care</Text>
          </View>

          <View style={styles.careCard}>
            <Text style={styles.cardTitle}>Access Healthcare</Text>
            <Text style={styles.cardSubtitle}>seamlessly</Text>

            <View style={styles.careGrid}>
              <CareItem icon="stethoscope" label="VISIT" color="#A8DADC" iconLib="material" />
              <CareItem icon="shield-checkmark-outline" label="BENEFITS" color="#E0F2F1" iconLib="ion" />
              <CareItem icon="wallet-outline" label="SPENT" color="#E0F7FA" iconLib="ion" />
              <CareItem 
                icon="hospital-building" 
                label="HOSPITALS" 
                color="#B2DFDB" 
                iconLib="material" 
                onPress={() => router.push('/providers')}
              />
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

/* ================= COMPONENTS ================= */

function CareItem({
  icon,
  label,
  color,
  iconLib,
  onPress
}: {
  icon: any;
  label: string;
  color: string;
  iconLib: "material" | "ion";
  onPress?: () => void;
}) {
  return (
    <TouchableOpacity style={styles.careItem} onPress={onPress}>
      <View style={[styles.careIconBox, { backgroundColor: color }]}>
        {iconLib === "material" ? (
          <MaterialCommunityIcons name={icon} size={24} color="#275B62" />
        ) : (
          <Ionicons name={icon} size={24} color="#275B62" />
        )}
      </View>
      <Text style={styles.careLabel}>{label}</Text>
    </TouchableOpacity>
  );
}

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  scrollContent: {
    paddingBottom: 40,
  },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  logoContainer: {
    // Adjust if needed
  },
  headerRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#E5E7EB",
  },
  greeting: {
    textAlign: "right",
    paddingHorizontal: 20,
    fontSize: 12,
    fontFamily: 'Manrope_400Regular',
    color: "#6B7280",
    marginBottom: 16,
    marginTop: 4,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 16,
    fontFamily: 'PlayfairDisplay_700Bold',
    color: "#111827",
  },
  
  /* ---------- MY COVERS ---------- */
  myCoversCard: {
    backgroundColor: "#F3F4F6",
    borderRadius: 20,
    padding: 16,
    flexDirection: 'row',
    gap: 16,
  },
  myCoversLeft: {
    flex: 1,
    justifyContent: 'space-between',
  },
  myCoversRight: {
    width: 140,
    justifyContent: 'space-between',
    gap: 12,
  },
  cardTitle: {
    fontSize: 16,
    fontFamily: 'Manrope_700Bold',
    color: "#111827",
  },
  cardSubtitle: {
    fontSize: 13,
    fontFamily: 'Manrope_400Regular',
    color: "#6B7280",
    marginTop: 2,
  },
  illustrationWrapper: {
    marginTop: 12,
    height: 100,
    width: '100%',
    backgroundColor: '#FFE4C4', // Beige-ish
    borderRadius: 12,
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
  },
  relaxImage: {
    width: '100%',
    height: '100%',
  },
  globeContainer: {
    height: 80,
    flexDirection: 'row',
    borderRadius: 12,
    overflow: 'hidden',
  },
  globeSideBar: {
    width: 24,
    backgroundColor: '#80CBC4', // Teal-ish
    height: '100%',
  },
  globeCenter: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  linkCoverButton: {
    backgroundColor: "#275B62",
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: "center",
    width: '100%',
  },
  linkCoverButtonText: {
    color: "#FFFFFF",
    fontFamily: 'Manrope_700Bold',
    fontSize: 14,
  },

  /* ---------- QUICK ACTIONS ---------- */
  quickActions: {
    marginHorizontal: 20,
    backgroundColor: "#275B62",
    borderRadius: 24,
    paddingVertical: 14,
    alignItems: "center",
    marginBottom: 24,
  },
  quickActionsText: {
    color: "#FFFFFF",
    fontFamily: 'Manrope_700Bold',
    fontSize: 14,
  },

  /* ---------- WELLNESS ---------- */
  wellnessCard: {
    backgroundColor: "#F3F4F6",
    borderRadius: 20,
    padding: 16,
  },
  wellnessContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  wellnessTextSection: {
    flex: 1,
    paddingRight: 4,
  },
  treadmillImage: {
    width: 100,
    height: 80,
    marginHorizontal: 4,
  },
  wellnessStatsSection: {
    gap: 12,
  },
  statBox: {
    backgroundColor: "#E5E7EB",
    borderRadius: 12,
    paddingVertical: 8,
    paddingHorizontal: 12,
    alignItems: "center",
    minWidth: 60,
  },
  statLabel: {
    fontSize: 10,
    fontFamily: 'Manrope_400Regular',
    color: "#6B7280",
  },
  statValue: {
    fontSize: 14,
    fontFamily: 'Manrope_700Bold',
    color: "#275B62",
    marginTop: 2,
  },

  /* ---------- CARE ---------- */
  careCard: {
    backgroundColor: "#F3F4F6",
    borderRadius: 20,
    padding: 16,
  },
  careGrid: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 16,
  },
  careItem: {
    alignItems: "center",
    flex: 1,
  },
  careIconBox: {
    width: 56,
    height: 56,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
  },
  careLabel: {
    fontSize: 10,
    fontFamily: 'Manrope_700Bold',
    color: "#374151",
    textTransform: 'uppercase',
  },
});
