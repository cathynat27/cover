import React from 'react';
import { View, Text, StyleSheet, ViewProps } from 'react-native';
import { Logo } from './Logo';

interface LogoFullProps extends ViewProps {
  iconSize?: number;
  textColor?: string;
  textSize?: number;
}

export function LogoFull({ iconSize = 60, textColor = '#275B62', textSize, style, ...props }: LogoFullProps) {
  const fontSize = textSize || iconSize * 0.7;
  
  return (
    <View style={[styles.container, style]} {...props}>
      <Logo width={iconSize} height={iconSize} />
      <Text style={[styles.text, { color: textColor, fontSize }]}>YoCover</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  text: {
    fontFamily: 'PlayfairDisplay_700Bold',
    // fontWeight: 'bold', // Handled by font family
  },
});
