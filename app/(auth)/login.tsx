import { authApi } from '@/src/api/client';
import { useColorScheme } from '@/src/hooks/use-color-scheme';
import { storage } from '@/src/utils/storage';
import { MaterialIcons } from '@expo/vector-icons';
import * as LocalAuthentication from 'expo-local-authentication';
import { useFocusEffect, useRouter } from 'expo-router';
import React, { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, Alert, Image, KeyboardAvoidingView, Platform, ScrollView, StatusBar, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const PRIMARY_COLOR = '#275B62';
const BACKGROUND_LIGHT = '#f6f7f8';
const BACKGROUND_DARK = '#121d20';

export default function LoginScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isBiometricAvailable, setIsBiometricAvailable] = useState(false);

  const backgroundColor = isDark ? BACKGROUND_DARK : BACKGROUND_LIGHT;
  const textColor = isDark ? '#FFFFFF' : '#111617';
  const subTextColor = isDark ? '#D1D5DB' : '#6B7280';
  const inputBg = isDark ? '#1F2937' : '#FFFFFF';
  const borderColor = isDark ? '#374151' : '#E5E7EB';

  useEffect(() => {
    checkBiometrics();
  }, []);

  useFocusEffect(
    useCallback(() => {
      checkBiometrics();
    }, [])
  );

  const checkBiometrics = async () => {
    const hasHardware = await LocalAuthentication.hasHardwareAsync();
    const isEnrolled = await LocalAuthentication.isEnrolledAsync();
    const isEnabled = await storage.isBiometricsEnabled();

    console.log('Biometrics check:', { hasHardware, isEnrolled, isEnabled });

    // Show button if biometrics are enabled, even without a token
    // The user will need to login with password first if no token exists
    if (hasHardware && isEnrolled && isEnabled) {
      setIsBiometricAvailable(true);
    } else {
      setIsBiometricAvailable(false);
    }
  };

  const handleBiometricLogin = async () => {
    try {
      const result = await LocalAuthentication.authenticateAsync({
        promptMessage: 'Login with Biometrics',
        fallbackLabel: 'Use Password',
      });

      if (result.success) {
        // Try to get saved credentials
        const credentials = await storage.getBiometricCredentials();
        
        if (!credentials) {
          Alert.alert('Login Required', 'Please login with your email and password first to use biometric authentication.');
          return;
        }

        // Re-authenticate with saved credentials
        setIsLoading(true);
        try {
          const response = await authApi.login({
            identifier: credentials.email,
            password: credentials.password,
          });

          if (response.jwt) {
            await storage.saveToken(response.jwt);
            if (response.user) {
              await storage.saveUser(response.user);
            }
            router.replace('/(tabs)/home');
          } else {
            Alert.alert('Error', 'Login failed. Please try again.');
          }
        } catch (error: any) {
          Alert.alert('Login Failed', 'Your stored credentials may be invalid. Please login with email and password.');
        } finally {
          setIsLoading(false);
        }
      }
    } catch (error) {
      Alert.alert('Error', 'Biometric authentication failed');
    }
  };

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please enter both email and password');
      return;
    }

    setIsLoading(true);
    try {
      const response = await authApi.login({
        identifier: email,
        password,
      });

      if (response.jwt) {
        await storage.saveToken(response.jwt);
        if (response.user) {
          await storage.saveUser(response.user);
        }
        // Save credentials for biometric login if biometrics are enabled
        const isBiometricsEnabled = await storage.isBiometricsEnabled();
        if (isBiometricsEnabled) {
          await storage.saveBiometricCredentials(email, password);
        }
        router.replace('/(tabs)/home');
      } else {
        Alert.alert('Error', 'Login failed. Please try again.');
      }
    } catch (error: any) {
      let errorMessage = error.message || 'An error occurred during login';
      
      // Make error message more user-friendly
      if (errorMessage.toLowerCase().includes('invalid identifier or password')) {
        errorMessage = 'Incorrect email or password. Please try again.';
      }
      
      Alert.alert('Login Failed', errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor }]} edges={['top', 'left', 'right', 'bottom']}>
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          <View style={{ flex: 1 }} />
          <View style={styles.header}>
            <View style={styles.logoContainer}>
              <Image 
                source={require('@/assets/images/logo-full.png')} 
                style={{ width: 250, height: 80 }} 
                resizeMode="contain"
              />
            </View>
            <Text style={[styles.title, { color: textColor }]}>Welcome Back</Text>
            <Text style={[styles.subtitle, { color: subTextColor }]}>
              Sign in to manage your insurance and claims
            </Text>
          </View>

          <View style={styles.form}>
            <View style={styles.inputGroup}>
              <Text style={[styles.label, { color: textColor }]}>Email</Text>
              <View style={[styles.inputContainer, { backgroundColor: inputBg, borderColor }]}>
                <MaterialIcons name="email" size={20} color={subTextColor} style={styles.inputIcon} />
                <TextInput
                  style={[styles.input, { color: textColor }]}
                  placeholder="Enter your email"
                  placeholderTextColor={subTextColor}
                  value={email}
                  onChangeText={setEmail}
                  keyboardType="email-address"
                  autoCapitalize="none"
                />
              </View>
            </View>

            <View style={styles.inputGroup}>
              <Text style={[styles.label, { color: textColor }]}>Password</Text>
              <View style={[styles.inputContainer, { backgroundColor: inputBg, borderColor }]}>
                <MaterialIcons name="lock" size={20} color={subTextColor} style={styles.inputIcon} />
                <TextInput
                  style={[styles.input, { color: textColor }]}
                  placeholder="Enter your password"
                  placeholderTextColor={subTextColor}
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry={!showPassword}
                />
                <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                  <MaterialIcons name={showPassword ? "visibility" : "visibility-off"} size={20} color={subTextColor} />
                </TouchableOpacity>
              </View>
            </View>

            <TouchableOpacity style={styles.forgotPassword}>
              <Text style={[styles.forgotPasswordText, { color: PRIMARY_COLOR }]}>Forgot Password?</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={[styles.button, { backgroundColor: PRIMARY_COLOR, opacity: isLoading ? 0.7 : 1 }]} 
              onPress={handleLogin}
              disabled={isLoading}
            >
              {isLoading ? (
                <ActivityIndicator color="#FFFFFF" />
              ) : (
                <Text style={styles.buttonText}>Log In</Text>
              )}
            </TouchableOpacity>

            {isBiometricAvailable && (
              <TouchableOpacity 
                style={[styles.biometricButton, { borderColor: PRIMARY_COLOR }]} 
                onPress={handleBiometricLogin}
              >
                <MaterialIcons name="fingerprint" size={24} color={PRIMARY_COLOR} />
                <Text style={[styles.biometricButtonText, { color: PRIMARY_COLOR }]}>Login with Biometrics</Text>
              </TouchableOpacity>
            )}
          </View>

          <View style={styles.footer}>
            <Text style={[styles.footerText, { color: subTextColor }]}>Don't have an account? </Text>
            <TouchableOpacity onPress={() => router.push('/(auth)/register')}>
              <Text style={[styles.linkText, { color: PRIMARY_COLOR }]}>Sign Up</Text>
            </TouchableOpacity>
          </View>
          <View style={{ flex: 1 }} />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    padding: 24,
    paddingTop: 40,
    paddingBottom: 24,
  },
  header: {
    marginBottom: 32,
    alignItems: 'center',
  },
  logoContainer: {
    marginBottom: 24,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  title: {
    fontSize: 32,
    fontFamily: 'PlayfairDisplay_700Bold',
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    fontFamily: 'Manrope_400Regular',
    lineHeight: 24,
    textAlign: 'center',
  },
  form: {
    gap: 20,
  },
  inputGroup: {
    gap: 8,
  },
  label: {
    fontSize: 14,
    fontFamily: 'Manrope_700Bold',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 12,
    height: 48,
  },
  inputIcon: {
    marginRight: 8,
  },
  input: {
    flex: 1,
    fontFamily: 'Manrope_400Regular',
    fontSize: 16,
  },
  forgotPassword: {
    alignSelf: 'flex-end',
  },
  forgotPasswordText: {
    fontSize: 14,
    fontFamily: 'Manrope_700Bold',
  },
  button: {
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  biometricButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    marginTop: 16,
    gap: 8,
  },
  biometricButtonText: {
    fontSize: 16,
    fontWeight: '600',
  },
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 8,
  },
  divider: {
    flex: 1,
    height: 1,
  },
  dividerText: {
    marginHorizontal: 16,
    fontSize: 14,
    fontFamily: 'Manrope_400Regular',
  },
  authOptionsContainer: {
    flexDirection: 'row',
    gap: 16,
    marginTop: 16,
  },
  socialButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 48,
    borderRadius: 12,
    borderWidth: 1,
    gap: 8,
  },
  socialButtonText: {
    fontSize: 14,
    fontFamily: 'Manrope_700Bold',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 32,
  },
  footerText: {
    fontSize: 14,
    fontFamily: 'Manrope_400Regular',
  },
  linkText: {
    fontSize: 14,
    fontFamily: 'Manrope_700Bold',
  },
});
