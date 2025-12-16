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
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: '#6B7280',
  },
  greeting: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 24,
    color: '#275B62',
  },
  coverCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  coverHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    gap: 12,
  },
  coverTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#275B62',
  },
  coverDetails: {
    gap: 12,
    marginBottom: 20,
  },
  coverDetail: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  coverLabel: {
    fontSize: 14,
    color: '#6B7280',
  },
  coverValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
  },
  coverValueDanger: {
    fontSize: 16,
    fontWeight: '600',
    color: '#DC2626',
  },
  coverValueSuccess: {
    fontSize: 16,
    fontWeight: '600',
    color: '#059669',
  },
  viewButton: {
    flexDirection: 'row',
    backgroundColor: '#275B62',
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  viewButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  noCoverCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 32,
    alignItems: 'center',
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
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