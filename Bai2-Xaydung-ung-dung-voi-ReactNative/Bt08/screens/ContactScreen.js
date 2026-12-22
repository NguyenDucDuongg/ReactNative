
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function ContactScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Liên hệ</Text>
      <Text style={styles.text}>Email: support@travellingapp.com</Text>
      <Text style={styles.text}>Điện thoại: 0123 456 789</Text>
      <Text style={styles.text}>Địa chỉ: Việt Nam</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 25, backgroundColor: '#F3F7F8' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  text: { fontSize: 16, marginBottom: 15, color: '#555' }
});
