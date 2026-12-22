
import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Animated,
  StyleSheet,
} from 'react-native';

export default function Flashcard({ word }) {
  const [flipped, setFlipped] = useState(false);
  const animatedValue = useRef(new Animated.Value(0)).current;

  const flipCard = () => {
    Animated.timing(animatedValue, {
      toValue: flipped ? 0 : 180,
      duration: 500,
      useNativeDriver: true,
    }).start();

    setFlipped(!flipped);
  };

  const frontInterpolate = animatedValue.interpolate({
    inputRange: [0, 180],
    outputRange: ['0deg', '180deg'],
  });

  const backInterpolate = animatedValue.interpolate({
    inputRange: [0, 180],
    outputRange: ['180deg', '360deg'],
  });

  const frontStyle = {
    transform: [{ rotateY: frontInterpolate }],
  };

  const backStyle = {
    transform: [{ rotateY: backInterpolate }],
  };

  return (
    <TouchableOpacity
      activeOpacity={1}
      onPress={flipCard}
      style={styles.container}
    >
      <Animated.View style={[styles.card, frontStyle]}>
        <Text style={styles.label}>ENGLISH WORD</Text>
        <Text style={styles.word}>{word.english}</Text>
        <Text style={styles.hint}>Nhấn vào thẻ để xem nghĩa</Text>
        <Text style={styles.icon}>🔄</Text>
      </Animated.View>

      <Animated.View style={[styles.card, styles.back, backStyle]}>
        <Text style={styles.label}>NGHĨA TIẾNG VIỆT</Text>
        <Text style={styles.word}>{word.vietnamese}</Text>
        <Text style={styles.example}>{word.example}</Text>
        <Text style={styles.hint}>Nhấn vào thẻ để quay lại</Text>
      </Animated.View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 300,
    marginVertical: 25,
  },
  card: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    backgroundColor: '#2962FF',
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 25,
    backfaceVisibility: 'hidden',
    elevation: 8,
  },
  back: {
    backgroundColor: '#00BFA5',
  },
  label: {
    color: '#FFFFFF',
    fontSize: 13,
    letterSpacing: 2,
    fontWeight: 'bold',
  },
  word: {
    color: '#FFFFFF',
    fontSize: 36,
    fontWeight: 'bold',
    marginVertical: 25,
    textAlign: 'center',
  },
  hint: {
    color: '#E3F2FD',
    fontSize: 13,
  },
  example: {
    color: '#FFFFFF',
    fontSize: 15,
    textAlign: 'center',
    marginBottom: 20,
  },
  icon: {
    fontSize: 24,
    marginTop: 15,
  },
});
