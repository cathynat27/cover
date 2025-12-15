/**
 * Coverage Details Screen
 * Displays full policy coverage details and documents
 */

import { ThemedText } from '@/src/components/themed-text';
import { ThemedView } from '@/src/components/themed-view';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { useRouter } from 'expo-router';
import * as WebBrowser from 'expo-web-browser';
import React, { useEffect } from 'react';
import {
  Alert,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  CoverageDetailsCard,
  ErrorState,
  LoadingState,
} from '../components';
import { useBenefits } from '../context/BenefitsContext';
import { PolicyDocument } from '../types';
import SafeArea from '@/src/components/ui/safeArea';

export function CoverageDetailsScreen() {
  const router = useRouter();
  const { plan, isLoading, error, loadBenefits } = useBenefits();

  useEffect(() => {
    if (!plan) {
      loadBenefits();
    }
  }, [plan, loadBenefits]);

  const handleGoBack = () => {
    router.back();
  };

  const handleViewIdCard = () => {
    // Navigate to ID card screen or show modal
    Alert.alert('ID Card', 'Opening digital ID card...');
  };

  const handleDocumentPress = async (document: PolicyDocument) => {
    if (document.url) {
      try {
        await WebBrowser.openBrowserAsync(document.url);
      } catch {
        Alert.alert('Error', 'Could not open document');
      }
    } else {
      Alert.alert('Document', `Opening ${document.name}...`);
    }
  };

  const handleFindProvider = () => {
    // Navigate to provider finder
    Alert.alert('Find Provider', 'Opening provider search...');
  };

  if (isLoading && !plan) {
    return (
      <ThemedView style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity
            onPress={handleGoBack}
            style={styles.backButton}
            accessible={true}
            accessibilityRole="button"
            accessibilityLabel="Go back"
          >
            <MaterialIcons name="arrow-back" size={24} color="#1F2937" />
          </TouchableOpacity>
          <ThemedText style={styles.headerTitle}>Coverage Details</ThemedText>
          {/* <TouchableOpacity
            style={styles.shareButton}
            accessible={true}
            accessibilityRole="button"
            accessibilityLabel="Share coverage details"
          >
            <MaterialIcons name="share" size={24} color="#6B7280" />
          </TouchableOpacity> */}
        </View>
        <LoadingState variant="full" />
      </ThemedView>
    );
  }

  if (error || !plan) {
    return (
      <ThemedView style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity
            onPress={handleGoBack}
            style={styles.backButton}
            accessible={true}
            accessibilityRole="button"
            accessibilityLabel="Go back"
          >
            <MaterialIcons name="arrow-back" size={24} color="#1F2937" />
          </TouchableOpacity>
          <ThemedText style={styles.headerTitle}>Coverage Details</ThemedText>
          <View style={styles.placeholder} />
        </View>
        <ErrorState
          message={error || "Could not load coverage details"}
          onRetry={() => loadBenefits()}
        />
      </ThemedView>
    );
  }

  return (
    <SafeArea>
      <ThemedView style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            onPress={handleGoBack}
            style={styles.backButton}
            accessible={true}
            accessibilityRole="button"
            accessibilityLabel="Go back"
          >
            <MaterialIcons name="arrow-back" size={24} color="#1F2937" />
          </TouchableOpacity>
          <ThemedText style={styles.headerTitle}>Coverage Details</ThemedText>
          <View />
          {/* <TouchableOpacity
            style={styles.shareButton}
            accessible={true}
            accessibilityRole="button"
            accessibilityLabel="Share coverage details"
          >
            <MaterialIcons name="share" size={24} color="#6B7280" />
          </TouchableOpacity> */}
        </View>

        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <CoverageDetailsCard
            plan={plan}
            onViewIdCard={handleViewIdCard}
            onDocumentPress={handleDocumentPress}
            onFindProviderPress={handleFindProvider}
          />
        </ScrollView>
      </ThemedView>
    </SafeArea>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingBottom: 8,
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1F2937',
  },
  shareButton: {
    padding: 8,
  },
  placeholder: {
    width: 40,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingTop: 8,
  },
});
