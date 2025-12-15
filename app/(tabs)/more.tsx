import { authApi } from '@/src/api/client';
import { useColorScheme } from '@/src/hooks/use-color-scheme';
import { storage } from '@/src/utils/storage';
import { Ionicons, MaterialIcons } from '@expo/vector-icons';
import * as LocalAuthentication from 'expo-local-authentication';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const PRIMARY_COLOR = '#275B62';
const BACKGROUND_LIGHT = '#f6f7f8';
const BACKGROUND_DARK = '#121d20';

export default function MoreScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  
  const [user, setUser] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isBiometricsEnabled, setIsBiometricsEnabled] = useState(false);
  const [isBiometricsSupported, setIsBiometricsSupported] = useState(false);
  
  // Form state
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [isEditing, setIsEditing] = useState(false);

  const backgroundColor = isDark ? BACKGROUND_DARK : BACKGROUND_LIGHT;
  const textColor = isDark ? '#FFFFFF' : '#111617';
  const subTextColor = isDark ? '#D1D5DB' : '#6B7280';
  const inputBg = isDark ? '#1F2937' : '#FFFFFF';
  const borderColor = isDark ? '#374151' : '#E5E7EB';

  useEffect(() => {
    loadUserData();
    checkBiometrics();
  }, []);

  const loadUserData = async () => {
    setIsLoading(true);
    try {
      // Try to get from storage first
      const storedUser = await storage.getUser();
      if (storedUser) {
        setUser(storedUser);
        setFirstName(storedUser.firstName || '');
        setLastName(storedUser.lastName || '');
        setEmail(storedUser.email || '');
        setPhoneNumber(storedUser.phoneNumber || '');
      }

      // Then fetch fresh data from API
      const freshUser = await authApi.getMe();
      if (freshUser) {
        setUser(freshUser);
        await storage.saveUser(freshUser);
        setFirstName(freshUser.firstName || '');
        setLastName(freshUser.lastName || '');
        setEmail(freshUser.email || '');
        setPhoneNumber(freshUser.phoneNumber || '');
      }
    } catch (error) {
      console.log('Error loading user data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const checkBiometrics = async () => {
    const compatible = await LocalAuthentication.hasHardwareAsync();
    setIsBiometricsSupported(compatible);
    if (compatible) {
      const enabled = await storage.isBiometricsEnabled();
      setIsBiometricsEnabled(enabled);
    }
  };

  const toggleBiometrics = async (value: boolean) => {
    if (value) {
      // Enable biometrics
      try {
        const result = await LocalAuthentication.authenticateAsync({
          promptMessage: 'Authenticate to enable biometrics',
        });
        if (result.success) {
          await storage.setBiometricsEnabled(true);
          setIsBiometricsEnabled(true);
          Alert.alert('Success', 'Biometric login enabled');
        }
      } catch (error) {
        Alert.alert('Error', 'Could not enable biometrics');
        setIsBiometricsEnabled(false);
      }
    } else {
      // Disable biometrics
      await storage.setBiometricsEnabled(false);
      setIsBiometricsEnabled(false);
    }
  };

  const handleSaveProfile = async () => {
    if (!user?.id) return;
    
    setIsSaving(true);
    try {
      const updatedData = {
        firstName,
        lastName,
        phoneNumber,
      };
      
      const updatedUser = await authApi.updateUser(user.id, updatedData);
      setUser(updatedUser);
      await storage.saveUser(updatedUser);
      setIsEditing(false);
      Alert.alert('Success', 'Profile updated successfully');
    } catch (error: any) {
      Alert.alert('Error', error.message || 'Failed to update profile');
    } finally {
      setIsSaving(false);
    }
  };

  const handleLogout = async () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Logout', 
          style: 'destructive',
          onPress: async () => {
            await storage.clearAll();
            router.replace('/(auth)/login');
          }
        }
      ]
    );
  };

  if (isLoading && !user) {
    return (
      <View style={[styles.container, { backgroundColor, justifyContent: 'center', alignItems: 'center' }]}>
        <ActivityIndicator size="large" color={PRIMARY_COLOR} />
      </View>
    );
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor }]} edges={['top']}>
      <View style={styles.header}>
        <Text style={[styles.headerTitle, { color: textColor }]}>Profile & Settings</Text>
        <TouchableOpacity onPress={() => isEditing ? handleSaveProfile() : setIsEditing(true)}>
          {isSaving ? (
            <ActivityIndicator size="small" color={PRIMARY_COLOR} />
          ) : (
            <Text style={[styles.editButton, { color: PRIMARY_COLOR }]}>
              {isEditing ? 'Save' : 'Edit'}
            </Text>
          )}
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.profileHeader}>
          <View style={styles.avatarContainer}>
            <Text style={styles.avatarText}>
              {firstName?.[0]?.toUpperCase() || user?.username?.[0]?.toUpperCase() || '?'}
            </Text>
          </View>
          <Text style={[styles.userName, { color: textColor }]}>
            {firstName} {lastName}
          </Text>
          <Text style={[styles.userEmail, { color: subTextColor }]}>{email}</Text>
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: subTextColor }]}>PERSONAL INFORMATION</Text>
          
          <View style={styles.inputGroup}>
            <Text style={[styles.label, { color: textColor }]}>First Name</Text>
            <TextInput
              style={[styles.input, { backgroundColor: inputBg, color: textColor, borderColor }]}
              value={firstName}
              onChangeText={setFirstName}
              editable={isEditing}
              placeholder="First Name"
              placeholderTextColor={subTextColor}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={[styles.label, { color: textColor }]}>Last Name</Text>
            <TextInput
              style={[styles.input, { backgroundColor: inputBg, color: textColor, borderColor }]}
              value={lastName}
              onChangeText={setLastName}
              editable={isEditing}
              placeholder="Last Name"
              placeholderTextColor={subTextColor}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={[styles.label, { color: textColor }]}>Phone Number</Text>
            <TextInput
              style={[styles.input, { backgroundColor: inputBg, color: textColor, borderColor }]}
              value={phoneNumber}
              onChangeText={setPhoneNumber}
              editable={isEditing}
              placeholder="Phone Number"
              placeholderTextColor={subTextColor}
              keyboardType="phone-pad"
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={[styles.label, { color: textColor }]}>Email</Text>
            <TextInput
              style={[styles.input, { backgroundColor: inputBg, color: subTextColor, borderColor, opacity: 0.7 }]}
              value={email}
              editable={false}
            />
          </View>
        </View>

        {isBiometricsSupported && (
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: subTextColor }]}>SECURITY</Text>
            <View style={[styles.settingRow, { backgroundColor: inputBg, borderColor }]}>
              <View style={styles.settingInfo}>
                <Text style={[styles.settingLabel, { color: textColor }]}>Biometric Login</Text>
                <Text style={[styles.settingDescription, { color: subTextColor }]}>
                  Use Face ID or Fingerprint to log in
                </Text>
              </View>
              <Switch
                value={isBiometricsEnabled}
                onValueChange={toggleBiometrics}
                trackColor={{ false: '#767577', true: PRIMARY_COLOR }}
                thumbColor={isBiometricsEnabled ? '#ffffff' : '#f4f3f4'}
              />
            </View>
          </View>
        )}

        <TouchableOpacity 
          style={[styles.logoutButton, { borderColor: '#EF4444' }]} 
          onPress={handleLogout}
        >
          <MaterialIcons name="logout" size={20} color="#EF4444" />
          <Text style={[styles.logoutText, { color: '#EF4444' }]}>Log Out</Text>
        </TouchableOpacity>
        
        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  headerTitle: {
    fontSize: 24,
    fontFamily: 'PlayfairDisplay_700Bold',
  },
  editButton: {
    fontSize: 16,
    fontFamily: 'Manrope_700Bold',
  },
  content: {
    padding: 20,
  },
  profileHeader: {
    alignItems: 'center',
    marginBottom: 32,
  },
  avatarContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: PRIMARY_COLOR,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  avatarText: {
    fontSize: 32,
    color: '#FFFFFF',
    fontFamily: 'PlayfairDisplay_700Bold',
  },
  userName: {
    fontSize: 20,
    fontFamily: 'Manrope_700Bold',
    marginBottom: 4,
  },
  userEmail: {
    fontSize: 14,
    fontFamily: 'Manrope_400Regular',
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 12,
    fontFamily: 'Manrope_700Bold',
    marginBottom: 16,
    letterSpacing: 1,
  },
  inputGroup: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontFamily: 'Manrope_700Bold',
    marginBottom: 8,
  },
  input: {
    height: 48,
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 16,
    fontSize: 16,
    fontFamily: 'Manrope_400Regular',
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderWidth: 1,
    borderRadius: 12,
  },
  settingInfo: {
    flex: 1,
    marginRight: 16,
  },
  settingLabel: {
    fontSize: 16,
    fontFamily: 'Manrope_700Bold',
    marginBottom: 4,
  },
  settingDescription: {
    fontSize: 12,
    fontFamily: 'Manrope_400Regular',
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    borderWidth: 1,
    borderRadius: 12,
    marginTop: 8,
    gap: 8,
  },
  logoutText: {
    fontSize: 16,
    fontFamily: 'Manrope_700Bold',
  },
});
