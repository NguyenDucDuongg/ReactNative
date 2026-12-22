
import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

export default function ProfileInfo() {
  return (
    <View style={styles.container}>
      <Image
        source={{ uri: 'https://i.pravatar.cc/300?img=12' }}
        style={styles.avatar}
      />
      <Text style={styles.name}>Nguyễn Đức Dưỡng</Text>
      <Text style={styles.text}>traveller@example.com</Text>
      <Text style={styles.text}>📍 Việt Nam</Text>
      <Text style={styles.text}>❤️ Sở thích: Du lịch và khám phá</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'white',
    margin: 15,
    padding: 25,
    borderRadius: 15,
    alignItems: 'center'
  },
  avatar: { width: 110, height: 110, borderRadius: 55 },
  name: { fontSize: 22, fontWeight: 'bold', marginTop: 15 },
  text: { color: '#666', marginTop: 10 }
});
