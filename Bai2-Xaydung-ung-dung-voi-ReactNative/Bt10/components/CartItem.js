
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

export default function CartItem({
  item,
  onIncrease,
  onDecrease,
  onRemove,
}) {
  return (
    <View style={styles.card}>
      <View style={styles.info}>
        <Text style={styles.icon}>{item.icon}</Text>

        <View style={styles.details}>
          <Text style={styles.name}>{item.name}</Text>
          <Text style={styles.price}>
            {item.price.toLocaleString('vi-VN')} đ
          </Text>

          <View style={styles.quantityRow}>
            <TouchableOpacity
              style={styles.quantityButton}
              onPress={onDecrease}
            >
              <Text style={styles.quantityText}>−</Text>
            </TouchableOpacity>

            <Text style={styles.quantity}>{item.quantity}</Text>

            <TouchableOpacity
              style={styles.quantityButton}
              onPress={onIncrease}
            >
              <Text style={styles.quantityText}>+</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      <TouchableOpacity onPress={onRemove}>
        <Text style={styles.remove}>Xóa</Text>
      </TouchableOpacity>

      <Text style={styles.subtotal}>
        Thành tiền: {(item.price * item.quantity).toLocaleString('vi-VN')} đ
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    padding: 15,
    marginBottom: 12,
    borderRadius: 14,
    elevation: 2,
  },
  info: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  icon: {
    fontSize: 42,
    marginRight: 15,
  },
  details: {
    flex: 1,
  },
  name: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#263238',
  },
  price: {
    color: '#2962FF',
    marginTop: 5,
  },
  quantityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
  },
  quantityButton: {
    backgroundColor: '#E8EEFF',
    width: 30,
    height: 30,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  quantityText: {
    fontSize: 20,
    color: '#2962FF',
    fontWeight: 'bold',
  },
  quantity: {
    marginHorizontal: 15,
    fontSize: 16,
    fontWeight: 'bold',
  },
  remove: {
    color: '#E53935',
    textAlign: 'right',
    marginTop: 8,
  },
  subtotal: {
    textAlign: 'right',
    fontWeight: 'bold',
    marginTop: 10,
    color: '#263238',
  },
});
