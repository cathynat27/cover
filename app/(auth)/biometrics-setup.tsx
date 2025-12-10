import { useColorScheme } from '@/src/hooks/use-color-scheme';
import { storage } from '@/src/utils/storage';
import { Ionicons, MaterialIcons } from '@expo/vector-icons';
import * as LocalAuthentication from 'expo-local-authentication';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Alert, Image, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const PRIMARY_COLOR = '#275B62';
const BACKGROUND_LIGHT = '#f6f7f8';
const BACKGROUND_DARK = '#121d20';

export default function BiometricsSetupScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const [isBiometricSupported, setIsBiometricSupported] = useState(false);
  const [biometricType, setBiometricType] = useState<LocalAuthentication.AuthenticationType[]>([]);

  const backgroundColor = isDark ? BACKGROUND_DARK : BACKGROUND_LIGHT;
  const textColor = isDark ? '#FFFFFF' : '#111617';
  const subTextColor = isDark ? '#D1D5DB' : '#6B7280';

  useEffect(() => {
    (async () => {
      const compatible = await LocalAuthentication.hasHardwareAsync();
      setIsBiometricSupported(compatible);
      if (compatible) {
        const types = await LocalAuthentication.supportedAuthenticationTypesAsync();
        setBiometricType(types);
      }
    })();
  }, []);

  const handleEnableBiometrics = async () => {
    try {
      const result = await LocalAuthentication.authenticateAsync({
        promptMessage: 'Authenticate to enable biometrics',
        fallbackLabel: 'Use Passcode',
      });

      if (result.success) {
        await storage.setBiometricsEnabled(true);
        Alert.alert('Success', 'Biometric login enabled!', [
          { text: 'OK', onPress: () => router.replace('/(tabs)/home') }
        ]);
      } else {
        // User cancelled or failed
      }
    } catch (error) {
      Alert.alert('Error', 'Could not enable biometrics');
    }
  };

  const handleSkip = async () => {
    await storage.setBiometricsEnabled(false);
    router.replace('/(tabs)/home');
  };

  const getBiometricIcon = () => {
    if (biometricType.includes(LocalAuthentication.AuthenticationType.FACIAL_RECOGNITION)) {
      return "face-retouching-natural";
    }
    return "fingerprint";
  };

  const getBiometricName = () => {
    if (biometricType.includes(LocalAuthentication.AuthenticationType.FACIAL_RECOGNITION)) {
      return "Face ID";
    }
    if (biometricType.includes(LocalAuthentication.AuthenticationType.FINGERPRINT)) {
      return "Fingerprint";
    }
    return "Biometrics";
  };

  if (!isBiometricSupported) {
    return (
      <SafeAreaView style={[styles.container, { backgroundColor }]} edges={['top', 'left', 'right', 'bottom']}>
        <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />
        <View style={styles.content}>
          <View style={styles.iconContainer}>
            <MaterialIcons name="check-circle" size={80} color={PRIMARY_COLOR} />
          </View>
          <Text style={[styles.title, { color: textColor }]}>Welcome to YoCover</Text>
          <Text style={[styles.subtitle, { color: subTextColor }]}>
            Your account has been created successfully.
          </Text>
          <View style={styles.spacer} />
          <TouchableOpacity 
            style={[styles.button, { backgroundColor: PRIMARY_COLOR }]} 
            onPress={() => router.replace('/(tabs)/home')}
          >
            <Text style={styles.buttonText}>Continue to Home</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor }]} edges={['top', 'left', 'right', 'bottom']}>
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />
      
      <View style={styles.content}>
        <View style={styles.iconContainer}>
          <MaterialIcons name={getBiometricIcon()} size={80} color={PRIMARY_COLOR} />
        </View>
        
        <Text style={[styles.title, { color: textColor }]}>
          Enable {getBiometricName()}
        </Text>
        
        <Text style={[styles.subtitle, { color: subTextColor }]}>
          Log in quickly and securely using your {getBiometricName().toLowerCase()}. You can always change this in settings later.
        </Text>

        <View style={styles.spacer} />

        <TouchableOpacity 
          style={[styles.button, { backgroundColor: PRIMARY_COLOR }]} 
          onPress={handleEnableBiometrics}
        >
          <Text style={styles.buttonText}>Enable {getBiometricName()}</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.skipButton]} 
          onPress={handleSkip}
        >
          <Text style={[styles.skipButtonText, { color: subTextColor }]}>Skip for now</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    padding: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(39, 91, 98, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 32,
  },
  title: {
    fontSize: 24,
    fontFamily: 'PlayfairDisplay_700Bold',
    marginBottom: 16,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    fontFamily: 'Manrope_400Regular',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 32,
  },
  spacer: {
    flex: 0.2,
  },
  button: {
    width: '100%',
    height: 56,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontFamily: 'Manrope_700Bold',
  },
  skipButton: {
    padding: 16,
  },
  skipButtonText: {
    fontSize: 16,
    fontFamily: 'Manrope_400Regular',
  },
});
