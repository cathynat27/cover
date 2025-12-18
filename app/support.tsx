import { useColorScheme } from '@/src/hooks/use-color-scheme';
import { Ionicons, MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useRef, useState } from 'react';
import {
    Alert,
    FlatList,
    KeyboardAvoidingView,
    Linking,
    Platform,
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

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'support';
  timestamp: string;
  isTyping?: boolean;
}

const INITIAL_MESSAGES: Message[] = [
  {
    id: '1',
    text: 'Hello! How can I help you today?',
    sender: 'support',
    timestamp: '10:00 AM',
  },
  {
    id: '2',
    text: 'Hi, I have a question about my policy coverage.',
    sender: 'user',
    timestamp: '10:01 AM',
  },
  {
    id: '3',
    text: 'I can certainly help with that. Could you please provide your policy number?',
    sender: 'support',
    timestamp: '10:02 AM',
  },
  {
    id: '4',
    text: 'Sure, it\'s POL123456789.',
    sender: 'user',
    timestamp: '10:03 AM',
  },
];

export default function SupportScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
  const [inputText, setInputText] = useState('');
  const flatListRef = useRef<FlatList>(null);

  const backgroundColor = isDark ? BACKGROUND_DARK : '#FFFFFF';
  const textColor = isDark ? '#FFFFFF' : '#111617';
  const subTextColor = isDark ? '#D1D5DB' : '#6B7280';
  const inputBg = isDark ? '#1F2937' : '#F3F4F6';
  const borderColor = isDark ? '#374151' : '#E5E7EB';

  const handleSend = () => {
    if (!inputText.trim()) return;

    const newMessage: Message = {
      id: Date.now().toString(),
      text: inputText,
      sender: 'user',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, newMessage]);
    setInputText('');

    // Simulate typing response
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: 'typing',
          text: '...',
          sender: 'support',
          timestamp: '',
          isTyping: true,
        },
      ]);
      
      // Scroll to bottom
      setTimeout(() => flatListRef.current?.scrollToEnd({ animated: true }), 100);

      // Remove typing and add response after delay
      setTimeout(() => {
        setMessages((prev) => prev.filter((m) => m.id !== 'typing'));
        setMessages((prev) => [
          ...prev,
          {
            id: Date.now().toString() + 'r',
            text: 'Thank you. Let me check that for you.',
            sender: 'support',
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          },
        ]);
      }, 2000);
    }, 500);
  };

  const openWhatsApp = async () => {
    // Replace with actual support number
    const phoneNumber = '1234567890'; 
    const text = 'Hello, I need support with YoCover app.';
    const url = `whatsapp://send?text=${encodeURIComponent(text)}&phone=${phoneNumber}`;
    
    try {
      const supported = await Linking.canOpenURL(url);
      if (supported) {
        await Linking.openURL(url);
      } else {
        Alert.alert('Error', 'WhatsApp is not installed on this device');
      }
    } catch (error) {
      Alert.alert('Error', 'Could not open WhatsApp');
    }
  };

  const renderMessage = ({ item }: { item: Message }) => {
    const isUser = item.sender === 'user';
    
    if (item.isTyping) {
      return (
        <View style={[styles.messageRow, { justifyContent: 'flex-start' }]}>
          <View style={styles.avatarSmall}>
             <MaterialIcons name="support-agent" size={20} color="#FFFFFF" />
          </View>
          <View style={[styles.bubble, styles.bubbleLeft, { backgroundColor: isDark ? '#374151' : '#F3F4F6' }]}>
            <Text style={{ color: subTextColor, fontSize: 20, lineHeight: 10 }}>...</Text>
          </View>
        </View>
      );
    }

    return (
      <View style={[styles.messageRow, { justifyContent: isUser ? 'flex-end' : 'flex-start' }]}>
        {!isUser && (
          <View style={styles.avatarSmall}>
            <MaterialIcons name="support-agent" size={20} color="#FFFFFF" />
          </View>
        )}
        <View style={[styles.messageContainer, { alignItems: isUser ? 'flex-end' : 'flex-start' }]}>
          <View
            style={[
              styles.bubble,
              isUser ? styles.bubbleRight : styles.bubbleLeft,
              { backgroundColor: isUser ? PRIMARY_COLOR : (isDark ? '#374151' : '#F3F4F6') }
            ]}
          >
            <Text style={[styles.messageText, { color: isUser ? '#FFFFFF' : textColor }]}>
              {item.text}
            </Text>
          </View>
          <Text style={[styles.timestamp, { color: subTextColor }]}>{item.timestamp}</Text>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor }]} edges={['top']}>
      {/* Header */}
      <View style={[styles.header, { borderBottomColor: borderColor }]}>
        <View style={styles.headerLeft}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <MaterialIcons name="chevron-left" size={32} color={textColor} />
          </TouchableOpacity>
          <View style={styles.headerAvatar}>
            <MaterialIcons name="support-agent" size={24} color="#FFFFFF" />
            <View style={styles.onlineBadge} />
          </View>
          <View>
            <Text style={[styles.headerTitle, { color: textColor }]}>Support</Text>
            <Text style={styles.headerStatus}>Online</Text>
          </View>
        </View>
        <TouchableOpacity onPress={openWhatsApp} style={styles.whatsappButton}>
           <Ionicons name="logo-whatsapp" size={24} color={PRIMARY_COLOR} />
        </TouchableOpacity>
      </View>

      {/* Chat Area */}
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : undefined} 
        style={styles.keyboardAvoiding}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 0}
      >
        <FlatList
          ref={flatListRef}
          data={messages}
          renderItem={renderMessage}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.chatContent}
          ListHeaderComponent={() => (
            <View style={styles.dateHeader}>
              <Text style={[styles.dateText, { color: subTextColor }]}>TODAY</Text>
            </View>
          )}
          onContentSizeChange={() => flatListRef.current?.scrollToEnd({ animated: false })}
        />

        {/* Input Area */}
        <View style={[styles.inputContainer, { backgroundColor, borderTopColor: borderColor }]}>
          <TouchableOpacity style={styles.attachButton}>
            <MaterialIcons name="add-circle-outline" size={28} color={subTextColor} />
          </TouchableOpacity>
          <TextInput
            style={[styles.input, { backgroundColor: inputBg, color: textColor }]}
            placeholder="Type your message..."
            placeholderTextColor={subTextColor}
            value={inputText}
            onChangeText={setInputText}
            multiline
          />
          <TouchableOpacity onPress={handleSend} style={styles.sendButton}>
            <MaterialIcons name="send" size={24} color={PRIMARY_COLOR} />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  backButton: {
    marginRight: 4,
  },
  headerAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#4CAF50', // Green for support agent
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  onlineBadge: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#22C55E',
    position: 'absolute',
    bottom: 0,
    right: 0,
    borderWidth: 1.5,
    borderColor: '#FFFFFF',
  },
  headerTitle: {
    fontSize: 18,
    fontFamily: 'Manrope_700Bold',
  },
  headerStatus: {
    fontSize: 12,
    color: '#22C55E',
    fontFamily: 'Manrope_400Regular',
  },
  whatsappButton: {
    padding: 8,
  },
  keyboardAvoiding: {
    flex: 1,
  },
  chatContent: {
    padding: 16,
    paddingBottom: 20,
  },
  dateHeader: {
    alignItems: 'center',
    marginBottom: 20,
  },
  dateText: {
    fontSize: 12,
    fontFamily: 'Manrope_400Regular',
    letterSpacing: 1,
  },
  messageRow: {
    flexDirection: 'row',
    marginBottom: 16,
    gap: 8,
  },
  avatarSmall: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#4CAF50',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 4,
  },
  messageContainer: {
    maxWidth: '80%',
  },
  bubble: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 16,
    marginBottom: 4,
  },
  bubbleLeft: {
    borderTopLeftRadius: 4,
  },
  bubbleRight: {
    borderTopRightRadius: 4,
  },
  messageText: {
    fontSize: 15,
    fontFamily: 'Manrope_400Regular',
    lineHeight: 22,
  },
  timestamp: {
    fontSize: 11,
    fontFamily: 'Manrope_400Regular',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    paddingBottom: Platform.OS === 'ios' ? 12 : 12,
    borderTopWidth: 1,
    gap: 12,
  },
  attachButton: {
    padding: 4,
  },
  input: {
    flex: 1,
    minHeight: 40,
    maxHeight: 100,
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
    fontSize: 16,
    fontFamily: 'Manrope_400Regular',
  },
  sendButton: {
    padding: 8,
  },
});
