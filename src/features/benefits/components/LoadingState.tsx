/**
 * LoadingState Component
 * Displays loading skeleton for benefits screens
 */

import React from 'react';
import { Animated, StyleSheet, View } from 'react-native';

interface LoadingStateProps {
  variant?: 'overview' | 'category' | 'full';
}

export function LoadingState({ variant = 'full' }: LoadingStateProps) {
  const shimmerValue = React.useRef(new Animated.Value(0)).current;

  React.useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(shimmerValue, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(shimmerValue, {
          toValue: 0,
          duration: 1000,
          useNativeDriver: true,
        }),
      ])
    );
    animation.start();
    return () => animation.stop();
  }, [shimmerValue]);

  const opacity = shimmerValue.interpolate({
    inputRange: [0, 1],
    outputRange: [0.3, 0.7],
  });

  const SkeletonBox = ({ width, height, style }: { width: number | string; height: number; style?: any }) => (
    <Animated.View
      style={[
        styles.skeleton,
        { width, height, opacity },
        style,
      ]}
    />
  );

  if (variant === 'overview') {
    return (
      <View style={styles.overviewCard}>
        <SkeletonBox width="60%" height={24} style={{ marginBottom: 12 }} />
        <View style={styles.row}>
          <SkeletonBox width="40%" height={16} />
          <SkeletonBox width="30%" height={16} />
        </View>
        <SkeletonBox width="100%" height={10} style={{ marginTop: 8, borderRadius: 5 }} />
      </View>
    );
  }

  if (variant === 'category') {
    return (
      <View style={styles.categoryCard}>
        <View style={styles.categoryContent}>
          <SkeletonBox width={44} height={44} style={{ borderRadius: 22 }} />
          <View style={styles.categoryDetails}>
            <SkeletonBox width="50%" height={18} style={{ marginBottom: 6 }} />
            <SkeletonBox width="70%" height={14} style={{ marginBottom: 6 }} />
            <SkeletonBox width="100%" height={6} style={{ borderRadius: 3 }} />
          </View>
        </View>
      </View>
    );
  }

  // Full loading state
  return (
    <View
      style={styles.container}
      accessible={true}
      accessibilityLabel="Loading benefits data"
      accessibilityRole="progressbar"
    >
      {/* Overview skeleton */}
      <View style={styles.overviewCard}>
        <SkeletonBox width="60%" height={24} style={{ marginBottom: 12 }} />
        <View style={styles.row}>
          <SkeletonBox width="40%" height={16} />
          <SkeletonBox width="30%" height={16} />
        </View>
        <SkeletonBox width="100%" height={10} style={{ marginTop: 8, borderRadius: 5 }} />
      </View>

      {/* Category skeletons */}
      {[1, 2, 3, 4].map((i) => (
        <View key={i} style={styles.categoryCard}>
          <View style={styles.categoryContent}>
            <SkeletonBox width={44} height={44} style={{ borderRadius: 22 }} />
            <View style={styles.categoryDetails}>
              <SkeletonBox width="50%" height={18} style={{ marginBottom: 6 }} />
              <SkeletonBox width="70%" height={14} style={{ marginBottom: 6 }} />
              <SkeletonBox width="100%" height={6} style={{ borderRadius: 3 }} />
            </View>
          </View>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 8,
  },
  skeleton: {
    backgroundColor: '#E5E7EB',
    borderRadius: 4,
  },
  overviewCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginHorizontal: 16,
    marginVertical: 8,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  categoryCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginHorizontal: 16,
    marginVertical: 6,
  },
  categoryContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  categoryDetails: {
    flex: 1,
    marginLeft: 12,
  },
});
