import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Dimensions, Animated } from 'react-native';

const { width, height } = Dimensions.get('window');

const DitheredBackground = ({ pattern = 'halftone', intensity = 30, animated = false }) => {
  const animatedValue = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (animated) {
      console.log('🔥 Starting dithered background animation - SIMPLE APPROACH!');
      // EXACT PWA animation: 0% 0% to 100% 100% with reverse
      const animation = Animated.loop(
        Animated.sequence([
          Animated.timing(animatedValue, {
            toValue: 1,
            duration: 20000, // EXACT PWA - 20 seconds
            useNativeDriver: true,
          }),
          Animated.timing(animatedValue, {
            toValue: 0,
            duration: 20000, // EXACT PWA - 20 seconds
            useNativeDriver: true,
          }),
        ])
      );
      animation.start();
      return () => animation.stop();
    }
  }, [animated]);

  // EXACT PWA specs: tiny dots, 8px spacing
  const createDots = () => {
    const dots = [];
    const dotSize = 2; // TINY like PWA
    const spacing = 8; // EXACT PWA spacing
    const cols = Math.ceil(width / spacing) + 2;
    const rows = Math.ceil(height / spacing) + 2;

    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        const animatedStyle = animated ? {
          transform: [
            {
              translateX: animatedValue.interpolate({
                inputRange: [0, 1],
                outputRange: [0, spacing], // Move one grid unit
              }),
            },
            {
              translateY: animatedValue.interpolate({
                inputRange: [0, 1],
                outputRange: [0, spacing], // Move one grid unit
              }),
            },
          ],
        } : {};

        dots.push(
          <Animated.View
            key={`${row}-${col}`}
            style={[
              styles.dot,
              {
                left: col * spacing - spacing,
                top: row * spacing - spacing,
                width: dotSize,
                height: dotSize,
                borderRadius: dotSize / 2,
                opacity: intensity / 100,
              },
              animatedStyle,
            ]}
          />
        );
      }
    }
    return dots;
  };

  return (
    <View style={styles.container}>
      {pattern === 'halftone' && createDots()}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    pointerEvents: 'none',
  },
  dot: {
    position: 'absolute',
    backgroundColor: '#121212',
  },
});

export default DitheredBackground;
