import React from 'react';
import Svg, { Path, Circle, Defs, LinearGradient, Stop, G } from 'react-native-svg';
import { Colors } from '@/src/constants/theme';

export function InsuranceIllustration({ width = 300, height = 250 }: { width?: number; height?: number }) {
  return (
    <Svg width={width} height={height} viewBox="0 0 300 250" fill="none">
      <Defs>
        <LinearGradient id="shieldGradient" x1="150" y1="50" x2="150" y2="200">
          <Stop offset="0" stopColor={Colors.light.tint} stopOpacity="0.1" />
          <Stop offset="1" stopColor={Colors.light.tint} stopOpacity="0.05" />
        </LinearGradient>
        <LinearGradient id="shieldStroke" x1="150" y1="50" x2="150" y2="200">
          <Stop offset="0" stopColor={Colors.light.tint} />
          <Stop offset="1" stopColor="#2A9D8F" />
        </LinearGradient>
      </Defs>

      {/* Background Elements */}
      <Circle cx="50" cy="50" r="20" fill={Colors.light.tint} fillOpacity="0.1" />
      <Circle cx="250" cy="200" r="30" fill="#2A9D8F" fillOpacity="0.1" />
      <Circle cx="270" cy="40" r="10" fill="#E9C46A" fillOpacity="0.2" />

      {/* Shield Shape */}
      <Path
        d="M150 50 C150 50 230 60 230 110 C230 170 150 210 150 210 C150 210 70 170 70 110 C70 60 150 50 150 50 Z"
        fill="url(#shieldGradient)"
        stroke="url(#shieldStroke)"
        strokeWidth="3"
      />

      {/* Checkmark inside Shield */}
      <Path
        d="M115 115 L140 140 L185 95"
        stroke={Colors.light.tint}
        strokeWidth="8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Umbrella Handle (Subtle hint at coverage) */}
      <Path
        d="M150 210 V 230 C150 240 160 240 160 235"
        stroke={Colors.light.tint}
        strokeWidth="3"
        strokeLinecap="round"
        opacity="0.5"
      />
      
      {/* Decorative Lines */}
      <G opacity="0.6">
        <Path d="M90 80 L100 80" stroke={Colors.light.tint} strokeWidth="2" strokeLinecap="round" />
        <Path d="M200 80 L210 80" stroke={Colors.light.tint} strokeWidth="2" strokeLinecap="round" />
        <Path d="M150 30 L150 40" stroke={Colors.light.tint} strokeWidth="2" strokeLinecap="round" />
      </G>
    </Svg>
  );
}
