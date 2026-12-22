
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

export default function CartSummary({ totalQuantity, totalPrice, onCheckout }) {
  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <Text style={styles.label}>Tổng số lượng:</Text>
        <Text style={styles.value}>{totalQuantity} sản phẩm</Text>
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>Tổng thanh toán:</Text>
        <Text style={styles.price}>
          {totalPrice.toLocaleString('vi-VN')} đ
        </Text>
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={onCheckout}
        disabled={totalQuantity === 0}
      >
        <Text style={styles.buttonText}>Tiến hành thanh toán</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 15,
    elevation: 3,
    marginTop: 15,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  label: {
    fontSize: 15,
    color: '#455A64',
  },
  value: {
    fontWeight: 'bold',
    color: '#263238',
  },
  price: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#2962FF',
  },
  button: {
    backgroundColor: '#2962FF',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 8,
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 15,
  },
});
