import React from 'react';
import Svg, { Rect, Path, Circle, SvgProps } from 'react-native-svg';

export function Logo(props: SvgProps) {
  return (
    <Svg width={120} height={120} viewBox="0 0 512 512" fill="none" {...props}>
      <Rect width="512" height="512" rx="128" fill="#275B62" />
      
      {/* Abstract Y shape */}
      <Path
        d="M156 156 L256 256 L356 156"
        stroke="white"
        strokeWidth="64"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M256 256 V380"
        stroke="white"
        strokeWidth="64"
        strokeLinecap="round"
      />
      
      {/* Dot for "Person" or "Focus" */}
      <Circle cx="256" cy="100" r="32" fill="white" />
    </Svg>
  );
}
