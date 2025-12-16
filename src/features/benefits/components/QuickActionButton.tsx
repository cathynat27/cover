import { ThemedText } from "@/src/components/themed-text";
import { ThemedView } from "@/src/components/themed-view";
import { Colors } from "@/src/constants/theme";
import { MaterialIcons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, TouchableOpacity } from "react-native";

// Memoized Quick Action Button Component
const QuickActionButton = React.memo(({ icon, label, onPress }: {
  icon: string;
  label: string;
  onPress: () => void;
}) => {
  return (
    <TouchableOpacity
      style={styles.quickActionButton}
      onPress={onPress}
      activeOpacity={0.7}
      accessible={true}
      accessibilityRole="button"
      accessibilityLabel={`View ${label.toLowerCase()} details`}
    >
      <ThemedView style={styles.iconContainer}>
        <MaterialIcons name={icon as any} size={24} color={Colors.light.tint} />
      </ThemedView>
      <ThemedText style={styles.quickActionText}>{label}</ThemedText>
    </TouchableOpacity>
  );
});

QuickActionButton.displayName = 'QuickActionButton';

export default QuickActionButton;

const styles = StyleSheet.create({
  quickActionButton: {
    alignItems: 'center',
    flex: 1,
    paddingVertical: 4,
  },
  iconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#F0F9FA',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  quickActionText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#374151',
    marginTop: 4,
    fontFamily: 'Manrope_700Bold',
  },
})