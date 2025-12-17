import { coverApi } from '@/src/api/coverApi';
import { ThemedView } from '@/src/components/themed-view';
import SafeArea from '@/src/components/ui/safeArea';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { storage } from '@/src/utils/storage';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Animated,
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
  View,
} from 'react-native';

const PRIMARY_COLOR = '#275B62';
const PRIMARY_LIGHT = '#3A7A83';
const ACCENT_COLOR = '#E8F4F5';
const TEXT_DARK = '#1F2937';
const TEXT_GRAY = '#6B7280';
const BORDER_COLOR = '#E5E7EB';
const SUCCESS_COLOR = '#10B981';

const INSURANCE_PROVIDERS = [
  { code: 'BRITAM', name: 'Britam' },
  { code: 'AAA', name: 'AAA Insurance' },
];

const COUNTRIES = ['Uganda', 'Tanzania', 'Kenya'];

const COUNTRY_CODES = [
  { code: '+256', country: 'Uganda', flag: '🇺🇬' },
  { code: '+254', country: 'Kenya', flag: '🇰🇪' },
  { code: '+255', country: 'Tanzania', flag: '🇹🇿' },
  { code: '+250', country: 'Rwanda', flag: '🇷🇼' },
  { code: '+1', country: 'USA', flag: '🇺🇸' },
  { code: '+44', country: 'UK', flag: '🇬🇧' },
];

// Optimized animated touchable component
const AnimatedTouchable = React.memo(({
  children,
  onPress,
  style,
  disabled
}: any) => {
  const scaleAnim = useMemo(() => new Animated.Value(1), []);

  const handlePressIn = useCallback(() => {
    Animated.spring(scaleAnim, {
      toValue: 0.96,
      useNativeDriver: true,
      speed: 50,
    }).start();
  }, [scaleAnim]);

  const handlePressOut = useCallback(() => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      useNativeDriver: true,
      speed: 50,
    }).start();
  }, [scaleAnim]);

  return (
    <TouchableOpacity
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.9}
    >
      <Animated.View style={[style, { transform: [{ scale: scaleAnim }] }]}>
        {children}
      </Animated.View>
    </TouchableOpacity>
  );
});

AnimatedTouchable.displayName = 'AnimatedTouchable';

