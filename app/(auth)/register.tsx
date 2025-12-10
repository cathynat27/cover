import { authApi } from '@/src/api/client';
import { storage } from '@/src/utils/storage';
import { useColorScheme } from '@/src/hooks/use-color-scheme';
import { AntDesign, Ionicons, MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    FlatList,
    KeyboardAvoidingView,
    Modal,
    Platform,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const PRIMARY_COLOR = '#275B62';
const BACKGROUND_LIGHT = '#f6f7f8';
const BACKGROUND_DARK = '#121d20';

const COUNTRY_CODES = [
  { code: '+256', country: 'Uganda', flag: '🇺🇬' },
  { code: '+254', country: 'Kenya', flag: '🇰🇪' },
  { code: '+255', country: 'Tanzania', flag: '🇹🇿' },
  { code: '+250', country: 'Rwanda', flag: '🇷🇼' },
  { code: '+1', country: 'USA', flag: '🇺🇸' },
  { code: '+44', country: 'UK', flag: '🇬🇧' },
];

export default function RegisterScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(false);
  
  const [countryCode, setCountryCode] = useState(COUNTRY_CODES[0]);
  const [showCountryPicker, setShowCountryPicker] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isVerifyingEmail, setIsVerifyingEmail] = useState(false);
  const [emailVerified, setEmailVerified] = useState(false);

  const backgroundColor = isDark ? BACKGROUND_DARK : BACKGROUND_LIGHT;
  const textColor = isDark ? '#FFFFFF' : '#111617';
  const subTextColor = isDark ? '#D1D5DB' : '#6B7280';
  const inputBg = isDark ? '#1F2937' : '#FFFFFF';
  const borderColor = isDark ? '#374151' : '#E5E7EB';

  const handleVerifyEmail = async () => {
    if (!email) {
      Alert.alert('Error', 'Please enter an email address');
      return;
    }
    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      Alert.alert('Error', 'Please enter a valid email address');
      return;
    }

    setIsVerifyingEmail(true);
    // Simulate API call
    setTimeout(() => {
      setIsVerifyingEmail(false);
      setEmailVerified(true);
      Alert.alert('Success', 'Email verified successfully!');
    }, 1500);
  };

  const handleRegister = async () => {
    if (!firstName || !lastName || !email || !phone || !password) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    // if (!emailVerified) {
    //   Alert.alert('Error', 'Please verify your email address first');
    //   return;
    // }

    if (password !== confirmPassword) {
      Alert.alert('Error', 'Passwords do not match');
      return;
    }

    if (!agreeTerms) {
      Alert.alert('Error', 'You must agree to the Terms & Conditions');
      return;
    }

    setIsLoading(true);
    try {
      const userData = {
        username: email, // Using email as username
        email,
        password,
        firstName,
        lastName,
        phoneNumber: `${countryCode.code}${phone}`,
      };

      const response = await authApi.register(userData);
      
      if (response.jwt) {
        await storage.saveToken(response.jwt);
        if (response.user) {
          await storage.saveUser(response.user);
        }
      }

      Alert.alert('Success', 'Account created successfully!', [
        { text: 'OK', onPress: () => router.replace('/(auth)/biometrics-setup') }
      ]);
    } catch (error: any) {
      Alert.alert('Registration Failed', error.message || 'Something went wrong');
    } finally {
      setIsLoading(false);
    }
  };

  const checkPasswordStrength = (pass: string) => {
    const hasCapital = /[A-Z]/.test(pass);
    const hasNumber = /[0-9]/.test(pass);
    const hasSpecial = /[!@#$%^&*(),.?":{}|<>]/.test(pass);
    const length = pass.length >= 8;
    
    let strength = 0;
    if (hasCapital) strength++;
    if (hasNumber) strength++;
    if (hasSpecial) strength++;
    if (length) strength++;
    
    return {
      score: strength, // 0-4
      hasCapital,
      hasNumber,
      hasSpecial,
      length
    };
  };

  const passwordStrength = checkPasswordStrength(password);

  const renderCountryItem = ({ item }: { item: typeof COUNTRY_CODES[0] }) => (
    <TouchableOpacity
      style={[styles.countryItem, { borderBottomColor: borderColor }]}
      onPress={() => {
        setCountryCode(item);
        setShowCountryPicker(false);
      }}
    >
      <Text style={styles.countryFlag}>{item.flag}</Text>
      <Text style={[styles.countryName, { color: textColor }]}>{item.country}</Text>
      <Text style={[styles.countryCode, { color: subTextColor }]}>{item.code}</Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor }]} edges={['top', 'left', 'right', 'bottom']}>
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          <View style={styles.header}>
            <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
              <Ionicons name="arrow-back" size={24} color={textColor} />
            </TouchableOpacity>
            <Text style={[styles.title, { color: textColor }]}>Create Account</Text>
            <Text style={[styles.subtitle, { color: subTextColor }]}>
              Join YoCover today and secure your future
            </Text>
          </View>

          <View style={styles.form}>
            <View style={styles.row}>
              <View style={[styles.inputGroup, { flex: 1 }]}>
                <Text style={[styles.label, { color: textColor }]}>First Name</Text>
                <View style={[styles.inputContainer, { backgroundColor: inputBg, borderColor }]}>
                  <TextInput
                    style={[styles.input, { color: textColor }]}
                    placeholder="John"
                    placeholderTextColor={subTextColor}
                    value={firstName}
                    onChangeText={setFirstName}
                  />
                </View>
              </View>
              <View style={[styles.inputGroup, { flex: 1 }]}>
                <Text style={[styles.label, { color: textColor }]}>Last Name</Text>
                <View style={[styles.inputContainer, { backgroundColor: inputBg, borderColor }]}>
                  <TextInput
                    style={[styles.input, { color: textColor }]}
                    placeholder="Doe"
                    placeholderTextColor={subTextColor}
                    value={lastName}
                    onChangeText={setLastName}
                  />
                </View>
              </View>
            </View>

            <View style={styles.inputGroup}>
              <Text style={[styles.label, { color: textColor }]}>Phone Number</Text>
              <View style={styles.phoneContainer}>
                <TouchableOpacity 
                  style={[styles.countrySelector, { backgroundColor: inputBg, borderColor }]}
                  onPress={() => setShowCountryPicker(true)}
                >
                  <Text style={styles.countryFlag}>{countryCode.flag}</Text>
                  <Text style={[styles.selectedCode, { color: textColor }]}>{countryCode.code}</Text>
                  <MaterialIcons name="arrow-drop-down" size={20} color={subTextColor} />
                </TouchableOpacity>
                <View style={[styles.inputContainer, { flex: 1, backgroundColor: inputBg, borderColor }]}>
                  <TextInput
                    style={[styles.input, { color: textColor }]}
                    placeholder="700 000 000"
                    placeholderTextColor={subTextColor}
                    value={phone}
                    onChangeText={setPhone}
                    keyboardType="phone-pad"
                  />
                </View>
              </View>
            </View>

            <View style={styles.inputGroup}>
              <Text style={[styles.label, { color: textColor }]}>Email</Text>
              <View style={styles.emailContainer}>
                <View style={[styles.inputContainer, { flex: 1, backgroundColor: inputBg, borderColor }]}>
                  <MaterialIcons name="email" size={20} color={subTextColor} style={styles.inputIcon} />
                  <TextInput
                    style={[styles.input, { color: textColor }]}
                    placeholder="john@example.com"
                    placeholderTextColor={subTextColor}
                    value={email}
                    onChangeText={(text) => {
                      setEmail(text);
                      setEmailVerified(false); // Reset verification on change
                    }}
                    keyboardType="email-address"
                    autoCapitalize="none"
                  />
                  {emailVerified && (
                    <MaterialIcons name="check-circle" size={20} color="#10B981" />
                  )}
                </View>
                <TouchableOpacity 
                  style={[styles.verifyButton, { backgroundColor: emailVerified ? '#10B981' : PRIMARY_COLOR, opacity: (isVerifyingEmail || emailVerified) ? 0.7 : 1 }]}
                  onPress={handleVerifyEmail}
                  disabled={isVerifyingEmail || emailVerified}
                >
                  {isVerifyingEmail ? (
                    <ActivityIndicator size="small" color="#FFFFFF" />
                  ) : (
                    <Text style={styles.verifyButtonText}>{emailVerified ? 'Verified' : 'Verify'}</Text>
                  )}
                </TouchableOpacity>
              </View>
            </View>

            <View style={styles.inputGroup}>
              <Text style={[styles.label, { color: textColor }]}>Password</Text>
              <View style={[styles.inputContainer, { backgroundColor: inputBg, borderColor }]}>
                <MaterialIcons name="lock" size={20} color={subTextColor} style={styles.inputIcon} />
                <TextInput
                  style={[styles.input, { color: textColor }]}
                  placeholder="••••••••"
                  placeholderTextColor={subTextColor}
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry={!showPassword}
                />
                <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                  <MaterialIcons name={showPassword ? "visibility" : "visibility-off"} size={20} color={subTextColor} />
                </TouchableOpacity>
              </View>
              
              {/* Password Strength Indicator */}
              {password.length > 0 && (
                <View style={styles.strengthContainer}>
                  <View style={styles.strengthBarContainer}>
                    <View style={[styles.strengthBar, { 
                      width: `${(passwordStrength.score / 4) * 100}%`,
                      backgroundColor: 
                        passwordStrength.score <= 1 ? '#EF4444' : 
                        passwordStrength.score === 2 ? '#F59E0B' : 
                        passwordStrength.score === 3 ? '#10B981' : '#059669'
                    }]} />
                  </View>
                  <Text style={[styles.strengthText, { color: subTextColor }]}>
                    {passwordStrength.score <= 1 ? 'Weak' : 
                     passwordStrength.score === 2 ? 'Fair' : 
                     passwordStrength.score === 3 ? 'Good' : 'Strong'}
                  </Text>
                  
                  <View style={styles.requirementsContainer}>
                    <View style={styles.requirementItem}>
                      <MaterialIcons name={passwordStrength.hasCapital ? "check-circle" : "radio-button-unchecked"} size={14} color={passwordStrength.hasCapital ? PRIMARY_COLOR : subTextColor} />
                      <Text style={[styles.requirementText, { color: subTextColor }]}>Capital Letter</Text>
                    </View>
                    <View style={styles.requirementItem}>
                      <MaterialIcons name={passwordStrength.hasNumber ? "check-circle" : "radio-button-unchecked"} size={14} color={passwordStrength.hasNumber ? PRIMARY_COLOR : subTextColor} />
                      <Text style={[styles.requirementText, { color: subTextColor }]}>Number</Text>
                    </View>
                    <View style={styles.requirementItem}>
                      <MaterialIcons name={passwordStrength.hasSpecial ? "check-circle" : "radio-button-unchecked"} size={14} color={passwordStrength.hasSpecial ? PRIMARY_COLOR : subTextColor} />
                      <Text style={[styles.requirementText, { color: subTextColor }]}>Special Character</Text>
                    </View>
                  </View>
                </View>
              )}
            </View>

            <View style={styles.inputGroup}>
              <Text style={[styles.label, { color: textColor }]}>Confirm Password</Text>
              <View style={[styles.inputContainer, { backgroundColor: inputBg, borderColor }]}>
                <MaterialIcons name="lock" size={20} color={subTextColor} style={styles.inputIcon} />
                <TextInput
                  style={[styles.input, { color: textColor }]}
                  placeholder="••••••••"
                  placeholderTextColor={subTextColor}
                  value={confirmPassword}
                  onChangeText={setConfirmPassword}
                  secureTextEntry={!showConfirmPassword}
                />
                <TouchableOpacity onPress={() => setShowConfirmPassword(!showConfirmPassword)}>
                  <MaterialIcons name={showConfirmPassword ? "visibility" : "visibility-off"} size={20} color={subTextColor} />
                </TouchableOpacity>
              </View>
            </View>

            <TouchableOpacity 
              style={styles.checkboxContainer} 
              onPress={() => setAgreeTerms(!agreeTerms)}
            >
              <View style={[styles.checkbox, { borderColor: agreeTerms ? PRIMARY_COLOR : subTextColor, backgroundColor: agreeTerms ? PRIMARY_COLOR : 'transparent' }]}>
                {agreeTerms && <MaterialIcons name="check" size={14} color="#FFFFFF" />}
              </View>
              <Text style={[styles.checkboxLabel, { color: subTextColor }]}>
                I agree to the <Text style={{ color: PRIMARY_COLOR, fontFamily: 'Manrope_700Bold' }}>Terms & Conditions</Text> and <Text style={{ color: PRIMARY_COLOR, fontFamily: 'Manrope_700Bold' }}>Privacy Policy</Text>
              </Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={[styles.button, { backgroundColor: PRIMARY_COLOR, opacity: isLoading ? 0.7 : 1 }]} 
              onPress={handleRegister}
              disabled={isLoading}
            >
              {isLoading ? (
                <ActivityIndicator color="#FFFFFF" />
              ) : (
                <Text style={styles.buttonText}>Sign Up</Text>
              )}
            </TouchableOpacity>

            <View style={styles.dividerContainer}>
              <View style={[styles.divider, { backgroundColor: borderColor }]} />
              <Text style={[styles.dividerText, { color: subTextColor }]}>Or sign up with</Text>
              <View style={[styles.divider, { backgroundColor: borderColor }]} />
            </View>

            <TouchableOpacity style={[styles.socialButton, { backgroundColor: isDark ? 'transparent' : '#FFFFFF', borderColor: PRIMARY_COLOR }]}>
              <AntDesign name="google" size={20} color={isDark ? PRIMARY_COLOR : "#DB4437"} />
              <Text style={[styles.socialButtonText, { color: isDark ? PRIMARY_COLOR : '#1F2937' }]}>Sign up with Google</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.footer}>
            <Text style={[styles.footerText, { color: subTextColor }]}>Already have an account? </Text>
            <TouchableOpacity onPress={() => router.push('/(auth)/login')}>
              <Text style={[styles.linkText, { color: PRIMARY_COLOR }]}>Log In</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      <Modal
        visible={showCountryPicker}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setShowCountryPicker(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContent, { backgroundColor: isDark ? '#1F2937' : '#FFFFFF' }]}>
            <View style={styles.modalHeader}>
              <Text style={[styles.modalTitle, { color: textColor }]}>Select Country</Text>
              <TouchableOpacity onPress={() => setShowCountryPicker(false)}>
                <MaterialIcons name="close" size={24} color={textColor} />
              </TouchableOpacity>
            </View>
            <FlatList
              data={COUNTRY_CODES}
              renderItem={renderCountryItem}
              keyExtractor={(item) => item.code}
            />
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
  scrollContent: {
    flexGrow: 1,
    padding: 24,
    paddingBottom: 24,
  },
  header: {
    marginBottom: 32,
  },
  backButton: {
    marginBottom: 16,
  },
  title: {
    fontSize: 32,
    fontFamily: 'PlayfairDisplay_700Bold',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    fontFamily: 'Manrope_400Regular',
    lineHeight: 24,
  },
  form: {
    gap: 20,
  },
  row: {
    flexDirection: 'row',
    gap: 16,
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
  phoneContainer: {
    flexDirection: 'row',
    gap: 12,
  },
  emailContainer: {
    flexDirection: 'row',
    gap: 12,
  },
  verifyButton: {
    height: 48,
    paddingHorizontal: 16,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  verifyButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontFamily: 'Manrope_700Bold',
  },
  countrySelector: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 8,
    height: 48,
    gap: 4,
  },
  selectedCode: {
    fontSize: 16,
    fontFamily: 'Manrope_400Regular',
  },
  countryFlag: {
    fontSize: 20,
  },
  inputIcon: {
    marginRight: 8,
  },
  input: {
    flex: 1,
    fontFamily: 'Manrope_400Regular',
    fontSize: 16,
    height: '100%',
  },
  strengthContainer: {
    marginTop: 8,
    gap: 8,
  },
  strengthBarContainer: {
    height: 4,
    backgroundColor: '#E5E7EB',
    borderRadius: 2,
    overflow: 'hidden',
  },
  strengthBar: {
    height: '100%',
    borderRadius: 2,
  },
  strengthText: {
    fontSize: 12,
    fontFamily: 'Manrope_700Bold',
    textAlign: 'right',
  },
  requirementsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  requirementItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  requirementText: {
    fontSize: 12,
    fontFamily: 'Manrope_400Regular',
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    marginTop: 8,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 6,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  checkboxLabel: {
    flex: 1,
    fontSize: 14,
    fontFamily: 'Manrope_400Regular',
    lineHeight: 20,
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
    fontFamily: 'Manrope_700Bold',
  },
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 16,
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
  socialButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 48,
    borderRadius: 12,
    borderWidth: 1,
    gap: 12,
  },
  socialButtonText: {
    fontSize: 16,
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
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    maxHeight: '50%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  modalTitle: {
    fontSize: 20,
    fontFamily: 'PlayfairDisplay_700Bold',
  },
  countryItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    gap: 12,
  },
  countryName: {
    flex: 1,
    fontSize: 16,
    fontFamily: 'Manrope_400Regular',
  },
  countryCode: {
    fontSize: 16,
    fontFamily: 'Manrope_700Bold',
  },
});
