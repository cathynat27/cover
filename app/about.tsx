import { useColorScheme } from '@/src/hooks/use-color-scheme';
import { MaterialIcons } from '@expo/vector-icons';
import Constants from 'expo-constants';
import { useRouter } from 'expo-router';
import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const PRIMARY_COLOR = '#275B62';
const BACKGROUND_LIGHT = '#f6f7f8';
const BACKGROUND_DARK = '#121d20';

export default function AboutScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const backgroundColor = isDark ? BACKGROUND_DARK : BACKGROUND_LIGHT;
  const textColor = isDark ? '#FFFFFF' : '#111617';
  const subTextColor = isDark ? '#D1D5DB' : '#6B7280';
  const cardBg = isDark ? '#1F2937' : '#FFFFFF';

  const version = Constants.expoConfig?.version || '1.0.0';

  return (
    <SafeAreaView style={[styles.container, { backgroundColor }]} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <MaterialIcons name="chevron-left" size={32} color={textColor} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: textColor }]}>About Us</Text>
        <View style={{ width: 32 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.logoContainer}>
          <View style={styles.logoPlaceholder}>
             {/* Replace with actual Logo component if available */}
             <Text style={styles.logoText}>YoCover</Text>
          </View>
          <Text style={[styles.appName, { color: textColor }]}>YoCover Mobile</Text>
          <Text style={[styles.version, { color: subTextColor }]}>Version {version}</Text>
        </View>

        <View style={[styles.card, { backgroundColor: cardBg }]}>
          <Text style={[styles.description, { color: textColor }]}>
            YoCover is your comprehensive health insurance companion. We simplify the process of managing your health coverage, finding providers, and tracking claims.
          </Text>
          <Text style={[styles.description, { color: textColor, marginTop: 12 }]}>
            Our mission is to make healthcare accessible and understandable for everyone. With YoCover, you're always covered.
          </Text>
        </View>

        <View style={styles.footer}>
          <Text style={[styles.copyright, { color: subTextColor }]}>
            © 2025 YoCover Inc. All rights reserved.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  backButton: {
    padding: 4,
  },
  headerTitle: {
    fontSize: 20,
    fontFamily: 'PlayfairDisplay_700Bold',
  },
  content: {
    padding: 24,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 40,
    marginTop: 20,
  },
  logoPlaceholder: {
    width: 100,
    height: 100,
    borderRadius: 20,
    backgroundColor: PRIMARY_COLOR,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  logoText: {
    color: '#FFFFFF',
    fontFamily: 'PlayfairDisplay_700Bold',
    fontSize: 20,
  },
  appName: {
    fontSize: 24,
    fontFamily: 'Manrope_700Bold',
    marginBottom: 8,
  },
  version: {
    fontSize: 14,
    fontFamily: 'Manrope_400Regular',
  },
  card: {
    padding: 24,
    borderRadius: 16,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  description: {
    fontSize: 16,
    fontFamily: 'Manrope_400Regular',
    lineHeight: 24,
  },
  footer: {
    alignItems: 'center',
    marginTop: 'auto',
  },
  copyright: {
    fontSize: 12,
    fontFamily: 'Manrope_400Regular',
  },
});
