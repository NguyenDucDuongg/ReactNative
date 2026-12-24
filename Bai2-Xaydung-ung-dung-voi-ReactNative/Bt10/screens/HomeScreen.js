
import React from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import products from '../data/products';
import ProductCard from '../components/ProductCard';
import CartBadge from '../components/CartBadge';
import { useCart } from '../redux/store';

export default function HomeScreen({ navigation }) {
  const { state, dispatch } = useCart();

  const totalQuantity = state.items.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const handleAdd = (product) => {
    dispatch({
      type: 'ADD_TO_CART',
      payload: product,
    });
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>ShoppingApp</Text>
          <Text style={styles.subtitle}>Cửa hàng mua sắm online</Text>
        </View>

        <TouchableOpacity
          onPress={() => navigation.navigate('Cart')}
        >
          <CartBadge count={totalQuantity} />
        </TouchableOpacity>
      </View>

      <Text style={styles.heading}>Sản phẩm nổi bật</Text>

      <FlatList
        data={products}
        keyExtractor={(item) => item.id}
        numColumns={2}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <ProductCard
            product={item}
            onPress={() =>
              navigation.navigate('Detail', { product: item })
            }
            onAdd={() => handleAdd(item)}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FC',
    padding: 12,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 15,
    marginBottom: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#2962FF',
  },
  subtitle: {
    fontSize: 12,
    color: '#78909C',
    marginTop: 4,
  },
  heading: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#263238',
    marginBottom: 10,
  },
});
