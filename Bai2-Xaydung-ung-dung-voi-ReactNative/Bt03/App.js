
import React, { useState } from 'react';
import {
  View, Text, Image, FlatList, TextInput,
  TouchableOpacity, StyleSheet, SafeAreaView,
  ScrollView, StatusBar
} from 'react-native';

const products = [
  {
    id: '1',
    name: 'iPhone 16',
    price: 22990000,
    category: 'Điện thoại',
    description: 'Camera sắc nét, hiệu năng mạnh mẽ.',
    image: 'https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=500'
  },
  {
    id: '2',
    name: 'MacBook Air M3',
    price: 26990000,
    category: 'Laptop',
    description: 'Mỏng nhẹ, pin lâu, hiệu năng tốt.',
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500'
  },
  {
    id: '3',
    name: 'AirPods Pro 2',
    price: 6990000,
    category: 'Tai nghe',
    description: 'Âm thanh sống động, chống ồn.',
    image: 'https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=500'
  },
  {
    id: '4',
    name: 'Sony WH-1000XM5',
    price: 7490000,
    category: 'Tai nghe',
    description: 'Tai nghe cao cấp, âm thanh rõ nét.',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500'
  },
  {
    id: '5',
    name: 'Apple Watch',
    price: 7990000,
    category: 'Đồng hồ',
    description: 'Theo dõi sức khỏe và vận động.',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500'
  },
  {
    id: '6',
    name: 'Canon Camera',
    price: 15500000,
    category: 'Máy ảnh',
    description: 'Ghi lại những khoảnh khắc đẹp.',
    image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500'
  }
];

const categories = [
  'Tất cả', 'Điện thoại', 'Laptop',
  'Tai nghe', 'Đồng hồ', 'Máy ảnh'
];

const formatPrice = price =>
  price.toLocaleString('vi-VN') + 'đ';

