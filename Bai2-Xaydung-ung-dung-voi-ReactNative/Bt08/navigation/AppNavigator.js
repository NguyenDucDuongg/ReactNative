
import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

import HomeScreen from '../screens/HomeScreen';
import FavoriteScreen from '../screens/FavoriteScreen';
import ProfileScreen from '../screens/ProfileScreen';
import DetailScreen from '../screens/DetailScreen';
import AboutScreen from '../screens/AboutScreen';
import SettingsScreen from '../screens/SettingsScreen';
import ContactScreen from '../screens/ContactScreen';

export default function AppNavigator() {
  const [screen, setScreen] = useState('Trang chủ');
  const [previousScreen, setPreviousScreen] = useState('Trang chủ');
  const [destination, setDestination] = useState(null);

  const openDetail = (item) => {
    setDestination(item);
    setPreviousScreen(screen);
    setScreen('Chi tiết');
  };

  const goBack = () => setScreen(previousScreen);

  const navigation = {
    openDrawer: () => setScreen('Menu'),
    navigate: (name, params) => {
      if (name === 'Detail') openDetail(params.destination);
    }
  };

  const renderScreen = () => {
    if (screen === 'Trang chủ') {
      return <HomeScreen navigation={navigation} />;
    }

    if (screen === 'Chi tiết') {
      return (
        <DetailScreen
          route={{ params: { destination } }}
          navigation={{ goBack }}
        />
      );
    }

    if (screen === 'Yêu thích') return <FavoriteScreen />;
    if (screen === 'Cá nhân') return <ProfileScreen />;
    if (screen === 'Giới thiệu') return <AboutScreen />;
    if (screen === 'Cài đặt') return <SettingsScreen />;
    if (screen === 'Liên hệ') return <ContactScreen />;

    return (
      <View style={styles.menu}>
        <Text style={styles.menuTitle}>MENU</Text>
        {['Giới thiệu', 'Cài đặt', 'Liên hệ'].map(item => (
          <TouchableOpacity
            key={item}
            style={styles.menuItem}
            onPress={() => setScreen(item)}
          >
            <Text style={styles.menuText}>{item}</Text>
          </TouchableOpacity>
        ))}
        <TouchableOpacity onPress={() => setScreen('Trang chủ')}>
          <Text style={styles.back}>← Quay lại trang chủ</Text>
        </TouchableOpacity>
      </View>
    );
  };

  const isSubScreen = [
    'Chi tiết', 'Giới thiệu', 'Cài đặt', 'Liên hệ', 'Menu'
  ].includes(screen);

  return (
    <View style={styles.container}>
      {renderScreen()}

      {!isSubScreen && (
        <View style={styles.tabBar}>
          {[
            { name: 'Trang chủ', icon: '⌂' },
            { name: 'Yêu thích', icon: '♡' },
            { name: 'Cá nhân', icon: '♙' }
          ].map(item => (
            <TouchableOpacity
              key={item.name}
              style={styles.tab}
              onPress={() => setScreen(item.name)}
            >
              <Text style={[
                styles.icon,
                screen === item.name && styles.active
              ]}>
                {item.icon}
              </Text>
              <Text style={[
                styles.tabText,
                screen === item.name && styles.active
              ]}>
                {item.name}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      )}

      {isSubScreen && screen !== 'Menu' && (
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => setScreen('Trang chủ')}
        >
          <Text style={styles.back}>← Trang chủ</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F3F7F8' },
  tabBar: {
    flexDirection: 'row',
    backgroundColor: 'white',
    paddingVertical: 12,
    justifyContent: 'space-around',
    borderTopWidth: 1,
    borderTopColor: '#ddd'
  },
  tab: { alignItems: 'center' },
  icon: { fontSize: 23, color: '#777' },
  tabText: { fontSize: 12, color: '#777', marginTop: 3 },
  active: { color: '#087E8B', fontWeight: 'bold' },
  menu: { flex: 1, padding: 25, paddingTop: 60 },
  menuTitle: { fontSize: 25, fontWeight: 'bold', marginBottom: 20 },
  menuItem: { padding: 18, backgroundColor: 'white', marginBottom: 10, borderRadius: 10 },
  menuText: { fontSize: 17 },
  backButton: { padding: 12, backgroundColor: 'white' },
  back: { color: '#087E8B', fontSize: 16, fontWeight: 'bold' }
});
