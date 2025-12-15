import React, { useEffect, useRef } from 'react';
import { Animated, Easing } from 'react-native';
import Svg, { Circle, G, Path } from 'react-native-svg';

const AnimatedSvg = Animated.createAnimatedComponent(Svg);
const AnimatedG = Animated.createAnimatedComponent(G);
const AnimatedCircle = Animated.createAnimatedComponent(Circle);

export type HealthInsuranceAnimatedProps = {
  width?: number;
  height?: number;
};

export function HealthInsuranceAnimated({ width = 260, height = 200 }: HealthInsuranceAnimatedProps) {
  const floatAnim = useRef(new Animated.Value(0)).current;
  const pulseAnim = useRef(new Animated.Value(0)).current;
  const glowAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const floatLoop = Animated.loop(
      Animated.sequence([
        Animated.timing(floatAnim, { toValue: 1, duration: 1800, easing: Easing.inOut(Easing.quad), useNativeDriver: true }),
        Animated.timing(floatAnim, { toValue: 0, duration: 1800, easing: Easing.inOut(Easing.quad), useNativeDriver: true }),
      ])
    );

    const pulseLoop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, { toValue: 1, duration: 1400, easing: Easing.inOut(Easing.cubic), useNativeDriver: true }),
        Animated.timing(pulseAnim, { toValue: 0, duration: 1400, easing: Easing.inOut(Easing.cubic), useNativeDriver: true }),
      ])
    );

    const glowLoop = Animated.loop(
      Animated.sequence([
        Animated.timing(glowAnim, { toValue: 1, duration: 1200, easing: Easing.inOut(Easing.quad), useNativeDriver: true }),
        Animated.timing(glowAnim, { toValue: 0, duration: 1200, easing: Easing.inOut(Easing.quad), useNativeDriver: true }),
      ])
    );

    floatLoop.start();
    pulseLoop.start();
    glowLoop.start();

    return () => {
      floatLoop.stop();
      pulseLoop.stop();
      glowLoop.stop();
    };
  }, [floatAnim, pulseAnim, glowAnim]);

  const translateY = floatAnim.interpolate({ inputRange: [0, 1], outputRange: [0, -10] });
  const pulseScale = pulseAnim.interpolate({ inputRange: [0, 1], outputRange: [1, 1.08] });
  const glowOpacity = glowAnim.interpolate({ inputRange: [0, 1], outputRange: [0.18, 0.32] });

  return (
    <AnimatedSvg
      width={width}
      height={height}
      viewBox="0 0 320 260"
      style={{ transform: [{ translateY }, { scale: pulseScale }] }}
    >
      <G transform="translate(60 30)">
        {/* Background circles */}
        <Circle cx="100" cy="90" r="90" fill="#1D3A45" opacity="0.25" />
        <Circle cx="120" cy="110" r="90" fill="#2F6570" opacity="0.18" />
        <AnimatedCircle cx="110" cy="100" r="100" fill="#2C9FB7" opacity={glowOpacity as any} />

        {/* Shield */}
        <Path
          d="M100 14 L170 44 C175 46 178 50 178 55 V122 C178 167 136 193 100 214 C64 193 22 167 22 122 V55 C22 50 25 46 30 44 L100 14 Z"
          fill="#2C9FB7"
          stroke="#7AD9E8"
          strokeWidth="4"
          opacity="0.95"
        />

        {/* Cross / Medical plus */}
        <G transform="translate(70 70)">
          <Path d="M30 0 H50 V24 H74 V44 H50 V68 H30 V44 H6 V24 H30 Z" fill="#E8FBFF" opacity="0.95" />
        </G>

        {/* Heart line */}
        <Path
          d="M20 120 C50 120 60 120 75 120 C82 120 86 108 92 108 C98 108 100 126 106 126 C112 126 116 114 124 114 C132 114 134 128 140 128 C146 128 150 118 160 118 C176 118 200 118 220 118"
          stroke="#E8FBFF"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />

        {/* Floating doctor card */}
        <AnimatedG opacity={glowOpacity as any} transform="translate(130 24)">
          <Path d="M0 0 H70 V50 H0 Z" fill="#E8FBFF" opacity="0.95" />
          <Path d="M10 12 H26 V28 H10 Z" fill="#2C9FB7" opacity="0.9" />
          <Path d="M38 12 H58" stroke="#2C9FB7" strokeWidth="4" strokeLinecap="round" />
          <Path d="M38 22 H58" stroke="#2C9FB7" strokeWidth="4" strokeLinecap="round" />
        </AnimatedG>
      </G>
    </AnimatedSvg>
  );
}
