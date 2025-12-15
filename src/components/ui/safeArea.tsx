import { ViewStyle } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

interface SafeAreaProps {
  children: React.ReactNode;
  style?: ViewStyle;
}
export default function SafeArea({ children, style }: SafeAreaProps) {
  return (
    <SafeAreaView style={{...style, flex: 1}}>
      {children}
    </SafeAreaView>
  );
}