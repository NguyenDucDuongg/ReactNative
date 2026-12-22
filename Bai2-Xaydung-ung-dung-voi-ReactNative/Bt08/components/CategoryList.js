
import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';

export default function CategoryList({ selected, onSelect }) {
  const categories = ['Tất cả', 'Biển', 'Núi', 'Thành phố', 'Văn hóa'];

  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false}>
      <View style={styles.container}>
        {categories.map(item => (
          <TouchableOpacity
            key={item}
            style={[styles.item, selected === item && styles.active]}
            onPress={() => onSelect(item)}
          >
            <Text style={{ color: selected === item ? 'white' : '#333' }}>
              {item}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexDirection: 'row', padding: 12 },
  item: {
    padding: 12,
    backgroundColor: '#eee',
    borderRadius: 20,
    marginRight: 8
  },
  active: { backgroundColor: '#087E8B' }
});
