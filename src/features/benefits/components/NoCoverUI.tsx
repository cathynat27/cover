import { StyleSheet, TouchableOpacity } from 'react-native'
import React from 'react'
import { ThemedView } from '@/src/components/themed-view'
import { ThemedText } from '@/src/components/themed-text'
import { MaterialIcons } from '@expo/vector-icons'
import { router } from 'expo-router'

const NoCoverUI = () => {
  return (
    <ThemedView style={styles.noCoverCard}>
      <MaterialIcons name="link" size={48} color="#275B62" />
      <ThemedText style={styles.noCoverTitle}>Link My Cover</ThemedText>
      <ThemedText style={styles.noCoverSubtitle}>Add your existing policies</ThemedText>

      <TouchableOpacity
        style={styles.linkButton}
        onPress={() => router.push('/link-cover')}
      >
        <ThemedText style={styles.linkButtonText}>Link Cover</ThemedText>
        <MaterialIcons name="arrow-forward" size={20} color="#275B62" />
      </TouchableOpacity>
    </ThemedView>
  )
}

export default NoCoverUI

const styles = StyleSheet.create({
  noCoverCard: {
    backgroundColor: '#fff',
    padding: 32,
    alignItems: 'center',
  },
  noCoverTitle: {
    fontSize: 20,
    fontWeight: '700',
    marginTop: 16,
    marginBottom: 8,
    color: '#275B62',
  },
  noCoverSubtitle: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 24,
  },
  linkButton: {
    flexDirection: 'row',
    borderWidth: 2,
    borderColor: '#275B62',
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 8,
    alignItems: 'center',
    gap: 8,
  },
  linkButtonText: {
    color: '#275B62',
    fontSize: 16,
    fontWeight: '600',
  },
  colorPalette: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 10,
    marginTop: 20,
  },
  colorBox: {
    width: 100,
    height: 100,
    borderRadius: 8,
  },
});