
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function TravelHeader({ navigation }) {
  return (
    <View style={styles.header}>
      <View>
        <Text style={styles.title}>TRAVELLING</Text>
        <Text style={styles.subtitle}>Khám phá Việt Nam cùng bạn</Text>
      </View>

      <TouchableOpacity onPress={navigation.openDrawer}>
        <Text style={styles.menu}>☰</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    padding: 20,
    paddingTop: 45,
    backgroundColor: '#087E8B',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  title: { color: 'white', fontSize: 23, fontWeight: 'bold' },
  subtitle: { color: 'white', marginTop: 5 },
  menu: { color: 'white', fontSize: 27 }
});