export default function LinkCoverScreen() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [country, setCountry] = useState('Uganda');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [insuranceCode, setInsuranceCode] = useState('');
  const [memberNumber, setMemberNumber] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [countryCode, setCountryCode] = useState(COUNTRY_CODES[0]); // Default to Uganda
  const [showCountryPicker, setShowCountryPicker] = useState(false);


  // Animation values
  const fadeAnim = useMemo(() => new Animated.Value(1), []);
  const slideAnim = useMemo(() => new Animated.Value(0), []);

  const handleBack = useCallback(() => {
    if (step === 2) {
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 0,
          duration: 200,
          useNativeDriver: true,
        }),
        Animated.timing(slideAnim, {
          toValue: -20,
          duration: 200,
          useNativeDriver: true,
        }),
      ]).start(() => {
        setStep(1);
        Animated.parallel([
          Animated.timing(fadeAnim, {
            toValue: 1,
            duration: 200,
            useNativeDriver: true,
          }),
          Animated.timing(slideAnim, {
            toValue: 0,
            duration: 200,
            useNativeDriver: true,
          }),
        ]).start();
      });
    } else {
      router.back();
    }
  }, [step, router, fadeAnim, slideAnim]);

  const handleAutomaticLink = useCallback(async () => {
    if (!phoneNumber || !country) {
      Alert.alert('Required Fields', 'Please enter your phone number and select country');
      return;
    }

    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 200,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 20,
        duration: 200,
        useNativeDriver: true,
      }),
    ]).start(() => {
      setStep(2);
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 200,
          useNativeDriver: true,
        }),
        Animated.timing(slideAnim, {
          toValue: 0,
          duration: 200,
          useNativeDriver: true,
        }),
      ]).start();
    });
  }, [phoneNumber, country, fadeAnim, slideAnim]);

  const handleManualSubmit = useCallback(async () => {
    if (!country || !insuranceCode || !phoneNumber || !memberNumber) {
      Alert.alert('Required Fields', 'Please fill in all required fields');
      return;
    }

    setIsLoading(true);
    try {
      await coverApi.linkCover({
        insuranceCode,
        memberNumber,
        phoneNumber: `${countryCode.code}${phoneNumber}`,
        country,
        isDemoMode: true, // Enable demo mode for presentations
      });

      Alert.alert(
        'Success',
        'Your demo cover has been linked successfully!',
        [
          {
            text: 'View Cover',
            onPress: () => router.replace('/(tabs)/cover'),
          },
        ]
      );
    } catch (error: any) {
      Alert.alert('Error', error.message || 'Failed to link cover. Please check your details and try again.');
    } finally {
      setIsLoading(false);
    }
  }, [country, insuranceCode, phoneNumber, memberNumber, router, countryCode]);

  const isFormValid = useMemo(() => {
    if (step === 1) {
      return phoneNumber.length >= 9 && country;
    }
    return country && insuranceCode && phoneNumber.length >= 9 && memberNumber;
  }, [step, phoneNumber, country, insuranceCode, memberNumber]);

  // Retrive user data here if needed
  useEffect(() => {
    (async () => {
      const stored = await storage.getUser();
      if (stored) {
        setPhoneNumber(stored.phoneNumber);
      }
    })();
  }, []);

  return (
    <SafeArea>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.container}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
      >
        {/* Header */}
        <View style={styles.header}>
          <AnimatedTouchable onPress={handleBack} style={styles.backButton}>
            <View style={styles.backButtonInner}>
              <MaterialIcons name="arrow-back" size={24} color={TEXT_DARK} />
            </View>
          </AnimatedTouchable>

          {/* Progress indicator */}
          <View style={styles.progressContainer}>
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: `${(step / 2) * 100}%` }]} />
            </View>
          </View>
        </View>

        <ScrollView
          style={styles.content}
          contentContainerStyle={styles.contentContainer}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* Title Section */}
          <View style={styles.titleSection}>
            <Text style={styles.title}>Setup Your Cover</Text>
            <Text style={styles.subtitle}>
              {step === 1
                ? 'Link your insurance account to get started'
                : 'Verify your insurance details'}
            </Text>
          </View>

          {/* Info Card */}
          <View style={styles.infoCard}>
            <MaterialIcons name="info-outline" size={20} color={PRIMARY_COLOR} />
            <Text style={styles.infoText}>
              {step === 1
                ? 'Your information is secure and encrypted'
                : 'Make sure your member number matches your insurance card'}
            </Text>
          </View>

          {/* Form */}
          <Animated.View
            style={[
              styles.form,
              {
                opacity: fadeAnim,
                transform: [{ translateX: slideAnim }],
              },
            ]}
          >
            {/* Country Selection */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>
                Country <Text style={styles.required}>*</Text>
              </Text>
              <View style={styles.chipContainer}>
                {COUNTRIES.map((c) => (
                  <AnimatedTouchable
                    key={c}
                    onPress={() => setCountry(c)}
                  >
                    <View
                      style={[
                        styles.chip,
                        country === c && styles.chipActive,
                      ]}
                    >
                      <Text
                        style={[
                          styles.chipText,
                          country === c && styles.chipTextActive,
                        ]}
                      >
                        {c}
                      </Text>
                      {country === c && (
                        <MaterialIcons name="check-circle" size={16} color="#fff" style={styles.chipIcon} />
                      )}
                    </View>
                  </AnimatedTouchable>
                ))}
              </View>
            </View>

            {/* Phone Number */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>
                Phone No <Text style={styles.required}>*</Text>
              </Text>
              <View style={styles.phoneContainer}>
                <TouchableOpacity
                  style={styles.countrySelector}
                  onPress={() => setShowCountryPicker(true)}
                >
                  <Text style={styles.countryFlag}>{countryCode.flag}</Text>
                  <Text style={styles.selectedCode}>{countryCode.code}</Text>
                  <MaterialIcons name="arrow-drop-down" size={20} color={TEXT_GRAY} />
                </TouchableOpacity>
                <View style={[styles.inputContainer, phoneNumber && styles.inputContainerFocused, { flex: 1 }]}>
                  <TextInput
                    style={styles.input}
                    value={phoneNumber}
                    onChangeText={setPhoneNumber}
                    placeholder="700 000 000"
                    keyboardType="phone-pad"
                    placeholderTextColor="#9CA3AF"
                    maxLength={15}
                  />
                  {phoneNumber.length >= 9 && (
                    <MaterialIcons name="check-circle" size={20} color={SUCCESS_COLOR} />
                  )}
                </View>
              </View>
            </View>

            {/* Insurance Provider (Step 2) */}
            {step === 2 && (
              <View style={styles.inputGroup}>
                <Text style={styles.label}>
                  Insurance Provider <Text style={styles.required}>*</Text>
                </Text>
                <View style={styles.chipContainer}>
                  {INSURANCE_PROVIDERS.map((provider) => (
                    <AnimatedTouchable
                      key={provider.code}
                      onPress={() => setInsuranceCode(provider.code)}
                    >
                      <View
                        style={[
                          styles.chip,
                          insuranceCode === provider.code && styles.chipActive,
                        ]}
                      >
                        <Text
                          style={[
                            styles.chipText,
                            insuranceCode === provider.code && styles.chipTextActive,
                          ]}
                        >
                          {provider.name}
                        </Text>
                        {insuranceCode === provider.code && (
                          <MaterialIcons name="check-circle" size={16} color="#fff" style={styles.chipIcon} />
                        )}
                      </View>
                    </AnimatedTouchable>
                  ))}
                </View>
              </View>
            )}
            
            {/* Member Number (Step 2) */}
            {step === 2 && (
              <View style={styles.inputGroup}>
                <Text style={styles.label}>
                  Member ID <Text style={styles.required}>*</Text>
                </Text>
                <View style={[styles.inputContainer, memberNumber && styles.inputContainerFocused]}>
                  <View style={styles.inputIconContainer}>
                    <MaterialIcons name="credit-card" size={20} color={memberNumber ? PRIMARY_COLOR : TEXT_GRAY} />
                  </View>
                  <TextInput
                    style={styles.input}
                    value={memberNumber}
                    onChangeText={setMemberNumber}
                    placeholder="Enter your member number"
                    placeholderTextColor="#9CA3AF"
                    autoCapitalize="characters"
                  />
                  {memberNumber && (
                    <MaterialIcons name="check-circle" size={20} color={SUCCESS_COLOR} />
                  )}
                </View>
              </View>
            )}

            {/* Submit Button */}
            <AnimatedTouchable
              onPress={step === 1 ? handleAutomaticLink : handleManualSubmit}
              disabled={!isFormValid || isLoading}
            >
              <ThemedView
                style={[
                  styles.submitButton,
                  (!isFormValid || isLoading) && styles.submitButtonDisabled,
                ]}
              >
                {isLoading ? (
                  <ActivityIndicator color="#fff" size="small" />
                ) : (
                  <>
                    <Text style={styles.submitButtonText}>
                      {step === 1 ? 'Continue' : 'Link Cover'}
                    </Text>
                  </>
                )}
              </ThemedView>
            </AnimatedTouchable>
          </Animated.View>
        </ScrollView>
      </KeyboardAvoidingView>

      {/* Country Code Picker Modal */}
      <Modal
        visible={showCountryPicker}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setShowCountryPicker(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Select Country</Text>
              <TouchableOpacity onPress={() => setShowCountryPicker(false)}>
                <MaterialIcons name="close" size={24} color={TEXT_DARK} />
              </TouchableOpacity>
            </View>
            <FlatList
              data={COUNTRY_CODES}
              showsVerticalScrollIndicator={false}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.countryItem}
                  onPress={() => {
                    setCountryCode(item);
                    setShowCountryPicker(false);
                  }}
                >
                  <Text style={styles.countryFlag}>{item.flag}</Text>
                  <Text style={styles.countryName}>{item.country}</Text>
                  <Text style={styles.countryCodeText}>{item.code}</Text>
                </TouchableOpacity>
              )}
              keyExtractor={(item) => item.code}
            />
          </View>
        </View>
      </Modal>
    </SafeArea>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 8,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  backButton: {
    alignSelf: 'flex-start',
  },
  backButtonInner: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },
  backText: {
    fontSize: 16,
    marginLeft: 8,
    color: TEXT_DARK,
    fontWeight: '500',
    fontFamily: 'Manrope_400Regular',
  },
  progressContainer: {
    marginTop: 12,
  },
  progressBar: {
    height: 3,
    backgroundColor: '#E5E7EB',
    borderRadius: 2,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: PRIMARY_COLOR,
    borderRadius: 2,
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    padding: 20,
    paddingBottom: 40,
  },
  titleSection: {
    marginBottom: 16,
  },
  title: {
    fontSize: 28,
    color: TEXT_DARK,
    marginBottom: 8,
    letterSpacing: -0.5,
    fontFamily: 'PlayfairDisplay_700Bold',
  },
  subtitle: {
    fontSize: 15,
    color: TEXT_GRAY,
    lineHeight: 22,
    fontFamily: 'Manrope_400Regular',
  },
  stepIndicatorContainer: {
    marginBottom: 32,
    paddingHorizontal: 8,
  },
  stepIndicator: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  },
  stepItem: {
    alignItems: 'center',
    flex: 1,
  },
  stepCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
    borderWidth: 2,
    borderColor: '#E5E7EB',
  },
  stepCircleActive: {
    backgroundColor: PRIMARY_COLOR,
    borderColor: PRIMARY_COLOR,
  },
  stepText: {
    fontSize: 16,
    fontWeight: '700',
    color: TEXT_GRAY,
    fontFamily: 'Manrope_700Bold',
  },
  stepTextActive: {
    color: '#fff',
  },
  stepLine: {
    height: 2,
    backgroundColor: '#E5E7EB',
    marginTop: 22,
    flex: 1,
    marginHorizontal: 8,
  },
  stepLineActive: {
    backgroundColor: PRIMARY_COLOR,
  },
  stepLabel: {
    fontSize: 12,
    color: TEXT_GRAY,
    fontWeight: '500',
    textAlign: 'center',
    fontFamily: 'Manrope_400Regular',
  },
  stepLabelActive: {
    color: PRIMARY_COLOR,
    fontWeight: '600',
    fontFamily: 'Manrope_700Bold',
  },
  form: {
    flex: 1,
  },
  inputGroup: {
    marginBottom: 24,
  },
  label: {
    fontSize: 14,
    color: TEXT_DARK,
    marginBottom: 10,
    fontWeight: '600',
    fontFamily: 'Manrope_700Bold',
  },
  required: {
    color: '#EF4444',
  },
  chipContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: BORDER_COLOR,
    backgroundColor: '#fff',
  },
  chipActive: {
    backgroundColor: PRIMARY_COLOR,
    borderColor: PRIMARY_COLOR,
  },
  chipText: {
    fontSize: 15,
    color: TEXT_DARK,
    fontWeight: '500',
    fontFamily: 'Manrope_400Regular',
  },
  chipTextActive: {
    color: '#fff',
    fontWeight: '600',
    fontFamily: 'Manrope_700Bold',
  },
  chipIcon: {
    marginLeft: 6,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: BORDER_COLOR,
    borderRadius: 12,
    backgroundColor: '#FAFAFA',
    paddingHorizontal: 16,
    height: 56,
  },
  inputContainerFocused: {
    borderColor: PRIMARY_LIGHT,
    backgroundColor: ACCENT_COLOR,
  },
  inputIconContainer: {
    marginRight: 12,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: TEXT_DARK,
    fontWeight: '500',
    fontFamily: 'Manrope_400Regular',
  },
  infoCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: ACCENT_COLOR,
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
    borderLeftWidth: 3,
    borderLeftColor: PRIMARY_COLOR,
  },
  infoText: {
    flex: 1,
    fontSize: 13,
    color: TEXT_DARK,
    marginLeft: 12,
    lineHeight: 18,
    fontFamily: 'Manrope_400Regular',
  },
  submitButton: {
    backgroundColor: PRIMARY_COLOR,
    paddingVertical: 10,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: PRIMARY_COLOR,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  submitButtonDisabled: {
    backgroundColor: '#D1D5DB',
    shadowOpacity: 0,
    elevation: 0,
  },
  submitButtonText: {
    color: '#fff',
    fontSize: 17,
    fontWeight: '700',
    letterSpacing: 0.5,
    fontFamily: 'Manrope_700Bold',
  },
  buttonIcon: {
    marginLeft: 8,
  },
  phoneContainer: {
    flexDirection: 'row',
    gap: 12,
  },
  countrySelector: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: BORDER_COLOR,
    borderRadius: 12,
    paddingHorizontal: 12,
    height: 56,
    gap: 4,
    backgroundColor: '#FAFAFA',
  },
  selectedCode: {
    fontSize: 16,
    color: TEXT_DARK,
    fontWeight: '500',
    fontFamily: 'Manrope_400Regular',
  },
  countryFlag: {
    fontSize: 20,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#FFFFFF',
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
    color: TEXT_DARK,
    fontFamily: 'PlayfairDisplay_700Bold',
  },
  countryItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: BORDER_COLOR,
    gap: 12,
  },
  countryName: {
    flex: 1,
    fontSize: 16,
    color: TEXT_DARK,
    fontFamily: 'Manrope_400Regular',
  },
  countryCodeText: {
    fontSize: 16,
    color: TEXT_GRAY,
    fontFamily: 'Manrope_700Bold',
  },
});