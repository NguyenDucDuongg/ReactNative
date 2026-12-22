
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import { CartProvider } from './redux/store';
import { useCart } from './redux/store';

import HomeScreen from './screens/HomeScreen';
import DetailScreen from './screens/DetailScreen';
import CartScreen from './screens/CartScreen';
import CheckoutScreen from './screens/CheckoutScreen';

function AppContent() {
  const [screen, setScreen] = React.useState('Home');
  const [selectedProduct, setSelectedProduct] = React.useState(null);
  const { state } = useCart();

  const totalQuantity = state.items.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const navigation = {
    navigate: (name, params) => {
      if (name === 'Detail') {
        setSelectedProduct(params.product);
      }
      setScreen(name);
    },
    goBack: () => {
      if (screen === 'Checkout') {
        setScreen('Cart');
      } else {
        setScreen('Home');
      }
    },
    popToTop: () => {
      setScreen('Home');
      setSelectedProduct(null);
    },
  };

  return (
    <View style={styles.container}>
      {screen === 'Home' && (
        <HomeScreen navigation={navigation} />
      )}

      {screen === 'Detail' && (
        <DetailScreen
          navigation={navigation}
          route={{ params: { product: selectedProduct } }}
        />
      )}

      {screen === 'Cart' && (
        <CartScreen navigation={navigation} />
      )}

      {screen === 'Checkout' && (
        <CheckoutScreen navigation={navigation} />
      )}

      {screen !== 'Home' && (
        <View style={styles.bottom}>
          <TouchableOpacity onPress={() => setScreen('Home')}>
            <Text style={styles.menu}>🏠 Trang chủ</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => setScreen('Cart')}>
            <Text style={styles.menu}>
              🛒 Giỏ hàng ({totalQuantity})
            </Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

export default function App() {
  return (
    <CartProvider>
      <AppContent />
    </CartProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 35,
    backgroundColor: '#F5F7FC',
  },
  bottom: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: 13,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#EEEEEE',
  },
  menu: {
    color: '#2962FF',
    fontWeight: 'bold',
    fontSize: 14,
  },
});
