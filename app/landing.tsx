import { ThemedText } from '@/src/components/themed-text';
import { HealthInsuranceAnimated } from '@/src/components/ui/HealthInsuranceAnimated';
import { Colors } from '@/src/constants/theme';
import { MaterialIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React, { useEffect, useRef } from 'react';
import {
  Animated,
  Dimensions,
  Easing,
  Image,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');

import { useColorScheme } from '@/src/hooks/use-color-scheme';

export default function LandingScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const floatAnim = useRef(new Animated.Value(0)).current;
  const pulseAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(floatAnim, {
          toValue: 1,
          duration: 2200,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: true,
        }),
        Animated.timing(floatAnim, {
          toValue: 0,
          duration: 2200,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: true,
        }),
      ])
    ).start();

    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1600,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 0,
          duration: 1600,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, [floatAnim, pulseAnim]);

  const floatTranslate = floatAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, -12],
  });

  const pulseScale = pulseAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 1.06],
  });

  return (
    <View style={[styles.container, { paddingTop: insets.top, paddingBottom: insets.bottom }]}>
      <StatusBar style={isDark ? "light" : "dark"} />

      {isDark ? (
        <LinearGradient
          colors={["#0F2027", "#203A43", Colors.light.tint]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={StyleSheet.absoluteFill}
        />
      ) : (
        <View style={[StyleSheet.absoluteFill, { backgroundColor: '#F5F7FA' }]} />
      )}

      <View style={styles.ambientDotOne} />
      <View style={styles.ambientDotTwo} />

      <View style={[styles.card, !isDark && styles.cardLight]}>
        <View style={styles.headerContainer}>
          <View style={[styles.brandRow, isDark && styles.brandRowDark]}>
            <Image 
              source={require('@/assets/images/logo-full.png')}
              style={{ width: 180, height: 60, resizeMode: 'contain' }}
            />
          </View>
        </View>

        <View style={styles.badgesRow}>
          {[
            { text: 'Fast', icon: 'speed' },
            { text: 'Reliable', icon: 'verified-user' },
            { text: 'Trusted', icon: 'thumb-up' }
          ].map((badge, index) => (
            <View key={index} style={[styles.badge, !isDark && styles.badgeLight]}>
              <MaterialIcons 
                name={badge.icon as any} 
                size={18} 
                color={isDark ? '#E9F4F6' : '#4B5563'} 
                style={{ marginRight: 8 }}
              />
              <ThemedText style={[styles.badgeText, !isDark && styles.badgeTextLight]}>{badge.text}</ThemedText>
            </View>
          ))}
        </View>

        <Animated.View style={[styles.illustrationContainer, { transform: [{ translateY: floatTranslate }] }]}>
          <View style={[styles.illustrationBackdrop, isDark ? styles.illustrationBackdropDark : styles.illustrationBackdropLight]} />
          <View style={[styles.glow, !isDark && styles.glowLight]} />
          <Animated.View style={{ transform: [{ scale: pulseScale }] }}>
            <HealthInsuranceAnimated width={width * 0.85} height={width * 0.65} />
          </Animated.View>
        </Animated.View>

        <View style={styles.copyBlock}>
          <ThemedText style={[styles.welcomeText, !isDark && styles.welcomeTextLight]}>Smart Insurance Cover</ThemedText>
          <ThemedText style={[styles.subText, !isDark && styles.subTextLight]}>
            Track your insurance cover, find nearby hospitals, and instantly talk to a doctor on video.
          </ThemedText>
        </View>

        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={[styles.primaryButton, styles.primaryButtonSpacing]}
            onPress={() => router.push('/(auth)/login')}
          >
            <ThemedText style={styles.primaryButtonText}>Log In</ThemedText>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.secondaryButton, !isDark && styles.secondaryButtonLight]} 
            onPress={() => router.push('/(auth)/register')}
          >
            <ThemedText style={[styles.secondaryButtonText, !isDark && styles.secondaryButtonTextLight]}>Sign Up</ThemedText>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    position: 'relative',
  },
  card: {
    flex: 1,
    marginHorizontal: 4,
    marginVertical: 16,
    paddingHorizontal: 20,
    paddingVertical: 24,
    borderRadius: 28,
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.12)',
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowOffset: { width: 0, height: 12 },
    shadowRadius: 24,
    elevation: 12,
  },
  cardLight: {
    backgroundColor: '#FFFFFF',
    borderColor: '#E5E7EB',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 16,
    elevation: 4,
  },
  headerContainer: {
    alignItems: 'center',
    marginBottom: 12,
  },
  badgesRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 8,
    marginBottom: 12,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexShrink: 1,
  },
  brandRowDark: {
    backgroundColor: 'rgba(255,255,255,0.9)',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 100,
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  badgeLight: {
    backgroundColor: '#F3F4F6',
    borderColor: '#E5E7EB',
  },
  badgeText: {
    color: '#E9F4F6',
    fontWeight: '600',
    fontSize: 14,
    fontFamily: 'Manrope_700Bold',
  },
  badgeTextLight: {
    color: '#4B5563',
  },
  illustrationContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 12,
  },
  illustrationBackdrop: {
    position: 'absolute',
    width: width * 0.8,
    height: width * 0.8,
    borderRadius: (width * 0.8) / 2,
    opacity: 0.85,
  },
  illustrationBackdropDark: {
    backgroundColor: 'rgba(22, 34, 42, 0.9)',
  },
  illustrationBackdropLight: {
    backgroundColor: 'rgba(230, 244, 254, 0.9)',
  },
  glow: {
    position: 'absolute',
    width: width * 0.7,
    height: width * 0.7,
    borderRadius: (width * 0.7) / 2,
    backgroundColor: Colors.light.tint,
    opacity: 0.18,
    shadowColor: Colors.light.tint,
    shadowOpacity: 0.5,
    shadowRadius: 40,
    shadowOffset: { width: 0, height: 10 },
    elevation: 6,
  },
  glowLight: {
    backgroundColor: Colors.light.tint,
    opacity: 0.1,
  },
  copyBlock: {
    marginTop: 4,
    marginBottom: 20,
  },
  welcomeText: {
    fontSize: 24,
    fontWeight: '700',
    color: '#F7FBFC',
    textAlign: 'center',
    marginBottom: 6,
    fontFamily: 'PlayfairDisplay_700Bold',
  },
  welcomeTextLight: {
    color: '#11181C',
  },
  subText: {
    fontSize: 16,
    color: '#D0E2E7',
    textAlign: 'center',
    lineHeight: 22,
    paddingHorizontal: 8,
    fontFamily: 'Manrope_400Regular',
  },
  subTextLight: {
    color: '#4B5563',
  },
  buttonContainer: {
    marginTop: 4,
    width: '100%',
  },
  primaryButton: {
    height: 56,
    borderRadius: 16,
    backgroundColor: Colors.light.tint,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: Colors.light.tint,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.35,
    shadowRadius: 12,
    elevation: 8,
    width: '100%',
  },
  primaryButtonSpacing: {
    marginBottom: 14,
  },
  primaryButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
    fontFamily: 'Manrope_700Bold',
  },
  secondaryButton: {
    height: 56,
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.08)',
    width: '100%',
  },
  secondaryButtonLight: {
    borderColor: '#E5E7EB',
    backgroundColor: 'transparent',
  },
  secondaryButtonText: {
    color: '#E6F1F4',
    fontSize: 18,
    fontWeight: '700',
    fontFamily: 'Manrope_700Bold',
  },
  secondaryButtonTextLight: {
    color: '#374151',
  },
  ambientDotOne: {
    position: 'absolute',
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: 'rgba(255,255,255,0.1)',
    top: 40,
    left: 24,
    opacity: 0.6,
  },
  ambientDotTwo: {
    position: 'absolute',
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: 'rgba(255,255,255,0.08)',
    bottom: 10,
    right: -30,
    opacity: 0.5,
  },
});
