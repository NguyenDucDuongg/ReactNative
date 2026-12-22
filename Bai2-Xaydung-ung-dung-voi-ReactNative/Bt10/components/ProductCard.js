
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

export default function ProductCard({ product, onPress, onAdd }) {
  return (
    <View style={styles.card}>
      <TouchableOpacity
        onPress={onPress}
        activeOpacity={0.8}
      >
        <View style={styles.imageBox}>
          <Text style={styles.icon}>{product.icon}</Text>
        </View>

        <Text style={styles.name}>{product.name}</Text>
        <Text style={styles.category}>{product.category}</Text>

        <Text style={styles.price}>
          {product.price.toLocaleString('vi-VN')} đ
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.button}
        onPress={onAdd}
      >
        <Text style={styles.buttonText}>+ Thêm vào giỏ</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    padding: 12,
    margin: 6,
    borderRadius: 16,
    elevation: 3,
  },
  imageBox: {
    height: 110,
    backgroundColor: '#F0F4FF',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  icon: {
    fontSize: 55,
  },
  name: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#263238',
    marginTop: 10,
  },
  category: {
    fontSize: 12,
    color: '#78909C',
    marginTop: 4,
  },
  price: {
    fontSize: 15,
    color: '#2962FF',
    fontWeight: 'bold',
    marginTop: 8,
  },
  button: {
    backgroundColor: '#2962FF',
    padding: 10,
    borderRadius: 10,
    marginTop: 12,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
});
