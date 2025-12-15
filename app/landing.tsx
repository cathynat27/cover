import React from 'react';
import { StyleSheet, View, TouchableOpacity, Dimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { ThemedText } from '@/src/components/themed-text';
import { ThemedView } from '@/src/components/themed-view';
import { Colors } from '@/src/constants/theme';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { Logo } from '@/src/components/ui/Logo';
import { InsuranceIllustration } from '@/src/components/ui/InsuranceIllustration';

const { width } = Dimensions.get('window');

export default function LandingScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  return (
    <ThemedView style={[styles.container, { paddingTop: insets.top, paddingBottom: insets.bottom }]}>
      <StatusBar style="dark" />
      
      <View style={styles.contentContainer}>
        <View style={styles.logoContainer}>
          <Logo width={80} height={80} />
          <ThemedText type="title" style={styles.appName}>YoCover</ThemedText>
          <ThemedText style={styles.tagline}>
            Secure. Reliable. Fast.
          </ThemedText>
        </View>

        <View style={styles.illustrationContainer}>
           <InsuranceIllustration width={width * 0.8} height={width * 0.7} />
        </View>

        <View style={styles.buttonContainer}>
          <ThemedText style={styles.welcomeText}>
            Welcome Back!
          </ThemedText>
          <ThemedText style={styles.subText}>
            Log in to your account or create a new one to get started.
          </ThemedText>

          <TouchableOpacity 
            style={[styles.button, styles.loginButton]} 
            onPress={() => router.push('/(auth)/login')}
          >
            <ThemedText style={styles.loginButtonText}>Log In</ThemedText>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.button, styles.registerButton]} 
            onPress={() => router.push('/(auth)/register')}
          >
            <ThemedText style={styles.registerButtonText}>Sign Up</ThemedText>
          </TouchableOpacity>
        </View>
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  contentContainer: {
    flex: 1,
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingVertical: 20,
  },
  logoContainer: {
    alignItems: 'center',
    marginTop: 40,
  },
  appName: {
    fontSize: 32,
    fontWeight: 'bold',
    color: Colors.light.tint,
    marginTop: 16,
  },
  tagline: {
    fontSize: 16,
    color: '#666',
    marginTop: 8,
  },
  illustrationContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 20,
  },
  buttonContainer: {
    width: '100%',
    marginBottom: 20,
  },
  welcomeText: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 8,
  },
  subText: {
    fontSize: 16,
    textAlign: 'center',
    color: '#666',
    marginBottom: 32,
    paddingHorizontal: 20,
  },
  button: {
    width: '100%',
    height: 56,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  loginButton: {
    backgroundColor: Colors.light.tint,
    shadowColor: Colors.light.tint,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  loginButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  registerButton: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: Colors.light.tint,
  },
  registerButtonText: {
    color: Colors.light.tint,
    fontSize: 18,
    fontWeight: '600',
  },
});
