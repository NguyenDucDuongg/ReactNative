
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function AboutScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Về TravellingApp</Text>
      <Text style={styles.text}>
        TravellingApp là ứng dụng giới thiệu các địa điểm du lịch nổi bật
        tại Việt Nam, giúp người dùng khám phá và lưu lại những nơi yêu thích.
      </Text>
      <Text style={styles.version}>Phiên bản 1.0.0</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 25, backgroundColor: '#F3F7F8' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  text: { fontSize: 16, lineHeight: 25, color: '#555' },
  version: { marginTop: 20, color: '#087E8B' }
});
