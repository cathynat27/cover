import { coverApi } from '@/src/api/coverApi';
import SafeArea from '@/src/components/ui/safeArea';
import { MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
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

const INSURANCE_PROVIDERS = [
  { code: 'BRITAM', name: 'Britam' },
  { code: 'AAR', name: 'AAR Healthcare' },
  { code: 'MADISON', name: 'Madison' },
  { code: 'JUBILEE', name: 'Jubilee' },
  { code: 'CIC', name: 'CIC' },
  { code: 'RESOLUTION', name: 'Resolution' },
];

const COUNTRIES = ['Kenya', 'Uganda', 'Tanzania'];

export default function LinkCoverScreen() {
  const router = useRouter();
  const [step, setStep] = useState(1); // 1: automatic, 2: manual
  const [country, setCountry] = useState('Kenya');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [insuranceCode, setInsuranceCode] = useState('');
  const [memberNumber, setMemberNumber] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleBack = () => {
    if (step === 2) {
      setStep(1);
    } else {
      router.back();
    }
  };

  const handleAutomaticLink = async () => {
    if (!phoneNumber || !country) {
      Alert.alert('Error', 'Please enter your phone number and select country');
      return;
    }

    // Move to manual step (automatic linkage would require phone verification)
    setStep(2);
  };

  const handleManualSubmit = async () => {
    if (!country || !insuranceCode || !phoneNumber || !memberNumber) {
      Alert.alert('Error', 'Please fill in all required fields');
      return;
    }

    setIsLoading(true);
    try {
      await coverApi.linkCover({
        insuranceCode,
        memberNumber,
        phoneNumber,
        country,
      });

      Alert.alert(
        'Success',
        'Your cover has been linked successfully!',
        [
          {
            text: 'OK',
            onPress: () => router.replace('/(tabs)/cover'),
          },
        ]
      );
    } catch (error: any) {
      Alert.alert('Error', error.message || 'Failed to link cover. Please check your details and try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SafeArea>
      <StatusBar barStyle="dark-content" />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.container}
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={handleBack} style={styles.backButton}>
            <MaterialIcons name="arrow-back" size={24} color="#000" />
            <Text style={styles.backText}>Back</Text>
          </TouchableOpacity>
        </View>

        <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
          <Text style={styles.title}>Setup Cover</Text>

          {/* Step Indicator */}
          <View style={styles.stepIndicator}>
            <View style={[styles.stepCircle, step >= 1 && styles.stepCircleActive]}>
              {step > 1 ? (
                <MaterialIcons name="check" size={24} color="#fff" />
              ) : (
                <Text style={[styles.stepText, step >= 1 && styles.stepTextActive]}>1</Text>
              )}
            </View>
            <View style={[styles.stepLine, step >= 2 && styles.stepLineActive]} />
            <View style={[styles.stepCircle, step >= 2 && styles.stepCircleActive]}>
              <Text style={[styles.stepText, step >= 2 && styles.stepTextActive]}>2</Text>
            </View>
          </View>

          {/* <View style={styles.stepLabels}>
            <Text style={[styles.stepLabel, step >= 1 && styles.stepLabelActive]}>
              automatic linkage
            </Text>
            <Text style={[styles.stepLabel, step >= 2 && styles.stepLabelActive]}>
              manual linkage
            </Text>
          </View> */}

          {step === 2 && (
            <Text style={styles.description}>
              Make a request to the Cover Provider manually for verification.
            </Text>
          )}

          {/* Form */}
          <View style={styles.form}>
            {/* Country */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Country : *</Text>
              <View style={styles.selectContainer}>
                {COUNTRIES.map((c) => (
                  <TouchableOpacity
                    key={c}
                    style={[
                      styles.selectOption,
                      country === c && styles.selectOptionActive,
                    ]}
                    onPress={() => setCountry(c)}
                  >
                    <Text
                      style={[
                        styles.selectOptionText,
                        country === c && styles.selectOptionTextActive,
                      ]}
                    >
                      {c}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            {/* Insurance Provider (Step 2 only) */}
            {step === 2 && (
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Insurance : *</Text>
                <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                  <View style={styles.selectContainer}>
                    {INSURANCE_PROVIDERS.map((provider) => (
                      <TouchableOpacity
                        key={provider.code}
                        style={[
                          styles.selectOption,
                          insuranceCode === provider.code && styles.selectOptionActive,
                        ]}
                        onPress={() => setInsuranceCode(provider.code)}
                      >
                        <Text
                          style={[
                            styles.selectOptionText,
                            insuranceCode === provider.code && styles.selectOptionTextActive,
                          ]}
                        >
                          {provider.name}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                </ScrollView>
              </View>
            )}

            {/* Phone Number */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>phone number</Text>
              <View style={styles.inputContainer}>
                <MaterialIcons name="phone" size={24} color={PRIMARY_COLOR} style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  value={phoneNumber}
                  onChangeText={setPhoneNumber}
                  placeholder="256758585390"
                  keyboardType="phone-pad"
                  placeholderTextColor="#9CA3AF"
                />
              </View>
            </View>

            {/* Member Number (Step 2 only) */}
            {step === 2 && (
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Member No : *</Text>
                <View style={styles.inputContainer}>
                  <MaterialIcons name="credit-card" size={24} color={PRIMARY_COLOR} style={styles.inputIcon} />
                  <TextInput
                    style={styles.input}
                    value={memberNumber}
                    onChangeText={setMemberNumber}
                    placeholder="Enter member number"
                    placeholderTextColor="#9CA3AF"
                  />
                </View>
              </View>
            )}

            {/* Submit Button */}
            <TouchableOpacity
              style={[styles.submitButton, isLoading && styles.submitButtonDisabled]}
              onPress={step === 1 ? handleAutomaticLink : handleManualSubmit}
              disabled={isLoading}
            >
              {isLoading ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text style={styles.submitButtonText}>
                  {step === 1 ? 'Link Account' : 'Submit'}
                </Text>
              )}
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeArea>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  backText: {
    fontSize: 18,
    marginLeft: 8,
    color: '#000',
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#000',
    marginBottom: 32,
  },
  stepIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  stepCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#D1D5DB',
    justifyContent: 'center',
    alignItems: 'center',
  },
  stepCircleActive: {
    backgroundColor: PRIMARY_COLOR,
  },
  stepText: {
    fontSize: 20,
    fontWeight: '600',
    color: '#9CA3AF',
  },
  stepTextActive: {
    color: '#fff',
  },
  stepLine: {
    flex: 1,
    height: 2,
    backgroundColor: '#D1D5DB',
    marginHorizontal: 8,
  },
  stepLineActive: {
    backgroundColor: PRIMARY_COLOR,
  },
  stepLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
    paddingHorizontal: 20,
  },
  stepLabel: {
    fontSize: 14,
    color: '#9CA3AF',
  },
  stepLabelActive: {
    color: PRIMARY_COLOR,
    fontWeight: '600',
  },
  description: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 24,
    lineHeight: 20,
  },
  form: {
    marginTop: 16,
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    color: '#000',
    marginBottom: 8,
    textTransform: 'capitalize',
  },
  selectContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  selectOption: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    backgroundColor: '#fff',
    marginRight: 8,
    marginBottom: 8,
  },
  selectOptionActive: {
    backgroundColor: PRIMARY_COLOR,
    borderColor: PRIMARY_COLOR,
  },
  selectOptionText: {
    fontSize: 14,
    color: '#6B7280',
  },
  selectOptionTextActive: {
    color: '#fff',
    fontWeight: '600',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 8,
    backgroundColor: '#F3F4F6',
    paddingHorizontal: 12,
  },
  inputIcon: {
    marginRight: 8,
  },
  input: {
    flex: 1,
    height: 50,
    fontSize: 16,
    color: '#000',
  },
  submitButton: {
    backgroundColor: PRIMARY_COLOR,
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 16,
  },
  submitButtonDisabled: {
    opacity: 0.6,
  },
  submitButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
});
