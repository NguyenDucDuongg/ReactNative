
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

export default function ProductDetail({ product, onAdd, onBack }) {
  if (!product) return null;

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={onBack}>
        <Text style={styles.back}>← Quay lại</Text>
      </TouchableOpacity>

      <View style={styles.imageBox}>
        <Text style={styles.icon}>{product.icon}</Text>
      </View>

      <Text style={styles.name}>{product.name}</Text>
      <Text style={styles.category}>{product.category}</Text>

      <Text style={styles.price}>
        {product.price.toLocaleString('vi-VN')} đ
      </Text>

      <Text style={styles.heading}>Mô tả sản phẩm</Text>
      <Text style={styles.description}>
        {product.description}
      </Text>

      <TouchableOpacity style={styles.button} onPress={onAdd}>
        <Text style={styles.buttonText}>+ Thêm vào giỏ hàng</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    padding: 20,
  },
  back: {
    color: '#2962FF',
    fontSize: 16,
    marginBottom: 20,
  },
  imageBox: {
    height: 230,
    backgroundColor: '#F0F4FF',
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  icon: {
    fontSize: 100,
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#263238',
    marginTop: 20,
  },
  category: {
    color: '#78909C',
    marginTop: 8,
  },
  price: {
    fontSize: 23,
    color: '#2962FF',
    fontWeight: 'bold',
    marginTop: 15,
  },
  heading: {
    fontSize: 17,
    fontWeight: 'bold',
    marginTop: 25,
  },
  description: {
    fontSize: 15,
    color: '#607D8B',
    lineHeight: 23,
    marginTop: 10,
  },
  button: {
    backgroundColor: '#2962FF',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 30,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
