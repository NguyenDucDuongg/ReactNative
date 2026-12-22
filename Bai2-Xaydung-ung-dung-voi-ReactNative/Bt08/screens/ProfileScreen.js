
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import ProfileInfo from '../components/ProfileInfo';

export default function ProfileScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Thông tin cá nhân</Text>
      <ProfileInfo />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F3F7F8' },
  title: { fontSize: 23, fontWeight: 'bold', margin: 20, marginTop: 40 }
});
