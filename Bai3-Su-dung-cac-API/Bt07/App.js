
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';

const sampleLocations = [
  { latitude: 12.2388, longitude: 109.1967 },
  { latitude: 12.2395, longitude: 109.1975 },
  { latitude: 12.2402, longitude: 109.1983 },
  { latitude: 12.2410, longitude: 109.1990 },
  { latitude: 12.2420, longitude: 109.2000 },
];

export default function App() {
  const [tracking, setTracking] = useState(false);
  const [locations, setLocations] = useState([]);
  const [history, setHistory] = useState([]);
  const [step, setStep] = useState(0);

  const distanceBetween = (a, b) => {
    const R = 6371000;
    const rad = value => value * Math.PI / 180;

    const dLat = rad(b.latitude - a.latitude);
    const dLon = rad(b.longitude - a.longitude);

    const x =
      Math.sin(dLat / 2) ** 2 +
      Math.cos(rad(a.latitude)) *
      Math.cos(rad(b.latitude)) *
      Math.sin(dLon / 2) ** 2;

    return 2 * R * Math.atan2(Math.sqrt(x), Math.sqrt(1 - x));
  };

  const totalDistance = locations.reduce((sum, item, index) => {
    if (index === 0) return 0;
    return sum + distanceBetween(locations[index - 1], item);
  }, 0);

  const startTrip = () => {
    setLocations([sampleLocations[0]]);
    setStep(1);
    setTracking(true);
  };

  const addLocation = () => {
    if (step >= sampleLocations.length) {
      Alert.alert('Thông báo', 'Đã hết tọa độ mẫu!');
      return;
    }

    setLocations(old => [...old, sampleLocations[step]]);
    setStep(old => old + 1);
  };

  const stopTrip = () => {
    const trip = {
      id: Date.now(),
      date: new Date().toLocaleString('vi-VN'),
      distance: totalDistance,
      points: locations.length,
    };

    setHistory(old => [trip, ...old]);
    setTracking(false);

    Alert.alert('Hoàn thành', 'Đã kết thúc chuyến đi!');
  };

  const current = locations[locations.length - 1];

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>📍 GPS JOURNEY</Text>
        <Text style={styles.headerSub}>Nhật ký hành trình</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>📡 Trạng thái GPS</Text>
        <Text style={styles.status}>
          {tracking ? '🟢 Đang ghi hành trình' : '⚪ Chưa bắt đầu'}
        </Text>

        <Text style={styles.label}>Vĩ độ</Text>
        <Text style={styles.value}>
          {current ? current.latitude : 'Chưa có dữ liệu'}
        </Text>

        <Text style={styles.label}>Kinh độ</Text>
        <Text style={styles.value}>
          {current ? current.longitude : 'Chưa có dữ liệu'}
        </Text>

        <Text style={styles.label}>Thời gian cập nhật</Text>
        <Text style={styles.value}>
          {current ? new Date().toLocaleTimeString('vi-VN') : '--:--:--'}
        </Text>
      </View>

      <View style={styles.stats}>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>
            {(totalDistance / 1000).toFixed(3)}
          </Text>
          <Text style={styles.statLabel}>Quãng đường (km)</Text>
        </View>

        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{locations.length}</Text>
          <Text style={styles.statLabel}>Điểm GPS</Text>
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>🚶 Điều khiển hành trình</Text>

        {!tracking ? (
          <TouchableOpacity style={styles.startButton} onPress={startTrip}>
            <Text style={styles.buttonText}>▶ BẮT ĐẦU HÀNH TRÌNH</Text>
          </TouchableOpacity>
        ) : (
          <>
            <TouchableOpacity style={styles.addButton} onPress={addLocation}>
              <Text style={styles.buttonText}>📍 Thêm điểm tọa độ mẫu</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.stopButton} onPress={stopTrip}>
              <Text style={styles.buttonText}>■ KẾT THÚC HÀNH TRÌNH</Text>
            </TouchableOpacity>
          </>
        )}
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>📚 Lịch sử hành trình</Text>

        {history.length === 0 ? (
          <Text style={styles.empty}>Chưa có chuyến đi nào.</Text>
        ) : (
          history.map(item => (
            <View style={styles.historyItem} key={item.id}>
              <Text style={styles.historyTitle}>Chuyến đi</Text>
              <Text style={styles.label}>{item.date}</Text>
              <Text style={styles.value}>
                Quãng đường: {(item.distance / 1000).toFixed(3)} km
              </Text>
              <Text style={styles.label}>
                Số điểm GPS: {item.points}
              </Text>
            </View>
          ))
        )}
      </View>

      <Text style={styles.note}>
        * Ứng dụng đang sử dụng tọa độ mẫu để mô phỏng GPS.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F1F5F9',
  },
  header: {
    backgroundColor: '#2563EB',
    padding: 28,
    paddingTop: 50,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 25,
    fontWeight: 'bold',
  },
  headerSub: {
    color: '#DBEAFE',
    marginTop: 6,
    fontSize: 15,
  },
  card: {
    backgroundColor: '#FFFFFF',
    margin: 14,
    padding: 18,
    borderRadius: 16,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1E293B',
    marginBottom: 15,
  },
  status: {
    color: '#16A34A',
    fontWeight: 'bold',
    marginBottom: 12,
  },
  label: {
    color: '#64748B',
    fontSize: 13,
    marginTop: 9,
  },
  value: {
    color: '#0F172A',
    fontWeight: '600',
    marginTop: 3,
  },
  stats: {
    flexDirection: 'row',
    marginHorizontal: 8,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#DBEAFE',
    margin: 6,
    padding: 18,
    borderRadius: 15,
    alignItems: 'center',
  },
  statNumber: {
    color: '#1D4ED8',
    fontSize: 22,
    fontWeight: 'bold',
  },
  statLabel: {
    color: '#475569',
    fontSize: 12,
    marginTop: 5,
  },
  startButton: {
    backgroundColor: '#16A34A',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  addButton: {
    backgroundColor: '#2563EB',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 12,
  },
  stopButton: {
    backgroundColor: '#DC2626',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  empty: {
    color: '#94A3B8',
    textAlign: 'center',
    padding: 15,
  },
  historyItem: {
    backgroundColor: '#F8FAFC',
    padding: 13,
    borderRadius: 10,
    marginBottom: 10,
  },
  historyTitle: {
    fontWeight: 'bold',
    color: '#2563EB',
    fontSize: 16,
  },
  note: {
    textAlign: 'center',
    color: '#64748B',
    fontSize: 12,
    margin: 20,
  },
});
