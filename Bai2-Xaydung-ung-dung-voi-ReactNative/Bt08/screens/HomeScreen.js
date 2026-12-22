
import React, { useState, useContext } from 'react';
import {
  View, Text, FlatList, ImageBackground,
  StyleSheet, ScrollView
} from 'react-native';

import TravelHeader from '../components/TravelHeader';
import DestinationCard from '../components/DestinationCard';
import CategoryList from '../components/CategoryList';
import { FavoriteContext } from '../context/FavoriteContext';

const destinations = [
  {
    id: '1', name: 'Đà Lạt', location: 'Lâm Đồng',
    category: 'Núi', description: 'Thành phố ngàn hoa.',
    image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba'
  },
  {
    id: '2', name: 'Nha Trang', location: 'Khánh Hòa',
    category: 'Biển', description: 'Biển xanh và cát trắng.',
    image: 'https://images.unsplash.com/photo-1500375592092-40eb2168fd21'
  },
  {
    id: '3', name: 'Đà Nẵng', location: 'Đà Nẵng',
    category: 'Biển', description: 'Thành phố đáng sống.',
    image: 'https://images.unsplash.com/photo-1533105079780-92b9be482077'
  },
  {
    id: '4', name: 'Hội An', location: 'Quảng Nam',
    category: 'Văn hóa', description: 'Phố cổ đầy màu sắc.',
    image: 'https://images.unsplash.com/photo-1528127269322-539801943592'
  },
  {
    id: '5', name: 'Phú Quốc', location: 'Kiên Giang',
    category: 'Biển', description: 'Thiên đường nghỉ dưỡng.',
    image: 'https://images.unsplash.com/photo-1510414842594-a61c69b5ae57'
  },
  {
    id: '6', name: 'Hạ Long', location: 'Quảng Ninh',
    category: 'Biển', description: 'Vịnh biển tuyệt đẹp.',
    image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470'
  }
];

export default function HomeScreen({ navigation }) {
  const [selected, setSelected] = useState('Tất cả');
  const { toggleFavorite, isFavorite } = useContext(FavoriteContext);

  const filtered = selected === 'Tất cả'
    ? destinations
    : destinations.filter(item => item.category === selected);

  return (
    <View style={styles.container}>
      <TravelHeader navigation={navigation} />

      <ScrollView>
        <ImageBackground
          source={{
            uri: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee'
          }}
          style={styles.banner}
          imageStyle={{ borderRadius: 15 }}
        >
          <Text style={styles.bannerTitle}>Đi để trải nghiệm</Text>
          <Text style={styles.bannerText}>Khám phá những vùng đất mới</Text>
        </ImageBackground>

        <Text style={styles.heading}>Khám phá theo danh mục</Text>

        <CategoryList selected={selected} onSelect={setSelected} />

        <Text style={styles.heading}>Điểm đến nổi bật</Text>

        <FlatList
          data={filtered}
          keyExtractor={item => item.id}
          scrollEnabled={false}
          renderItem={({ item }) => (
            <DestinationCard
              item={item}
              onPress={() => navigation.navigate('Detail', { destination: item })}
              onFavorite={() => toggleFavorite(item)}
              isFavorite={isFavorite(item.id)}
            />
          )}
          ListEmptyComponent={<Text>Không có địa điểm phù hợp.</Text>}
        />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F3F7F8' },
  banner: {
    height: 180,
    margin: 15,
    padding: 20,
    justifyContent: 'flex-end'
  },
  bannerTitle: { color: 'white', fontSize: 25, fontWeight: 'bold' },
  bannerText: { color: 'white', marginTop: 5 },
  heading: { fontSize: 19, fontWeight: 'bold', marginHorizontal: 15, marginTop: 15 }
});
