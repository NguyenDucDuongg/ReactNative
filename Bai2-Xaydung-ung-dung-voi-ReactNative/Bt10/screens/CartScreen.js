
import React from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';

import CartItem from '../components/CartItem';
import CartSummary from '../components/CartSummary';
import { useCart } from '../redux/store';

export default function CartScreen({ navigation }) {
  const { state, dispatch } = useCart();

  const totalQuantity = state.items.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const totalPrice = state.items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handleCheckout = () => {
    navigation.navigate('Checkout');
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={() => navigation.goBack()}>
        <Text style={styles.back}>← Tiếp tục mua sắm</Text>
      </TouchableOpacity>

      <Text style={styles.title}>Giỏ hàng của bạn</Text>

      {state.items.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyIcon}>🛒</Text>
          <Text style={styles.emptyText}>
            Giỏ hàng đang trống!
          </Text>
        </View>
      ) : (
        <>
          <FlatList
            data={state.items}
            keyExtractor={(item) => item.id}
            showsVerticalScrollIndicator={false}
            renderItem={({ item }) => (
              <CartItem
                item={item}
                onIncrease={() =>
                  dispatch({ type: 'INCREASE', payload: item.id })
                }
                onDecrease={() =>
                  dispatch({ type: 'DECREASE', payload: item.id })
                }
                onRemove={() =>
                  Alert.alert(
                    'Xác nhận',
                    'Bạn có muốn xóa sản phẩm này?',
                    [
                      { text: 'Hủy', style: 'cancel' },
                      {
                        text: 'Xóa',
                        style: 'destructive',
                        onPress: () =>
                          dispatch({
                            type: 'REMOVE',
                            payload: item.id,
                          }),
                      },
                    ]
                  )
                }
              />
            )}
          />

          <CartSummary
            totalQuantity={totalQuantity}
            totalPrice={totalPrice}
            onCheckout={handleCheckout}
          />
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FC',
    padding: 15,
  },
  back: {
    color: '#2962FF',
    fontSize: 15,
    marginBottom: 15,
  },
  title: {
    fontSize: 23,
    fontWeight: 'bold',
    color: '#263238',
    marginBottom: 18,
  },
  empty: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyIcon: {
    fontSize: 65,
  },
  emptyText: {
    fontSize: 17,
    color: '#78909C',
    marginTop: 12,
  },
});
