
import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';

export default function DetailScreen({ route, navigation }) {
  const destination = route.params.destination;

  return (
    <ScrollView style={styles.container}>
      <Image source={{ uri: destination.image }} style={styles.image} />

      <View style={styles.content}>
        <Text style={styles.name}>{destination.name}</Text>
        <Text style={styles.location}>📍 {destination.location}</Text>
        <Text style={styles.description}>{destination.description}</Text>
        <Text style={styles.tip}>Hãy chuẩn bị hành lý và khám phá địa điểm tuyệt vời này nhé!</Text>

        <TouchableOpacity style={styles.button} onPress={navigation.goBack}>
          <Text style={styles.buttonText}>Quay lại</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F3F7F8' },
  image: { width: '100%', height: 280 },
  content: { padding: 20 },
  name: { fontSize: 26, fontWeight: 'bold' },
  location: { color: '#087E8B', marginTop: 10 },
  description: { fontSize: 16, marginTop: 15 },
  tip: { marginTop: 15, color: '#666', lineHeight: 23 },
  button: {
    backgroundColor: '#087E8B',
    padding: 15,
    borderRadius: 10,
    marginTop: 25,
    alignItems: 'center'
  },
  buttonText: { color: 'white', fontWeight: 'bold' }
});
