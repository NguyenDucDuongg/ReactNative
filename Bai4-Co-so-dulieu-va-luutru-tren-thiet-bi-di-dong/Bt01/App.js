
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  ScrollView,
  Switch,
  TouchableOpacity,
  Alert,
  StatusBar
} from 'react-native';

import AsyncStorage from '@react-native-async-storage/async-storage';

const DEFAULT_SETTINGS = {
  name: 'Nguyễn Đức Dưỡng',
  email: 'duong@example.com',
  language: 'Tiếng Việt',
  fontSize: 'Vừa',
  darkMode: false,
  notifications: true
};

export default function App() {
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [loaded, setLoaded] = useState(false);

  // Khôi phục dữ liệu đã lưu
  useEffect(() => {
    const loadSettings = async () => {
      try {
        const saved = await AsyncStorage.getItem('mySettings');

        if (saved !== null) {
          setSettings({
            ...DEFAULT_SETTINGS,
            ...JSON.parse(saved)
          });
        }
      } catch (error) {
        console.log('Lỗi tải dữ liệu:', error);
      } finally {
        setLoaded(true);
      }
    };

    loadSettings();
  }, []);

  // Tự động lưu khi cài đặt thay đổi
  useEffect(() => {
    if (!loaded) return;

    const saveSettings = async () => {
      try {
        await AsyncStorage.setItem(
          'mySettings',
          JSON.stringify(settings)
        );
      } catch (error) {
        console.log('Lỗi lưu dữ liệu:', error);
      }
    };

    saveSettings();
  }, [settings, loaded]);

  const updateSetting = (key, value) => {
    setSettings(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const dark = settings.darkMode;

  const colors = {
    background: dark ? '#151522' : '#F4F7FF',
    card: dark ? '#252538' : '#FFFFFF',
    text: dark ? '#FFFFFF' : '#20243A',
    subText: dark ? '#B8B8CC' : '#777D91',
    primary: dark ? '#7664FF' : '#246BFD',
    border: dark ? '#38384F' : '#E5EAF5',
    input: dark ? '#303047' : '#F5F7FC'
  };

  const fontSizes = {
    'Nhỏ': 13,
    'Vừa': 16,
    'Lớn': 19
  };

  const fontSize = fontSizes[settings.fontSize];

  // Nút lựa chọn
  const Option = ({ label, selected, onPress }) => (
    <TouchableOpacity
      onPress={onPress}
      style={[
        styles.option,
        {
          backgroundColor: selected
            ? colors.primary
            : colors.input
        }
      ]}
    >
      <Text style={{
        color: selected ? '#FFFFFF' : colors.text,
        fontWeight: '600',
        fontSize: 13
      }}>
        {label}
      </Text>
    </TouchableOpacity>
  );

  // Đặt lại cài đặt
  const resetSettings = () => {
    Alert.alert(
      'Khôi phục mặc định',
      'Bạn có chắc muốn đặt lại tất cả cài đặt không?',
      [
        {
          text: 'Hủy',
          style: 'cancel'
        },
        {
          text: 'Đồng ý',
          style: 'destructive',
          onPress: async () => {
            setSettings(DEFAULT_SETTINGS);

            try {
              await AsyncStorage.setItem(
                'mySettings',
                JSON.stringify(DEFAULT_SETTINGS)
              );
            } catch (error) {
              console.log(error);
            }

            Alert.alert(
              'Thành công',
              'Đã khôi phục cài đặt mặc định!'
            );
          }
        }
      ]
    );
  };

  const saveNow = async () => {
    try {
      await AsyncStorage.setItem(
        'mySettings',
        JSON.stringify(settings)
      );

      Alert.alert('Thành công', 'Đã lưu cài đặt!');
    } catch (error) {
      Alert.alert('Lỗi', 'Không thể lưu cài đặt.');
    }
  };

  if (!loaded) {
    return (
      <View style={styles.loading}>
        <Text>Đang tải cài đặt...</Text>
      </View>
    );
  }

  return (
    <View style={[
      styles.container,
      { backgroundColor: colors.background }
    ]}>
      <StatusBar barStyle={dark ? 'light-content' : 'dark-content'} />

      <ScrollView showsVerticalScrollIndicator={false}>

        {/* HEADER */}
        <View style={[
          styles.header,
          { backgroundColor: colors.primary }
        ]}>
          <Text style={styles.headerIcon}>⚙️</Text>
          <Text style={styles.headerTitle}>
            SettingsApp
          </Text>
          <Text style={styles.headerSub}>
            Cài đặt cá nhân
          </Text>
        </View>

        <View style={styles.content}>

          {/* THÔNG TIN CÁ NHÂN */}
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            👤 Thông tin cá nhân
          </Text>

          <View style={[
            styles.card,
            { backgroundColor: colors.card }
          ]}>
            <Text style={[styles.label, { color: colors.subText }]}>
              Họ và tên
            </Text>

            <TextInput
              style={[
                styles.input,
                {
                  backgroundColor: colors.input,
                  color: colors.text,
                  fontSize
                }
              ]}
              value={settings.name}
              onChangeText={value => updateSetting('name', value)}
              placeholder="Nhập họ tên"
              placeholderTextColor={colors.subText}
            />

            <Text style={[styles.label, { color: colors.subText }]}>
              Email
            </Text>

            <TextInput
              style={[
                styles.input,
                {
                  backgroundColor: colors.input,
                  color: colors.text,
                  fontSize
                }
              ]}
              value={settings.email}
              onChangeText={value => updateSetting('email', value)}
              placeholder="Nhập email"
              placeholderTextColor={colors.subText}
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>

          {/* NGÔN NGỮ */}
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            🌐 Ngôn ngữ
          </Text>

          <View style={[
            styles.card,
            styles.row,
            { backgroundColor: colors.card }
          ]}>
            <Text style={[styles.rowTitle, { color: colors.text }]}>
              Ngôn ngữ
            </Text>

            <View style={styles.options}>
              <Option
                label="Tiếng Việt"
                selected={settings.language === 'Tiếng Việt'}
                onPress={() => updateSetting('language', 'Tiếng Việt')}
              />
              <Option
                label="English"
                selected={settings.language === 'English'}
                onPress={() => updateSetting('language', 'English')}
              />
            </View>
          </View>

          {/* CỠ CHỮ */}
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            Aa Cỡ chữ
          </Text>

          <View style={[
            styles.card,
            styles.row,
            { backgroundColor: colors.card }
          ]}>
            <Text style={[styles.rowTitle, { color: colors.text }]}>
              Kích thước
            </Text>

            <View style={styles.options}>
              {['Nhỏ', 'Vừa', 'Lớn'].map(item => (
                <Option
                  key={item}
                  label={item}
                  selected={settings.fontSize === item}
                  onPress={() => updateSetting('fontSize', item)}
                />
              ))}
            </View>
          </View>

          {/* GIAO DIỆN */}
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            🎨 Giao diện
          </Text>

          <View style={[
            styles.card,
            styles.row,
            { backgroundColor: colors.card }
          ]}>
            <Text style={[styles.rowTitle, { color: colors.text }]}>
              Chế độ hiển thị
            </Text>

            <View style={styles.options}>
              <Option
                label="☀️ Sáng"
                selected={!settings.darkMode}
                onPress={() => updateSetting('darkMode', false)}
              />
              <Option
                label="🌙 Tối"
                selected={settings.darkMode}
                onPress={() => updateSetting('darkMode', true)}
              />
            </View>
          </View>

          {/* THÔNG BÁO */}
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            🔔 Thông báo
          </Text>

          <View style={[
            styles.card,
            styles.row,
            { backgroundColor: colors.card }
          ]}>
            <View>
              <Text style={[styles.rowTitle, { color: colors.text }]}>
                Nhận thông báo
              </Text>
              <Text style={{ color: colors.subText, fontSize: 12 }}>
                Bật hoặc tắt thông báo
              </Text>
            </View>

            <Switch
              value={settings.notifications}
              onValueChange={value =>
                updateSetting('notifications', value)
              }
              trackColor={{
                false: '#999999',
                true: colors.primary
              }}
              thumbColor="#FFFFFF"
            />
          </View>

          {/* TRẠNG THÁI */}
          <View style={[
            styles.notice,
            { backgroundColor: dark ? '#253B38' : '#E5F5EF' }
          ]}>
            <Text style={{ fontSize: 22 }}>✅</Text>
            <Text style={{
              color: dark ? '#A8E6C8' : '#287A5B',
              flex: 1,
              fontSize: 13
            }}>
              Cài đặt được lưu tự động và khôi phục khi mở ứng dụng.
            </Text>
          </View>

          {/* NÚT LƯU */}
          <TouchableOpacity
            style={[styles.saveButton, { backgroundColor: colors.primary }]}
            onPress={saveNow}
          >
            <Text style={styles.buttonText}>
              💾  Lưu cài đặt
            </Text>
          </TouchableOpacity>

          {/* NÚT KHÔI PHỤC */}
          <TouchableOpacity
            style={styles.resetButton}
            onPress={resetSettings}
          >
            <Text style={styles.resetText}>
              ↩  Khôi phục mặc định
            </Text>
          </TouchableOpacity>

          <Text style={[styles.footer, { color: colors.subText }]}>
            SettingsApp © 2026
          </Text>

        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1
  },
  loading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  header: {
    paddingTop: 65,
    paddingBottom: 35,
    paddingHorizontal: 25,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30
  },
  headerIcon: {
    fontSize: 38,
    marginBottom: 8
  },
  headerTitle: {
    fontSize: 29,
    fontWeight: 'bold',
    color: '#FFFFFF'
  },
  headerSub: {
    fontSize: 16,
    color: '#E5E9FF',
    marginTop: 5
  },
  content: {
    padding: 18
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    marginTop: 18,
    marginBottom: 10
  },
  card: {
    borderRadius: 17,
    padding: 16,
    marginBottom: 5,
    borderWidth: 1,
    borderColor: '#80808020'
  },
  label: {
    fontSize: 13,
    marginBottom: 7,
    marginTop: 5
  },
  input: {
    height: 47,
    borderRadius: 10,
    paddingHorizontal: 13,
    marginBottom: 12
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 10
  },
  rowTitle: {
    fontSize: 15,
    fontWeight: '600'
  },
  options: {
    flexDirection: 'row',
    gap: 5,
    flexWrap: 'wrap'
  },
  option: {
    paddingVertical: 11,
    paddingHorizontal: 10,
    borderRadius: 11
  },
  notice: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 16,
    borderRadius: 14,
    marginTop: 22
  },
  saveButton: {
    padding: 16,
    borderRadius: 14,
    alignItems: 'center',
    marginTop: 22
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: 'bold'
  },
  resetButton: {
    padding: 15,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#FF6474',
    backgroundColor: '#FF647415',
    alignItems: 'center',
    marginTop: 13
  },
  resetText: {
    color: '#FF5365',
    fontSize: 15,
    fontWeight: 'bold'
  },
  footer: {
    textAlign: 'center',
    marginTop: 25,
    marginBottom: 25,
    fontSize: 12
  }
});
