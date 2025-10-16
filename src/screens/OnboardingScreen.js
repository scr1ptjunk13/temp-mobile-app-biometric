import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions, Animated } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Lock } from 'lucide-react-native';
import DitheredBackground from '../components/DitheredBackground';

const { width, height } = Dimensions.get('window');

const OnboardingScreen = () => {
  const navigation = useNavigation();
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const opacityAnim = useRef(new Animated.Value(0.5)).current;

  useEffect(() => {
    // Create pulsing animation for the lock icon border
    const pulseAnimation = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.2,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
      ])
    );

    const opacityAnimation = Animated.loop(
      Animated.sequence([
        Animated.timing(opacityAnim, {
          toValue: 0,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(opacityAnim, {
          toValue: 0.5,
          duration: 1000,
          useNativeDriver: true,
        }),
      ])
    );

    pulseAnimation.start();
    opacityAnimation.start();

    return () => {
      pulseAnimation.stop();
      opacityAnimation.stop();
    };
  }, []);

  // Create halftone dots for lock circle overlay (like PWA)
  const createHalftoneDots = () => {
    const dots = [];
    const dotSize = 2; // 1px * 2 for visibility
    const spacing = 6; // EXACT PWA halftone-overlay: 6px 6px
    const circleSize = 120;
    const radius = circleSize / 2;
    const centerX = radius;
    const centerY = radius;
    
    const cols = Math.ceil(circleSize / spacing);
    const rows = Math.ceil(circleSize / spacing);

    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        const x = col * spacing;
        const y = row * spacing;
        
        // Only show dots inside the circle
        const distanceFromCenter = Math.sqrt(
          Math.pow(x - centerX, 2) + Math.pow(y - centerY, 2)
        );
        
        if (distanceFromCenter <= radius - 10) { // Inside circle with margin
          dots.push(
            <View
              key={`halftone-${row}-${col}`}
              style={[
                styles.halftoneDot,
                {
                  left: x,
                  top: y,
                  width: dotSize,
                  height: dotSize,
                  borderRadius: dotSize / 2,
                },
              ]}
            />
          );
        }
      }
    }
    return dots;
  };

  return (
    <View style={styles.container}>
      {/* Halftone Dotted Background - ANIMATED like PWA */}
      {/* <DitheredBackground pattern="halftone" intensity={30} animated={true} /> */}
      
      <View style={styles.content}>
        {/* Lock Icon with Pulsing Border */}
        <View style={styles.iconContainer}>
          <View style={styles.lockIconWrapper}>
            {/* Lock Icon - EXACT same as PWA (lucide-react Lock) */}
            <View style={styles.lockIcon}>
              <Lock size={64} color="#121212" />
              {/* Halftone overlay - dots inside circle like PWA */}
              {/* <View style={styles.halftoneOverlay}>
                {createHalftoneDots()}
              </View> */}
            </View>
            
            {/* Pulsing Border */}
            <Animated.View 
              style={[
                styles.pulsingBorder,
                {
                  transform: [{ scale: pulseAnim }],
                  opacity: opacityAnim,
                }
              ]} 
            />
          </View>
        </View>

        {/* Title and Subtitle */}
        <View style={styles.textContainer}>
          <Text style={styles.title}>ProveYourself</Text>
          <Text style={styles.subtitle}>
            Zero-Knowledge Biometric Authentication
          </Text>
        </View>

        {/* Description */}
        <View style={styles.descriptionContainer}>
          <Text style={styles.description}>
            Your biometric data never leaves your device.
          </Text>
          <Text style={styles.description}>
            Prove your identity without revealing who you are.
          </Text>
        </View>

        {/* Action Buttons */}
        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={styles.primaryButton}
            onPress={() => navigation.navigate('Register')}
          >
            <Text style={styles.primaryButtonText}>Get Started</Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={styles.secondaryButton}
            onPress={() => navigation.navigate('Auth')}
          >
            <Text style={styles.secondaryButtonText}>Skip to Demo</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff', // Light background like PWA
    position: 'relative',
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
    zIndex: 10,
    maxWidth: 400,
    alignSelf: 'center',
    width: '100%',
  },
  iconContainer: {
    marginBottom: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  lockIconWrapper: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  lockIcon: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 2,
    borderColor: '#121212', // --primary: 0 0% 7% = #121212
    backgroundColor: '#ffffff', // --background: 0 0% 100%
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2,
    padding: 32, // p-8 = 32px
  },
  pulsingBorder: {
    position: 'absolute',
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 2,
    borderColor: '#00E68C', // --accent: 152 100% 56% = #00E68C
    backgroundColor: 'transparent',
  },
  textContainer: {
    alignItems: 'center',
    marginBottom: 32,
    gap: 16,
  },
  title: {
    fontSize: 36, // text-4xl = 36px in Tailwind
    fontWeight: 'bold',
    color: '#121212', // --foreground: 0 0% 7% = #121212
    textAlign: 'center',
    fontFamily: 'System', // Inter equivalent - clean sans-serif like your image
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 20, // text-xl = 20px
    color: '#8C8C8C', // --muted-foreground: 0 0% 55% = #8C8C8C
    textAlign: 'center',
    maxWidth: 320,
    lineHeight: 28,
    fontFamily: 'System', // Inter equivalent
    fontWeight: '400',
  },
  descriptionContainer: {
    alignItems: 'center',
    marginBottom: 48,
    maxWidth: 280,
  },
  description: {
    fontSize: 14, // text-sm = 14px
    color: '#8C8C8C', // --muted-foreground: 0 0% 55%
    textAlign: 'center',
    marginBottom: 8,
    lineHeight: 20,
    fontFamily: 'System',
    fontWeight: '400',
  },
  buttonContainer: {
    width: '100%',
    maxWidth: 300,
    gap: 12,
  },
  primaryButton: {
    backgroundColor: '#121212', // --primary: 0 0% 7%
    borderRadius: 8, // --radius: 0.5rem
    paddingVertical: 16, // size="lg" padding
    alignItems: 'center',
  },
  primaryButtonText: {
    color: '#ffffff', // --primary-foreground: 0 0% 100%
    fontSize: 16,
    fontWeight: '600',
    fontFamily: 'System',
  },
  secondaryButton: {
    backgroundColor: 'transparent', // variant="ghost"
    paddingVertical: 12, // size="sm" padding
    alignItems: 'center',
  },
  secondaryButtonText: {
    color: '#8C8C8C', // --muted-foreground: 0 0% 55%
    fontSize: 14, // size="sm" text
    fontFamily: 'System',
    fontWeight: '400',
  },
  halftoneOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    pointerEvents: 'none',
  },
  halftoneDot: {
    position: 'absolute',
    backgroundColor: '#121212',
    opacity: 0.15, // EXACT PWA halftone-overlay opacity
  },
});

export default OnboardingScreen;
