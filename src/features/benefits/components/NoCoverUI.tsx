import { ThemedText } from '@/src/components/themed-text'
import { ThemedView } from '@/src/components/themed-view'
import { MaterialIcons } from '@expo/vector-icons'
import { router } from 'expo-router'
import React, { useEffect, useRef } from 'react'
import { Animated, StyleSheet, TouchableOpacity } from 'react-native'

const NoCoverUI = () => {
  const scaleAnim = useRef(new Animated.Value(0)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 40,
        friction: 7,
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
    ]).start();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <Animated.View
      style={[
        styles.wrapper,
        {
          opacity: fadeAnim,
          transform: [{ scale: scaleAnim }],
        }
      ]}
    >
      <ThemedView style={styles.noCoverCard}>
        {/* Icon with gradient background effect */}
        <ThemedView style={styles.iconWrapper}>
          <ThemedView style={styles.iconBackgroundOuter}>
            <ThemedView style={styles.iconBackgroundInner}>
              <MaterialIcons name="link" size={56} color="#275B62" />
            </ThemedView>
          </ThemedView>
        </ThemedView>

        {/* Content */}
        <ThemedText style={styles.noCoverTitle}>Link My Cover</ThemedText>
        <ThemedText style={styles.noCoverSubtitle}>
          Connect your existing insurance policies{'\n'}in just a few taps
        </ThemedText>

        {/* Enhanced Button */}
        <TouchableOpacity
          style={styles.linkButton}
          onPress={() => router.push('/link-cover')}
          activeOpacity={0.85}
        >
          <ThemedView style={styles.buttonContent}>
            <ThemedText style={styles.linkButtonText}>Link Cover</ThemedText>
            <ThemedView style={styles.arrowContainer}>
              <MaterialIcons name="arrow-forward" size={20} color="#0000" />
            </ThemedView>
          </ThemedView>
        </TouchableOpacity>
      </ThemedView>
    </Animated.View>
  )
}

export default NoCoverUI

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  noCoverCard: {
    backgroundColor: '#FFFFFF',
    padding: 40,
    alignItems: 'center',
    borderRadius: 24,
  },
  iconWrapper: {
    marginBottom: 24,
  },
  iconBackgroundOuter: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#E6F4F5',
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconBackgroundInner: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: '#F0F9FA',
    justifyContent: 'center',
    alignItems: 'center',
  },
  noCoverTitle: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 12,
    color: '#1F2937',
    letterSpacing: -0.5,
    fontFamily: 'PlayfairDisplay_700Bold',
  },
  noCoverSubtitle: {
    fontSize: 15,
    color: '#6B7280',
    marginBottom: 32,
    textAlign: 'center',
    lineHeight: 22,
    fontFamily: 'Manrope_400Regular',
  },
  linkButton: {
    width: '100%',
    borderRadius: 14,
    overflow: 'hidden',
    backgroundColor: '#275B62',
    shadowColor: '#275B62',
    shadowOffset: { width: 2, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 4,
  },
  buttonContent: {
    flexDirection: 'row',
    paddingVertical: 18,
    paddingHorizontal: 28,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  linkButtonText: {
    color: '#000000',
    fontSize: 17,
    fontWeight: '700',
    letterSpacing: 0.3,
    fontFamily: 'Manrope_700Bold',
  },
  arrowContainer: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  helperText: {
    fontSize: 13,
    color: '#9CA3AF',
    marginTop: 16,
    fontWeight: '500',
    fontFamily: 'Manrope_400Regular',
  },
});