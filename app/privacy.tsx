import { useColorScheme } from '@/src/hooks/use-color-scheme';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const BACKGROUND_LIGHT = '#f6f7f8';
const BACKGROUND_DARK = '#121d20';

export default function PrivacyScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const backgroundColor = isDark ? BACKGROUND_DARK : BACKGROUND_LIGHT;
  const textColor = isDark ? '#FFFFFF' : '#111617';
  const subTextColor = isDark ? '#D1D5DB' : '#6B7280';

  return (
    <SafeAreaView style={[styles.container, { backgroundColor }]} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <MaterialIcons name="chevron-left" size={32} color={textColor} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: textColor }]}>Privacy Policy</Text>
        <View style={{ width: 32 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={[styles.paragraph, { color: textColor }]}>
          Last updated: December 2025
        </Text>
        
        <Text style={[styles.heading, { color: textColor }]}>1. Introduction</Text>
        <Text style={[styles.paragraph, { color: subTextColor }]}>
          Welcome to YoCover. We respect your privacy and are committed to protecting your personal data.
        </Text>

        <Text style={[styles.heading, { color: textColor }]}>2. Data We Collect</Text>
        <Text style={[styles.paragraph, { color: subTextColor }]}>
          We may collect personal identification information (Name, email address, phone number, etc.) and health-related information necessary for providing our services.
        </Text>

        <Text style={[styles.heading, { color: textColor }]}>3. How We Use Your Data</Text>
        <Text style={[styles.paragraph, { color: subTextColor }]}>
          We use your data to process claims, find providers, and improve our services. We do not sell your data to third parties.
        </Text>

        <Text style={[styles.heading, { color: textColor }]}>4. Contact Us</Text>
        <Text style={[styles.paragraph, { color: subTextColor }]}>
          If you have any questions about this Privacy Policy, please contact us via our Support channel.
        </Text>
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
  heading: {
    fontSize: 18,
    fontFamily: 'Manrope_700Bold',
    marginTop: 24,
    marginBottom: 8,
  },
  paragraph: {
    fontSize: 16,
    fontFamily: 'Manrope_400Regular',
    lineHeight: 24,
    marginBottom: 16,
  },
});
