/**
 * Benefits Routes Layout
 * Provides BenefitsProvider context to all benefits screens
 */

import { BenefitsProvider } from '@/src/features/benefits';
import { Stack } from 'expo-router';
import React from 'react';

export default function BenefitsLayout() {
  return (
    <BenefitsProvider useMockData={true}>
      <Stack
        screenOptions={{
          headerShown: false,
          animation: 'slide_from_right',
        }}
      >
        <Stack.Screen
          name="index"
          options={{
            title: 'Benefits',
          }}
        />
        <Stack.Screen
          name="breakdown"
          options={{
            title: 'Benefits Breakdown',
          }}
        />
        <Stack.Screen
          name="category/[id]"
          options={{
            title: 'Category Details',
          }}
        />
        <Stack.Screen
          name="coverage"
          options={{
            title: 'Coverage Details',
          }}
        />
        <Stack.Screen
          name="renewal"
          options={{
            title: 'Renewal Date',
          }}
        />
      </Stack>
    </BenefitsProvider>
  );
}
