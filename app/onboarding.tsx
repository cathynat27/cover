import { useColorScheme } from '@/src/hooks/use-color-scheme';
import { MaterialIcons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { Stack, useRouter } from 'expo-router';
import { storage } from '@/src/utils/storage';
import React, { useRef, useState } from 'react';
import { Dimensions, FlatList, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');
const PRIMARY_COLOR = '#275B62';
const BACKGROUND_LIGHT = '#f6f7f8';
const BACKGROUND_DARK = '#121d20';

const slides = [
  {
    id: 1,
    type: 'icon',
    iconName: 'security',
    title: 'Smart Insurance in Your Pocket',
    description: 'Get quotes, manage your policies, and file claims effortlessly, all from one place.',
    skipPosition: 'top-right',
  },
  {
    id: 2,
    type: 'image',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCW40a-7dRZGq5Br1EsO8Wo446Y8E0MD0jpQzVh2no7qsmEhH45x28F4yzU21UQrh6IRGW95U7zUd5O94wy6m6IqZnzRBCtLLmVME4GMjcGD5t_OaUHGQMMlaLrsYN-blRyqwvNs2-oC23B1PWrHHdfK5fYZ7L-ZEguyrealca38xpEPVBhfFLppf_gPB7IC5dZOiVr94RQv1tIYBvdrYulrOPcvPuFb7CYKIrbUG13ufFh8R5677SSlWdwOzc7MrtjqDdOEQPydMuP',
    title: 'Manage Claims Effortlessly',
    description: 'Submit and track your claims, view policy details, and access your benefits anytime, right from your pocket.',
    skipPosition: 'top-right',
  },
  {
    id: 3,
    type: 'filled-icon',
    iconName: 'verified-user',
    title: "You're All Set!",
    description: "It's easy to manage your insurance and access support right from the app.",
    skipPosition: 'hidden',
  }
];

export default function OnboardingScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme();
  const [currentIndex, setCurrentIndex] = useState(0);
  const flatListRef = useRef<FlatList>(null);
  const isDark = colorScheme === 'dark';

  const backgroundColor = isDark ? BACKGROUND_DARK : BACKGROUND_LIGHT;
  const textColor = isDark ? '#FFFFFF' : '#111617';
  const subTextColor = isDark ? '#D1D5DB' : '#1A1A1A';
  const skipTextColor = isDark ? '#9CA3AF' : '#6B7280';

  const handleNext = async () => {
    if (currentIndex < slides.length - 1) {
      flatListRef.current?.scrollToIndex({
        index: currentIndex + 1,
        animated: true,
      });
    } else {
      await storage.setOnboardingCompleted(true);
      router.replace('/landing');
    }
  };

  const handleSkip = async () => {
    await storage.setOnboardingCompleted(true);
    router.replace('/landing');
  };

  const onViewableItemsChanged = useRef(({ viewableItems }: any) => {
    if (viewableItems.length > 0) {
      setCurrentIndex(viewableItems[0].index);
    }
  }).current;

  const viewConfig = useRef({ viewAreaCoveragePercentThreshold: 50 }).current;

  const renderItem = ({ item }: { item: typeof slides[0] }) => (
    <View style={styles.slide}>
      <View style={styles.imageContainer}>
        {item.type === 'icon' ? (
          <View style={[styles.circle, { backgroundColor: isDark ? 'rgba(39, 91, 98, 0.2)' : 'rgba(39, 91, 98, 0.1)' }]}>
            <MaterialIcons name={item.iconName as any} size={120} color={PRIMARY_COLOR} />
          </View>
        ) : item.type === 'filled-icon' ? (
          <View style={[styles.filledSquare, { backgroundColor: PRIMARY_COLOR }]}>
            <MaterialIcons name={item.iconName as any} size={120} color="#FFFFFF" />
          </View>
        ) : (
          <Image
            source={{ uri: item.imageUrl }}
            style={styles.image}
            contentFit="contain"
          />
        )}
      </View>

      <Text style={[styles.title, { color: textColor }]}>
        {item.title}
      </Text>
      
      <Text style={[styles.description, { color: subTextColor }]}>
        {item.description}
      </Text>
    </View>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor }]}>
      <Stack.Screen options={{ headerShown: false }} />
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />
      
      <View style={styles.header}>
        {slides[currentIndex].skipPosition === 'top-right' && (
          <TouchableOpacity onPress={handleSkip} style={styles.skipButton}>
            <Text style={[styles.skipText, { color: skipTextColor }]}>Skip</Text>
          </TouchableOpacity>
        )}
      </View>

      <FlatList
        ref={flatListRef}
        data={slides}
        renderItem={renderItem}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id.toString()}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={viewConfig}
        scrollEventThrottle={32}
      />

      <View style={styles.footer}>
        <View style={styles.pagination}>
          {slides.map((_, index) => (
            <View
              key={index}
              style={[
                styles.dot,
                index === currentIndex ? styles.activeDot : { backgroundColor: isDark ? '#4B5563' : '#E5E7EB' }
              ]}
            />
          ))}
        </View>

        <TouchableOpacity style={styles.button} onPress={handleNext}>
          <Text style={styles.buttonText}>
            {currentIndex === slides.length - 1 ? 'Get Started' : 'Next'}
          </Text>
        </TouchableOpacity>
        
        {slides[currentIndex].skipPosition === 'bottom' && (
          <TouchableOpacity onPress={handleSkip} style={styles.bottomSkipButton}>
            <Text style={[styles.skipText, { color: skipTextColor }]}>Skip</Text>
          </TouchableOpacity>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 24,
    paddingVertical: 16,
    alignItems: 'flex-end',
  },
  skipButton: {
    padding: 8,
  },
  skipText: {
    fontSize: 14,
    fontFamily: 'Manrope_700Bold',
  },
  slide: {
    width: width,
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  imageContainer: {
    marginBottom: 40,
    height: 256,
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    width: 300,
    height: 300,
  },
  circle: {
    width: 256,
    height: 256,
    borderRadius: 128,
    alignItems: 'center',
    justifyContent: 'center',
  },
  filledSquare: {
    width: 256,
    height: 256,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 32,
    fontFamily: 'PlayfairDisplay_700Bold',
    textAlign: 'center',
    marginBottom: 12,
    lineHeight: 40,
  },
  description: {
    fontSize: 16,
    fontFamily: 'Manrope_400Regular',
    textAlign: 'center',
    marginBottom: 32,
    lineHeight: 24,
    maxWidth: 320,
  },
  pagination: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 20,
    justifyContent: 'center',
    marginBottom: 20,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  activeDot: {
    backgroundColor: PRIMARY_COLOR,
  },
  footer: {
    padding: 24,
    paddingBottom: 40,
  },
  button: {
    backgroundColor: PRIMARY_COLOR,
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontFamily: 'Manrope_700Bold',
    letterSpacing: 0.5,
  },
  bottomSkipButton: {
    marginTop: 16,
    padding: 8,
    alignItems: 'center',
  },
});