// Thẻ sản phẩm
function ProductCard({ item, onAdd, onFavorite, favorite }) {
  return (
    <View style={styles.card}>
      <Image source={{ uri: item.image }} style={styles.image} />

      <TouchableOpacity
        style={styles.heart}
        onPress={() => onFavorite(item.id)}
      >
        <Text style={{ fontSize: 21 }}>
          {favorite ? '❤️' : '♡'}
        </Text>
      </TouchableOpacity>

      <View style={styles.info}>
        <Text style={styles.category}>{item.category}</Text>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.description}>{item.description}</Text>

        <View style={styles.bottom}>
          <Text style={styles.price}>
            {formatPrice(item.price)}
          </Text>

          <TouchableOpacity
            style={styles.addButton}
            onPress={() => onAdd(item.id)}
          >
            <Text style={styles.addText}>+</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

// Danh sách sản phẩm
function ProductList({ data, favorites, toggleFavorite, addToCart }) {
  return (
    <FlatList
      data={data}
      keyExtractor={item => item.id}
      numColumns={2}
      scrollEnabled={false}
      columnWrapperStyle={styles.row}
      contentContainerStyle={{ paddingBottom: 15 }}
      renderItem={({ item }) => (
        <ProductCard
          item={item}
          favorite={favorites.includes(item.id)}
          onFavorite={toggleFavorite}
          onAdd={addToCart}
        />
      )}
      ListEmptyComponent={
        <Text style={styles.empty}>Chưa có sản phẩm nào.</Text>
      }
    />
  );
}

// Nút danh mục
function CategoryButtons({ selected, onSelect }) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={styles.categoryList}
    >
      {categories.map(category => (
        <TouchableOpacity
          key={category}
          onPress={() => onSelect(category)}
          style={[
            styles.categoryButton,
            selected === category && styles.categoryActive
          ]}
        >
          <Text style={[
            styles.categoryText,
            selected === category && styles.categoryTextActive
          ]}>
            {category}
          </Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

export default function App() {
  const [screen, setScreen] = useState('Trang chủ');
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState('Tất cả');
  const [favorites, setFavorites] = useState([]);
  const [cart, setCart] = useState({});

  // Thêm hoặc bỏ yêu thích
  const toggleFavorite = id => {
    setFavorites(old =>
      old.includes(id)
        ? old.filter(item => item !== id)
        : [...old, id]
    );
  };

  // Thêm sản phẩm vào giỏ
  const addToCart = id => {
    setCart(old => ({
      ...old,
      [id]: (old[id] || 0) + 1
    }));
  };

  // Tăng giảm số lượng
  const changeQuantity = (id, amount) => {
    setCart(old => {
      const next = { ...old };
      const quantity = (next[id] || 0) + amount;

      if (quantity <= 0) {
        delete next[id];
      } else {
        next[id] = quantity;
      }

      return next;
    });
  };

  const cartItems = products.filter(item => cart[item.id] > 0);
  const cartCount = Object.values(cart).reduce(
    (sum, quantity) => sum + quantity, 0
  );

  const filteredProducts = products.filter(item => {
    const matchName = item.name.toLowerCase()
      .includes(search.toLowerCase());
    const matchCategory =
      selected === 'Tất cả' || item.category === selected;

    return matchName && matchCategory;
  });

  const renderProducts = data => (
    <ProductList
      data={data}
      favorites={favorites}
      toggleFavorite={toggleFavorite}
      addToCart={addToCart}
    />
  );

  // Trang chủ
  const renderHome = () => (
    <>
      <View style={styles.searchBox}>
        <Text style={styles.searchIcon}>⌕</Text>
        <TextInput
          style={styles.searchInput}
          placeholder="Tìm kiếm sản phẩm..."
          value={search}
          onChangeText={setSearch}
        />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.banner}>
          <Text style={styles.hot}>TECHZONE SPECIAL</Text>
          <Text style={styles.bannerTitle}>Công nghệ mới</Text>
          <Text style={styles.bannerDesc}>
            Khám phá thiết bị dành cho bạn.
          </Text>
          <Text style={styles.bannerIcon}>💻</Text>
        </View>

        <Text style={styles.sectionTitle}>Danh mục nổi bật</Text>
        <CategoryButtons
          selected={selected}
          onSelect={setSelected}
        />

        <Text style={styles.sectionTitle}>Sản phẩm nổi bật</Text>
        {renderProducts(filteredProducts)}
      </ScrollView>
    </>
  );

  // Trang danh mục
  const renderCategories = () => (
    <ScrollView>
      <Text style={styles.sectionTitle}>Khám phá danh mục</Text>
      <CategoryButtons
        selected={selected}
        onSelect={setSelected}
      />
      <Text style={styles.sectionTitle}>
        {selected === 'Tất cả' ? 'Tất cả sản phẩm' : selected}
      </Text>
      {renderProducts(
        selected === 'Tất cả'
          ? products
          : products.filter(item => item.category === selected)
      )}
    </ScrollView>
  );

  // Trang yêu thích
  const renderFavorites = () => {
    const favoriteProducts = products.filter(
      item => favorites.includes(item.id)
    );

    return (
      <ScrollView>
        <Text style={styles.sectionTitle}>Sản phẩm yêu thích ❤️</Text>
        {renderProducts(favoriteProducts)}
      </ScrollView>
    );
  };

  // Trang giỏ hàng
  const renderCart = () => {
    const total = cartItems.reduce(
      (sum, item) => sum + item.price * cart[item.id], 0
    );

    return (
      <ScrollView>
        <Text style={styles.sectionTitle}>Giỏ hàng của bạn 🛒</Text>

        {cartItems.length === 0 ? (
          <Text style={styles.empty}>
            Giỏ hàng đang trống. Hãy chọn sản phẩm nhé!
          </Text>
        ) : (
          <>
            {cartItems.map(item => (
              <View style={styles.cartItem} key={item.id}>
                <Image
                  source={{ uri: item.image }}
                  style={styles.cartImage}
                />

                <View style={{ flex: 1 }}>
                  <Text style={styles.name}>{item.name}</Text>
                  <Text style={styles.price}>
                    {formatPrice(item.price)}
                  </Text>

                  <View style={styles.quantityRow}>
                    <TouchableOpacity
                      style={styles.quantityButton}
                      onPress={() => changeQuantity(item.id, -1)}
                    >
                      <Text>-</Text>
                    </TouchableOpacity>

                    <Text style={styles.quantity}>
                      {cart[item.id]}
                    </Text>

                    <TouchableOpacity
                      style={styles.quantityButton}
                      onPress={() => changeQuantity(item.id, 1)}
                    >
                      <Text>+</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                      onPress={() => changeQuantity(item.id, -cart[item.id])}
                    >
                      <Text style={styles.deleteText}>Xóa</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            ))}

            <View style={styles.totalBox}>
              <Text style={styles.totalText}>Tổng tiền:</Text>
              <Text style={styles.totalPrice}>
                {formatPrice(total)}
              </Text>
            </View>

            <TouchableOpacity
              style={styles.checkoutButton}
              onPress={() => alert('Đây là chức năng minh họa. Chưa có thanh toán thật.')}
            >
              <Text style={styles.checkoutText}>Đặt hàng</Text>
            </TouchableOpacity>
          </>
        )}
      </ScrollView>
    );
  };

  // Trang tài khoản
  const renderAccount = () => (
    <View style={styles.account}>
      <Text style={styles.avatar}>👤</Text>
      <Text style={styles.accountName}>Khách hàng TechZone</Text>
      <Text style={styles.accountEmail}>user@example.com</Text>

      {['Thông tin cá nhân', 'Đơn hàng của tôi',
        'Địa chỉ giao hàng', 'Cài đặt'].map(item => (
        <TouchableOpacity
          key={item}
          style={styles.accountOption}
          onPress={() => alert(item + ' - Chức năng minh họa')}
        >
          <Text style={styles.accountOptionText}>{item}</Text>
          <Text style={styles.arrow}>›</Text>
        </TouchableOpacity>
      ))}
    </View>
  );

  const renderScreen = () => {
    switch (screen) {
      case 'Danh mục': return renderCategories();
      case 'Yêu thích': return renderFavorites();
      case 'Giỏ hàng': return renderCart();
      case 'Tài khoản': return renderAccount();
      default: return renderHome();
    }
  };

  const tabs = [
    ['⌂', 'Trang chủ'],
    ['▦', 'Danh mục'],
    ['♡', 'Yêu thích'],
    ['🛒', 'Giỏ hàng'],
    ['♙', 'Tài khoản']
  ];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.header}>
        <View>
          <Text style={styles.logo}>
            Tech<Text style={{ color: '#6652E8' }}>Zone</Text>
          </Text>
          <Text style={styles.tagline}>
            Công nghệ trong tầm tay bạn
          </Text>
        </View>
        <Text style={styles.headerIcon}>✦</Text>
      </View>

      <View style={{ flex: 1 }}>
        {renderScreen()}
      </View>

      <View style={styles.footer}>
        {tabs.map(([icon, name]) => (
          <TouchableOpacity
            key={name}
            style={styles.tab}
            onPress={() => {
              setScreen(name);
              setSearch('');
            }}
          >
            <View>
              <Text style={[
                styles.tabIcon,
                screen === name && styles.activeTab
              ]}>
                {icon}
              </Text>
              {name === 'Giỏ hàng' && cartCount > 0 && (
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>{cartCount}</Text>
                </View>
              )}
            </View>

            <Text style={[
              styles.tabText,
              screen === name && styles.activeTab
            ]}>
              {name}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F7F7FC' },
  header: {
    padding: 15, flexDirection: 'row',
    justifyContent: 'space-between', alignItems: 'center'
  },
  logo: { fontSize: 27, fontWeight: 'bold', color: '#17152F' },
  tagline: { fontSize: 12, color: '#777', marginTop: 3 },
  headerIcon: { fontSize: 25, color: '#6652E8' },
  searchBox: {
    marginHorizontal: 16, marginBottom: 15,
    backgroundColor: '#EBEBF5', borderRadius: 25,
    height: 45, flexDirection: 'row',
    alignItems: 'center', paddingHorizontal: 15
  },
  searchIcon: { fontSize: 25 },
  searchInput: { flex: 1, marginLeft: 8 },
  banner: {
    marginHorizontal: 16, marginBottom: 20,
    backgroundColor: '#17152F', borderRadius: 18,
    padding: 20
  },
  hot: { color: '#BDB0FF', fontSize: 11, fontWeight: 'bold' },
  bannerTitle: {
    color: 'white', fontSize: 24,
    fontWeight: 'bold', marginTop: 10
  },
  bannerDesc: { color: '#DDD', fontSize: 13, marginTop: 5 },
  bannerIcon: {
    position: 'absolute', right: 18, top: 30, fontSize: 60
  },
  sectionTitle: {
    fontSize: 18, fontWeight: 'bold',
    color: '#202039', marginHorizontal: 16,
    marginTop: 12, marginBottom: 12
  },
  categoryList: { paddingLeft: 14, marginBottom: 12 },
  categoryButton: {
    paddingHorizontal: 15, paddingVertical: 10,
    backgroundColor: 'white', borderRadius: 22,
    marginRight: 8, borderWidth: 1, borderColor: '#E8E7F1'
  },
  categoryActive: { backgroundColor: '#6652E8', borderColor: '#6652E8' },
  categoryText: { color: '#666', fontSize: 12 },
  categoryTextActive: { color: 'white', fontWeight: 'bold' },
  row: { justifyContent: 'space-between', paddingHorizontal: 14 },
  card: {
    width: '48%', backgroundColor: 'white',
    borderRadius: 15, marginBottom: 14,
    overflow: 'hidden', elevation: 2
  },
  image: { width: '100%', height: 125 },
  heart: {
    position: 'absolute', right: 8, top: 8,
    backgroundColor: 'white', borderRadius: 20,
    width: 34, height: 34, alignItems: 'center',
    justifyContent: 'center'
  },
  info: { padding: 10 },
  category: { fontSize: 10, color: '#6652E8', fontWeight: 'bold' },
  name: { fontSize: 14, fontWeight: 'bold', color: '#222', marginTop: 5 },
  description: { fontSize: 11, color: '#888', marginTop: 5, minHeight: 30 },
  bottom: {
    flexDirection: 'row', justifyContent: 'space-between',
    alignItems: 'center', marginTop: 10
  },
  price: { color: '#E74755', fontWeight: 'bold', fontSize: 12 },
  addButton: {
    width: 28, height: 28, borderRadius: 14,
    backgroundColor: '#EFEDFF', alignItems: 'center',
    justifyContent: 'center'
  },
  addText: { color: '#6652E8', fontSize: 22 },
  empty: { textAlign: 'center', color: '#888', padding: 35 },
  footer: {
    flexDirection: 'row', backgroundColor: 'white',
    paddingVertical: 9, borderTopWidth: 1,
    borderTopColor: '#EEEEF5', justifyContent: 'space-around'
  },
  tab: { alignItems: 'center', flex: 1 },
  tabIcon: { fontSize: 20, color: '#777' },
  tabText: { fontSize: 10, color: '#777', marginTop: 3 },
  activeTab: { color: '#6652E8', fontWeight: 'bold' },
  badge: {
    position: 'absolute', top: -5, right: -12,
    backgroundColor: 'red', borderRadius: 10,
    minWidth: 17, height: 17, alignItems: 'center',
    justifyContent: 'center'
  },
  badgeText: { color: 'white', fontSize: 10 },
  cartItem: {
    flexDirection: 'row', backgroundColor: 'white',
    marginHorizontal: 15, marginBottom: 12,
    padding: 10, borderRadius: 12, alignItems: 'center'
  },
  cartImage: { width: 85, height: 85, borderRadius: 10, marginRight: 12 },
  quantityRow: {
    flexDirection: 'row', alignItems: 'center', marginTop: 10, gap: 12
  },
  quantityButton: {
    width: 27, height: 27, backgroundColor: '#EFEDFF',
    borderRadius: 8, alignItems: 'center', justifyContent: 'center'
  },
  quantity: { fontWeight: 'bold' },
  deleteText: { color: '#E74755', fontSize: 12 },
  totalBox: {
    margin: 16, padding: 15, backgroundColor: 'white',
    borderRadius: 12, flexDirection: 'row',
    justifyContent: 'space-between'
  },
  totalText: { fontWeight: 'bold', fontSize: 16 },
  totalPrice: { color: '#E74755', fontWeight: 'bold', fontSize: 16 },
  checkoutButton: {
    backgroundColor: '#6652E8', marginHorizontal: 16,
    padding: 14, borderRadius: 12, alignItems: 'center'
  },
  checkoutText: { color: 'white', fontWeight: 'bold' },
  account: { padding: 20 },
  avatar: { fontSize: 65, textAlign: 'center', marginTop: 20 },
  accountName: {
    textAlign: 'center', fontSize: 20,
    fontWeight: 'bold', marginTop: 10
  },
  accountEmail: {
    textAlign: 'center', color: '#888', marginBottom: 25
  },
  accountOption: {
    flexDirection: 'row', justifyContent: 'space-between',
    backgroundColor: 'white', padding: 17,
    borderRadius: 12, marginBottom: 10
  },
  accountOptionText: { color: '#333', fontSize: 14 },
  arrow: { fontSize: 20, color: '#6652E8' }
});
