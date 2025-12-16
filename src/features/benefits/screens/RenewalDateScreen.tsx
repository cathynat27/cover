/**
 * Renewal Date Screen
 * Displays policy renewal information and actions
 */

import { useRouter } from 'expo-router';
import React, { useEffect } from 'react';
import {
  Alert,
  ScrollView,
  StyleSheet,
} from 'react-native';
import {
  RenewalDateCard,
  ScreenWrapper,
} from '../components';
import { useBenefits } from '../context/BenefitsContext';

export function RenewalDateScreen() {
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

  const handleRenewPress = () => {
    // Navigate to renewal flow or external link
    Alert.alert(
      'Renew Policy',
      'You will be redirected to complete your policy renewal.',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Continue', onPress: () => console.log('Renewal started') },
      ]
    );
  };

  const handleSetReminder = () => {
    // Set calendar reminder or push notification
    Alert.alert(
      'Set Reminder',
      'Would you like to set a reminder for your policy renewal?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Set Reminder',
          onPress: () => Alert.alert('Success', 'Reminder has been set!')
        },
      ]
    );
  };

  return (
    <ScreenWrapper
      isLoading={isLoading}
      error={error || (!plan ? 'Could not load renewal information' : null)}
      hasData={!!plan}
      onRetry={() => loadBenefits()}
      title="Renewal Date"
      showBackButton={true}
      onBackPress={handleGoBack}
      loadingVariant="overview"
      useSafeArea={true}
    >
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {plan && (
          <RenewalDateCard
            renewal={plan.renewal}
            onRenewPress={handleRenewPress}
            onSetReminderPress={handleSetReminder}
          />
        )}
      </ScrollView>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingTop: 16,
    paddingBottom: 24,
  },
});
