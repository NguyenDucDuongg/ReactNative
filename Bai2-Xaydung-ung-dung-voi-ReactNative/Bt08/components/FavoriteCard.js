
import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';

export default function FavoriteCard({ item, onPress, onRemove }) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <Image source={{ uri: item.image }} style={styles.image} />
      <View style={styles.info}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.location}>📍 {item.location}</Text>
      </View>
      <TouchableOpacity onPress={onRemove}>
        <Text style={styles.heart}>❤️</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: 'white',
    padding: 10,
    marginBottom: 12,
    borderRadius: 12,
    alignItems: 'center'
  },
  image: { width: 90, height: 80, borderRadius: 10 },
  info: { flex: 1, marginLeft: 12 },
  name: { fontSize: 17, fontWeight: 'bold' },
  location: { color: '#777', marginTop: 5 },
  heart: { fontSize: 22, padding: 8 }
});
