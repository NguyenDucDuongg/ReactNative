
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  useWindowDimensions
} from 'react-native';

// COMPONENT THẺ SẢN PHẨM
function ProductCard({ product }) {
  return (
    <View style={styles.productCard}>
      <View style={[styles.productImage, { backgroundColor: product.color }]}>
        <Text style={styles.emoji}>{product.image}</Text>
      </View>

      <View style={styles.productInfo}>
        <Text style={styles.productName}>{product.name}</Text>
        <Text style={styles.description}>{product.description}</Text>
        <Text style={styles.price}>{product.price}</Text>
      </View>

      <View style={styles.tag}>
        <Text style={styles.tagText}>Sản phẩm</Text>
      </View>
    </View>
  );
}

// DỮ LIỆU SẢN PHẨM
const products = [
  {
    id: '1',
    name: 'Tai nghe Bluetooth',
    description: 'Âm thanh chất lượng cao',
    price: '450.000đ',
    image: '🎧',
    color: '#DBEAFE'
  },
  {
    id: '2',
    name: 'Đồng hồ thông minh',
    description: 'Theo dõi hoạt động hằng ngày',
    price: '850.000đ',
    image: '⌚',
    color: '#FCE7F3'
  },
  {
    id: '3',
    name: 'Điện thoại',
    description: 'Thiết kế hiện đại',
    price: '5.500.000đ',
    image: '📱',
    color: '#DCFCE7'
  },
  {
    id: '4',
    name: 'Laptop',
    description: 'Phù hợp học tập và làm việc',
    price: '12.000.000đ',
    image: '💻',
    color: '#FEF3C7'
  },
  {
    id: '5',
    name: 'Máy ảnh',
    description: 'Lưu giữ khoảnh khắc đẹp',
    price: '3.200.000đ',
    image: '📷',
    color: '#EDE9FE'
  },
  {
    id: '6',
    name: 'Loa Bluetooth',
    description: 'Âm thanh sống động',
    price: '650.000đ',
    image: '🔊',
    color: '#FFEDD5'
  }
];

// COMPONENT CHÍNH
export default function App() {
  const { width, height } = useWindowDimensions();

  // Xác định chiều màn hình
  const isLandscape = width > height;

  // Xác định số cột
  let columns = 1;

if (width >= 600) {
  columns = 3;
} else if (width >= 400) {
  columns = 2;
}

  // Tính chiều rộng mỗi thẻ
  const gap = 12;
  const padding = 20;
  const cardWidth =
    (width - padding * 2 - gap * (columns - 1)) / columns;

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.container}
    >
      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.headerIcon}>📱</Text>
        <Text style={styles.title}>SCREEN APP</Text>
        <Text style={styles.subtitle}>
          Nhận diện kích thước màn hình
        </Text>
      </View>

      {/* THÔNG TIN MÀN HÌNH */}
      <View style={styles.infoCard}>
        <Text style={styles.sectionTitle}>
          THÔNG TIN THIẾT BỊ
        </Text>

        <View style={styles.infoRow}>
          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>CHIỀU RỘNG</Text>
            <Text style={styles.infoValue}>{Math.round(width)} px</Text>
          </View>

          <View style={styles.infoItem}>
            <Text style={styles.infoLabel}>CHIỀU CAO</Text>
            <Text style={styles.infoValue}>{Math.round(height)} px</Text>
          </View>
        </View>

        <View style={styles.orientationBox}>
          <Text style={styles.orientationIcon}>
            {isLandscape ? '↔️' : '↕️'}
          </Text>
          <View>
            <Text style={styles.orientationTitle}>
              {isLandscape ? 'Chế độ ngang' : 'Chế độ dọc'}
            </Text>
            <Text style={styles.orientationSub}>
              {isLandscape
                ? 'Landscape Mode'
                : 'Portrait Mode'}
            </Text>
          </View>
        </View>

        <View style={styles.columnInfo}>
          <Text style={styles.columnText}>
            Số cột hiện tại: {columns}
          </Text>
          <Text style={styles.columnText}>
            {width < 500
              ? 'Màn hình hẹp'
              : width < 750
              ? 'Màn hình trung bình'
              : 'Màn hình rộng'}
          </Text>
        </View>
      </View>

      {/* DANH SÁCH SẢN PHẨM */}
      <View style={styles.productHeader}>
        <View>
          <Text style={styles.productHeading}>
            SẢN PHẨM NỔI BẬT
          </Text>
          <Text style={styles.productSub}>
            Khám phá bộ sưu tập của chúng tôi
          </Text>
        </View>

        <Text style={styles.count}>06 ITEMS</Text>
      </View>

      <View style={styles.productList}>
        {products.map((product) => (
          <View
            key={product.id}
            style={{ width: cardWidth }}
          >
            <ProductCard product={product} />
          </View>
        ))}
      </View>

      {/* FOOTER */}
      <View style={styles.footer}>
        <Text style={styles.footerTitle}>SCREEN APP</Text>
        <Text style={styles.footerText}>
          Responsive Design • React Native
        </Text>
        <Text style={styles.footerText}>
          Nguyễn Đức Dưỡng
        </Text>
      </View>
    </ScrollView>
  );
}

