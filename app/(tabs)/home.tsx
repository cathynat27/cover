import { ThemedText } from '@/src/components/themed-text';
import { ThemedView } from '@/src/components/themed-view';

export default function HomeScreen() {
  return (
    <ThemedView style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <ThemedText >YoCover</ThemedText>
      <ThemedView style={{ width: 100, height: 100, backgroundColor: '#192F47', marginVertical: 10}}></ThemedView>
      <ThemedView style={{ width: 100, height: 100, backgroundColor: '#156c88', marginVertical: 10}}></ThemedView>
      <ThemedView style={{ width: 100, height: 100, backgroundColor: '#275B62', marginVertical: 10}}></ThemedView>
    </ThemedView>
  );
}
