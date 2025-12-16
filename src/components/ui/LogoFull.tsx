import React from 'react';
import Svg, { Circle, G, Path, Rect, SvgProps, Text as SvgText } from 'react-native-svg';

export function LogoFull(props: SvgProps) {
  return (
    <Svg viewBox="0 0 1300 400" fill="none" {...props}>
      <G transform="translate(50, 50)">
        <G transform="scale(0.5859)">
          <Rect width="512" height="512" rx="128" fill="#275B62" />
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
          <Circle cx="256" cy="100" r="32" fill="white" />
        </G>
        
        <SvgText
          x="350"
          y="215"
          fill={props.color || "#275B62"}
          fontFamily="PlayfairDisplay_700Bold"
          fontWeight="bold"
          fontSize="180"
          letterSpacing="-2"
        >
          YoCover
        </SvgText>
      </G>
    </Svg>
  );
}
