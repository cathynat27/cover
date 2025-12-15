/**
 * ScreenWrapper Component
 * Wraps screens with consistent header, loading, and error state handling
 */

import { ThemedText } from '@/src/components/themed-text';
import { ThemedView } from '@/src/components/themed-view';
import SafeArea from '@/src/components/ui/safeArea';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import React, { ReactNode } from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { ErrorState } from './ErrorState';
import { LoadingState } from './LoadingState';

interface ScreenWrapperProps {
  // Data and loading states
  isLoading: boolean;
  error: string | null;
  hasData: boolean;
  onRetry: () => void;

  // Header configuration
  title: string;
  showBackButton?: boolean;
  onBackPress?: () => void;
  showProfileButton?: boolean;
  onProfilePress?: () => void;
  rightAction?: ReactNode;

  // Loading state customization
  loadingVariant?: 'overview' | 'category' | 'full';

  // Error message override
  noDataMessage?: string;

  // Content
  children: ReactNode;

  // Optional wrapper
  useSafeArea?: boolean;
}

export function ScreenWrapper({
  isLoading,
  error,
  hasData,
  onRetry,
  title,
  showBackButton = false,
  onBackPress,
  showProfileButton = false,
  onProfilePress,
  rightAction,
  loadingVariant = 'full',
  noDataMessage = 'No data available. Please try again.',
  children,
  useSafeArea = true,
}: ScreenWrapperProps) {
  const renderHeader = () => (
    <View style={styles.header}>
      {showBackButton ? (
        <TouchableOpacity
          onPress={onBackPress}
          style={styles.backButton}
          accessible={true}
          accessibilityRole="button"
          accessibilityLabel="Go back"
        >
          <MaterialIcons name="chevron-left" size={28} color="#1F2937" />
        </TouchableOpacity>
      ) : (
        <View style={styles.placeholder} />
      )}

      <ThemedText style={styles.headerTitle}>{title}</ThemedText>

      {rightAction ? (
        rightAction
      ) : showProfileButton ? (
        <TouchableOpacity
          style={styles.profileButton}
          onPress={onProfilePress}
          accessible={true}
          accessibilityRole="button"
          accessibilityLabel="View profile"
        >
          <MaterialIcons name="account-circle" size={28} color="#6B7280" />
        </TouchableOpacity>
      ) : (
        <View style={styles.placeholder} />
      )}
    </View>
  );

  const renderContent = () => {
    // Loading state - show when loading and no data
    if (isLoading && !hasData) {
      return (
        <ThemedView style={styles.container}>
          {renderHeader()}
          <LoadingState variant={loadingVariant} />
        </ThemedView>
      );
    }

    // Error state - show when error and no data
    if (error && !hasData) {
      return (
        <ThemedView style={styles.container}>
          {renderHeader()}
          <ErrorState message={error} onRetry={onRetry} />
        </ThemedView>
      );
    }

    // No data state - show when no loading, no error, but no data
    if (!hasData) {
      return (
        <ThemedView style={styles.container}>
          {renderHeader()}
          <ErrorState message={noDataMessage} onRetry={onRetry} />
        </ThemedView>
      );
    }

    // Success state - render children with header
    return (
      <ThemedView style={styles.container}>
        {renderHeader()}
        {children}
      </ThemedView>
    );
  };

  if (useSafeArea) {
    return <SafeArea>{renderContent()}</SafeArea>;
  }

  return renderContent();
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // backgroundColor: '#F3F4F6',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1F2937',
    flex: 1,
    textAlign: 'center',
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  profileButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'flex-end',
  },
  placeholder: {
    width: 40,
  },
});
