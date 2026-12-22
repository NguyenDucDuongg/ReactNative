
import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';

export default function DestinationCard({ item, onPress, onFavorite, isFavorite }) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <Image source={{ uri: item.image }} style={styles.image} />

      <TouchableOpacity style={styles.heart} onPress={onFavorite}>
        <Text style={{ fontSize: 22 }}>
          {isFavorite ? '❤️' : '🤍'}
        </Text>
      </TouchableOpacity>

      <View style={styles.info}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.location}>📍 {item.location}</Text>
        <Text style={styles.description}>{item.description}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: 'white',
    borderRadius: 15,
    margin: 10,
    overflow: 'hidden',
    elevation: 3
  },
  image: { width: '100%', height: 170 },
  heart: {
    position: 'absolute',
    right: 15,
    top: 12,
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 7
  },
  info: { padding: 12 },
  name: { fontSize: 19, fontWeight: 'bold' },
  location: { color: '#087E8B', marginTop: 5 },
  description: { color: '#666', marginTop: 5 }
});
