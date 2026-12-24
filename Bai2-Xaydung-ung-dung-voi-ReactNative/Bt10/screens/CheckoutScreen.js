
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';

import { useCart } from '../redux/store';

export default function CheckoutScreen({ navigation }) {
  const { state, dispatch } = useCart();

  const totalQuantity = state.items.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const totalPrice = state.items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handlePayment = () => {
    if (totalQuantity === 0) {
      Alert.alert('Thông báo', 'Giỏ hàng đang trống!');
      return;
    }

    Alert.alert(
      'Thanh toán thành công!',
      'Cảm ơn bạn đã mua hàng.',
      [
        {
          text: 'Hoàn tất',
          onPress: () => {
            dispatch({ type: 'CLEAR' });
            navigation.popToTop();
          },
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.icon}>🛍️</Text>

      <Text style={styles.title}>Xác nhận đơn hàng</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Số lượng sản phẩm</Text>
        <Text style={styles.value}>{totalQuantity}</Text>

        <View style={styles.divider} />

        <Text style={styles.label}>Tổng tiền thanh toán</Text>
        <Text style={styles.price}>
          {totalPrice.toLocaleString('vi-VN')} đ
        </Text>
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={handlePayment}
      >
        <Text style={styles.buttonText}>
          Xác nhận thanh toán
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.back}>Quay lại giỏ hàng</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FC',
    padding: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  icon: {
    fontSize: 75,
    marginBottom: 15,
  },
  title: {
    fontSize: 23,
    fontWeight: 'bold',
    color: '#263238',
    marginBottom: 25,
  },
  card: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    padding: 22,
    borderRadius: 16,
    elevation: 3,
  },
  label: {
    color: '#78909C',
    fontSize: 15,
  },
  value: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 8,
  },
  divider: {
    height: 1,
    backgroundColor: '#EEEEEE',
    marginVertical: 18,
  },
  price: {
    color: '#2962FF',
    fontSize: 23,
    fontWeight: 'bold',
    marginTop: 8,
  },
  button: {
    width: '100%',
    backgroundColor: '#2962FF',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 25,
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 16,
  },
  back: {
    color: '#2962FF',
    marginTop: 20,
    fontSize: 15,
  },
});
