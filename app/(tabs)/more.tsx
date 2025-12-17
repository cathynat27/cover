import { authApi } from '@/src/api/client';
import { useColorScheme } from '@/src/hooks/use-color-scheme';
import { storage } from '@/src/utils/storage';
import { MaterialIcons } from '@expo/vector-icons';
import * as LocalAuthentication from 'expo-local-authentication';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Linking,
  Modal,
  Platform,
  ScrollView,
  Share,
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
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [passwordForBiometrics, setPasswordForBiometrics] = useState('');
  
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
          // Check if we already have credentials saved
          const credentials = await storage.getBiometricCredentials();
          if (!credentials) {
            // Need to save credentials - prompt for password
            setShowPasswordModal(true);
          } else {
            await storage.setBiometricsEnabled(true);
            setIsBiometricsEnabled(true);
            Alert.alert('Success', 'Biometric login enabled');
          }
        }
      } catch {
        Alert.alert('Error', 'Could not enable biometrics');
        setIsBiometricsEnabled(false);
      }
    } else {
      // Disable biometrics
      await storage.setBiometricsEnabled(false);
      await storage.removeBiometricCredentials();
      setIsBiometricsEnabled(false);
    }
  };

  const handleSaveBiometricCredentials = async () => {
    if (!passwordForBiometrics || !email) {
      Alert.alert('Error', 'Please enter your password');
      return;
    }

    try {
      // Verify password by attempting to login
      const response = await authApi.login({
        identifier: email,
        password: passwordForBiometrics,
      });

      if (response.jwt) {
        // Password is correct, save credentials
        await storage.saveBiometricCredentials(email, passwordForBiometrics);
        await storage.setBiometricsEnabled(true);
        setIsBiometricsEnabled(true);
        setShowPasswordModal(false);
        setPasswordForBiometrics('');
        Alert.alert('Success', 'Biometric login enabled successfully!');
      }
    } catch {
      Alert.alert('Error', 'Incorrect password. Please try again.');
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

  const handleShare = async () => {
    try {
      await Share.share({
        message: 'Check out YoCover, the best health insurance companion app! Download it now.',
      });
    } catch (error) {
      // Ignore
    }
  };

  const handleRate = async () => {
    // Open store URL -dummy
    const storeUrl = Platform.OS === 'ios' 
      ? 'itms-apps://itunes.apple.com/app/id123456789?action=write-review' 
      : 'market://details?id=com.yocover.mobile';
    
    try {
      const supported = await Linking.canOpenURL(storeUrl);
      if (supported) {
        await Linking.openURL(storeUrl);
      } else {
        // Fallback to web URLs if store schemes fail
        const webUrl = Platform.OS === 'ios'
          ? 'https://apps.apple.com/app/id123456789'
          : 'https://play.google.com/store/apps/details?id=com.yocover.mobile';
        await Linking.openURL(webUrl);
      }
    } catch (error) {
      Alert.alert('Error', 'Could not open store');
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

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: subTextColor }]}>SUPPORT</Text>
          
          <TouchableOpacity 
            style={[styles.menuRow, { backgroundColor: inputBg, borderColor }]}
            onPress={() => router.push('/support')}
          >
            <View style={styles.menuRowContent}>
              <View style={[styles.menuIconContainer, { backgroundColor: isDark ? '#374151' : '#F3F4F6' }]}>
                <MaterialIcons name="help-outline" size={20} color={textColor} />
              </View>
              <Text style={[styles.menuLabel, { color: textColor }]}>Help & Support</Text>
            </View>
            <MaterialIcons name="chevron-right" size={24} color={subTextColor} />
          </TouchableOpacity>

          <View style={{ height: 12 }} />

          <TouchableOpacity 
            style={[styles.menuRow, { backgroundColor: inputBg, borderColor }]}
            onPress={() => router.push('/about')}
          >
            <View style={styles.menuRowContent}>
              <View style={[styles.menuIconContainer, { backgroundColor: isDark ? '#374151' : '#F3F4F6' }]}>
                <MaterialIcons name="info-outline" size={20} color={textColor} />
              </View>
              <Text style={[styles.menuLabel, { color: textColor }]}>About Us</Text>
            </View>
            <MaterialIcons name="chevron-right" size={24} color={subTextColor} />
          </TouchableOpacity>

          <View style={{ height: 12 }} />

          <TouchableOpacity 
            style={[styles.menuRow, { backgroundColor: inputBg, borderColor }]}
            onPress={() => router.push('/privacy')}
          >
            <View style={styles.menuRowContent}>
              <View style={[styles.menuIconContainer, { backgroundColor: isDark ? '#374151' : '#F3F4F6' }]}>
                <MaterialIcons name="privacy-tip" size={20} color={textColor} />
              </View>
              <Text style={[styles.menuLabel, { color: textColor }]}>Privacy Policy</Text>
            </View>
            <MaterialIcons name="chevron-right" size={24} color={subTextColor} />
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: subTextColor }]}>COMMUNITY</Text>
          
          <TouchableOpacity 
            style={[styles.menuRow, { backgroundColor: inputBg, borderColor }]}
            onPress={handleShare}
          >
            <View style={styles.menuRowContent}>
              <View style={[styles.menuIconContainer, { backgroundColor: isDark ? '#374151' : '#E0F2F1' }]}>
                <MaterialIcons name="share" size={20} color={isDark ? textColor : '#275B62'} />
              </View>
              <Text style={[styles.menuLabel, { color: textColor }]}>Share with a Friend</Text>
            </View>
            <MaterialIcons name="chevron-right" size={24} color={subTextColor} />
          </TouchableOpacity>

          <View style={{ height: 12 }} />

          <TouchableOpacity 
            style={[styles.menuRow, { backgroundColor: inputBg, borderColor }]}
            onPress={handleRate}
          >
            <View style={styles.menuRowContent}>
              <View style={[styles.menuIconContainer, { backgroundColor: isDark ? '#374151' : '#E0F2F1' }]}>
                <MaterialIcons name="star-rate" size={20} color={isDark ? textColor : '#275B62'} />
              </View>
              <Text style={[styles.menuLabel, { color: textColor }]}>Rate Us on the App Store</Text>
            </View>
            <MaterialIcons name="chevron-right" size={24} color={subTextColor} />
          </TouchableOpacity>
        </View>

        <TouchableOpacity 
          style={[styles.logoutButton, { borderColor: '#EF4444' }]} 
          onPress={handleLogout}
        >
          <MaterialIcons name="logout" size={20} color="#EF4444" />
          <Text style={[styles.logoutText, { color: '#EF4444' }]}>Log Out</Text>
        </TouchableOpacity>
        
        <View style={{ height: 40 }} />
      </ScrollView>

      {/* Password Modal for Biometric Setup */}
      <Modal
        visible={showPasswordModal}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setShowPasswordModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContent, { backgroundColor }]}>
            <Text style={[styles.modalTitle, { color: textColor }]}>Enter Your Password</Text>
            <Text style={[styles.modalSubtitle, { color: subTextColor }]}>
              To enable biometric login, please confirm your password
            </Text>
            
            <View style={styles.modalInputGroup}>
              <TextInput
                style={[styles.input, { backgroundColor: inputBg, color: textColor, borderColor }]}
                value={passwordForBiometrics}
                onChangeText={setPasswordForBiometrics}
                placeholder="Enter your password"
                placeholderTextColor={subTextColor}
                secureTextEntry
                autoFocus
              />
            </View>

            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={[styles.modalButton, { borderColor, borderWidth: 1 }]}
                onPress={() => {
                  setShowPasswordModal(false);
                  setPasswordForBiometrics('');
                  setIsBiometricsEnabled(false);
                }}
              >
                <Text style={[styles.modalButtonText, { color: textColor }]}>Cancel</Text>
              </TouchableOpacity>
              
              <TouchableOpacity
                style={[styles.modalButton, { backgroundColor: PRIMARY_COLOR }]}
                onPress={handleSaveBiometricCredentials}
              >
                <Text style={[styles.modalButtonText, { color: '#FFFFFF' }]}>Confirm</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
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
  menuRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderWidth: 1,
    borderRadius: 12,
  },
  menuRowContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  menuIconContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuLabel: {
    fontSize: 16,
    fontFamily: 'Manrope_700Bold',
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
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalContent: {
    width: '100%',
    borderRadius: 16,
    padding: 24,
  },
  modalTitle: {
    fontSize: 20,
    fontFamily: 'PlayfairDisplay_700Bold',
    marginBottom: 8,
  },
  modalSubtitle: {
    fontSize: 14,
    fontFamily: 'Manrope_400Regular',
    marginBottom: 24,
  },
  modalInputGroup: {
    marginBottom: 24,
  },
  modalButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  modalButton: {
    flex: 1,
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalButtonText: {
    fontSize: 16,
    fontFamily: 'Manrope_700Bold',
  },
});
