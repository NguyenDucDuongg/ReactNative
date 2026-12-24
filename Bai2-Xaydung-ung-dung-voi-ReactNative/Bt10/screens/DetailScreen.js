
import React from 'react';
import { View, StyleSheet, Alert } from 'react-native';

import ProductDetail from '../components/ProductDetail';
import { useCart } from '../redux/store';

export default function DetailScreen({ route, navigation }) {
  const { product } = route.params;
  const { dispatch } = useCart();

  const handleAdd = () => {
    dispatch({
      type: 'ADD_TO_CART',
      payload: product,
    });

    Alert.alert(
      'Thành công',
      'Đã thêm sản phẩm vào giỏ hàng!'
    );
  };

  return (
    <View style={styles.container}>
      <ProductDetail
        product={product}
        onAdd={handleAdd}
        onBack={() => navigation.goBack()}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
});
