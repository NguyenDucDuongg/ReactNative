
import React, { useContext } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import FavoriteCard from '../components/FavoriteCard';
import { FavoriteContext } from '../context/FavoriteContext';

export default function FavoriteScreen() {
  const { favorites, toggleFavorite } = useContext(FavoriteContext);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Địa điểm yêu thích ❤️</Text>
      <Text style={styles.subtitle}>Những nơi bạn muốn khám phá</Text>

      <FlatList
        data={favorites}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <FavoriteCard
            item={item}
            onRemove={() => toggleFavorite(item)}
          />
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>Bạn chưa có địa điểm yêu thích.</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F3F7F8', padding: 15 },
  title: { fontSize: 23, fontWeight: 'bold', marginTop: 30 },
  subtitle: { color: '#777', marginTop: 5, marginBottom: 20 },
  list: { paddingBottom: 20 },
  empty: { textAlign: 'center', marginTop: 50, color: '#777' }
});
