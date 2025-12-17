import { MaterialIcons } from '@expo/vector-icons';
import React from 'react';
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

interface LinkMoreCoversButtonProps {
  onPress: () => void;
  hasCovers?: boolean;
}

export const LinkMoreCoversButton: React.FC<LinkMoreCoversButtonProps> = ({
  onPress,
  hasCovers = false,
}) => {
  return (
    <TouchableOpacity
      activeOpacity={0.7}
      onPress={onPress}
      style={styles.container}
    >
      <View style={styles.content}>
        <View style={styles.iconContainer}>
          <MaterialIcons name="add-circle-outline" size={32} color="#275B62" />
        </View>
        <View style={styles.textContainer}>
          <Text style={styles.title}>
            {hasCovers ? 'Link Another Cover' : 'Link Your First Cover'}
          </Text>
          <Text style={styles.subtitle}>
            {hasCovers
              ? 'Add more insurance covers to your account'
              : 'Get started by linking your insurance cover'
            }
          </Text>
        </View>
        <MaterialIcons name="chevron-right" size={24} color="#275B62" />
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 16,
    marginVertical: 8,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 2,
    borderColor: '#275B62',
    borderStyle: 'dashed',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },
  iconContainer: {
    marginRight: 12,
  },
  textContainer: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontFamily: 'Manrope_700Bold',
    color: '#275B62',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 13,
    fontFamily: 'Manrope_500Medium',
    color: '#6B7280',
    lineHeight: 18,
  },
});