// STYLES
const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#F1F5F9'
  },

  container: {
    padding: 20,
    paddingTop: 45,
    paddingBottom: 30
  },

  header: {
    alignItems: 'center',
    marginBottom: 25
  },

  headerIcon: {
    fontSize: 45,
    marginBottom: 8
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1E3A8A',
    letterSpacing: 1
  },

  subtitle: {
    color: '#64748B',
    marginTop: 7,
    fontSize: 14
  },

  infoCard: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 18,
    marginBottom: 28,
    elevation: 3
  },

  sectionTitle: {
    color: '#2563EB',
    fontWeight: 'bold',
    fontSize: 15,
    marginBottom: 18
  },

  infoRow: {
    flexDirection: 'row',
    gap: 12
  },

  infoItem: {
    flex: 1,
    backgroundColor: '#EFF6FF',
    padding: 15,
    borderRadius: 12
  },

  infoLabel: {
    color: '#64748B',
    fontSize: 11,
    fontWeight: 'bold'
  },

  infoValue: {
    color: '#1D4ED8',
    fontSize: 22,
    fontWeight: 'bold',
    marginTop: 8
  },

  orientationBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    padding: 15,
    borderRadius: 12,
    marginTop: 15
  },

  orientationIcon: {
    fontSize: 30,
    marginRight: 15
  },

  orientationTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#334155'
  },

  orientationSub: {
    color: '#94A3B8',
    marginTop: 4
  },

  columnInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    marginTop: 15
  },

  columnText: {
    color: '#2563EB',
    fontSize: 12,
    fontWeight: 'bold'
  },

  productHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 18
  },

  productHeading: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1E293B'
  },

  productSub: {
    color: '#94A3B8',
    fontSize: 12,
    marginTop: 5
  },

  count: {
    color: '#2563EB',
    fontSize: 11,
    fontWeight: 'bold'
  },

  productList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12
  },

  productCard: {
    backgroundColor: 'white',
    borderRadius: 15,
    overflow: 'hidden',
    marginBottom: 2,
    elevation: 2
  },

  productImage: {
    height: 110,
    justifyContent: 'center',
    alignItems: 'center'
  },

  emoji: {
    fontSize: 48
  },

  productInfo: {
    padding: 12
  },

  productName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1E293B'
  },

  description: {
    fontSize: 11,
    color: '#94A3B8',
    marginTop: 6,
    minHeight: 28
  },

  price: {
    color: '#2563EB',
    fontSize: 15,
    fontWeight: 'bold',
    marginTop: 10
  },

  tag: {
    backgroundColor: '#DBEAFE',
    padding: 7,
    alignItems: 'center'
  },

  tagText: {
    fontSize: 10,
    color: '#1D4ED8',
    fontWeight: 'bold'
  },

  footer: {
    alignItems: 'center',
    marginTop: 30,
    padding: 20
  },

  footerTitle: {
    fontWeight: 'bold',
    color: '#2563EB',
    fontSize: 15
  },

  footerText: {
    color: '#94A3B8',
    fontSize: 12,
    marginTop: 6
  }
});
