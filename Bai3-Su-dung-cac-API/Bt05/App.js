
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  AppState,
  TouchableOpacity,
  StatusBar,
} from 'react-native';

export default function App() {
  const [appState, setAppState] = useState(AppState.currentState);
  const [isConnected, setIsConnected] = useState(false);
  const [checking, setChecking] = useState(false);
  const [history, setHistory] = useState([]);

  // Ghi nhận sự kiện vào lịch sử
  const addHistory = (message) => {
    const event = {
      id: Date.now().toString() + Math.random(),
      message,
      time: new Date().toLocaleTimeString('vi-VN'),
    };

    setHistory(old => [event, ...old].slice(0, 5));
  };

  // Kiểm tra Internet
  const checkNetwork = async () => {
    setChecking(true);

    try {
      const response = await fetch(
        'https://www.google.com/generate_204'
      );

      const connected = response.ok;

      setIsConnected(old => {
        if (old !== connected) {
          addHistory(
            connected
              ? 'Đã kết nối Internet'
              : 'Mất kết nối Internet'
          );
        }
        return connected;
      });
    } catch (error) {
      setIsConnected(old => {
        if (old !== false) {
          addHistory('Mất kết nối Internet');
        }
        return false;
      });
    } finally {
      setChecking(false);
    }
  };

  // Theo dõi trạng thái ứng dụng
  useEffect(() => {
    const subscription = AppState.addEventListener(
      'change',
      nextState => {
        setAppState(nextState);

        if (nextState === 'background') {
          addHistory('Ứng dụng chuyển sang Background');
        } else if (nextState === 'active') {
          addHistory('Ứng dụng quay lại Foreground');
          checkNetwork();
        }
      }
    );

    checkNetwork();

    const interval = setInterval(() => {
      checkNetwork();
    }, 10000);

    return () => {
      subscription.remove();
      clearInterval(interval);
    };
  }, []);

  const connectedColor = isConnected ? '#16A34A' : '#DC2626';

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1D4ED8" />

      <View style={styles.header}>
        <Text style={styles.headerTitle}>DeviceStateApp</Text>
        <Text style={styles.headerSubtitle}>
          Giám sát trạng thái thiết bị
        </Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>
            Trạng thái ứng dụng
          </Text>

          <View style={styles.statusRow}>
            <View>
              <Text style={styles.label}>Hoạt động hiện tại</Text>
              <Text style={styles.value}>
                {appState === 'active'
                  ? 'Foreground'
                  : appState === 'background'
                  ? 'Background'
                  : appState}
              </Text>
            </View>

            <View style={styles.appIcon}>
              <Text style={{ fontSize: 24 }}>📱</Text>
            </View>
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>
            Trạng thái kết nối mạng
          </Text>

          <View style={styles.networkBox}>
            <View
              style={[
                styles.networkDot,
                { backgroundColor: connectedColor },
              ]}
            />

            <Text style={[styles.networkText, { color: connectedColor }]}>
              {isConnected ? 'Đang kết nối' : 'Mất kết nối'}
            </Text>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.label}>Loại kết nối</Text>
            <Text style={styles.value}>Chưa xác định</Text>
          </View>

          <Text style={styles.note}>
            Kiểm tra khả năng truy cập Internet bằng Fetch.
          </Text>

          <TouchableOpacity
            style={styles.button}
            onPress={checkNetwork}
            disabled={checking}
          >
            <Text style={styles.buttonText}>
              {checking ? 'Đang kiểm tra...' : 'Kiểm tra lại mạng'}
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.card}>
          <View style={styles.historyHeader}>
            <Text style={styles.sectionTitle}>
              Lịch sử sự kiện
            </Text>
            <Text style={styles.counter}>{history.length}/5</Text>
          </View>

          {history.length === 0 ? (
            <Text style={styles.empty}>
              Chưa có sự kiện nào.
            </Text>
          ) : (
            history.map((item, index) => (
              <View style={styles.historyItem} key={item.id}>
                <View style={styles.number}>
                  <Text style={styles.numberText}>{index + 1}</Text>
                </View>

                <View style={{ flex: 1 }}>
                  <Text style={styles.eventText}>
                    {item.message}
                  </Text>
                  <Text style={styles.timeText}>
                    {item.time}
                  </Text>
                </View>
              </View>
            ))
          )}
        </View>

        <Text style={styles.footer}>
          DeviceStateApp • React Native
        </Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F1F5F9',
  },
  header: {
    backgroundColor: '#1D4ED8',
    paddingTop: 45,
    paddingBottom: 25,
    paddingHorizontal: 22,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 25,
    fontWeight: 'bold',
  },
  headerSubtitle: {
    color: '#DBEAFE',
    fontSize: 14,
    marginTop: 6,
  },
  content: {
    padding: 16,
    paddingBottom: 30,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 18,
    marginBottom: 15,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#1E293B',
    marginBottom: 15,
  },
  statusRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  label: {
    color: '#64748B',
    fontSize: 13,
  },
  value: {
    color: '#1E293B',
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 5,
  },
  appIcon: {
    width: 55,
    height: 55,
    borderRadius: 15,
    backgroundColor: '#DBEAFE',
    alignItems: 'center',
    justifyContent: 'center',
  },
  networkBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    padding: 14,
    borderRadius: 12,
    marginBottom: 15,
  },
  networkDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 10,
  },
  networkText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  note: {
    color: '#94A3B8',
    fontSize: 12,
    marginBottom: 15,
  },
  button: {
    backgroundColor: '#2563EB',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  historyHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  counter: {
    color: '#2563EB',
    fontWeight: 'bold',
  },
  empty: {
    color: '#94A3B8',
    textAlign: 'center',
    padding: 15,
  },
  historyItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
    gap: 12,
  },
  number: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#DBEAFE',
    justifyContent: 'center',
    alignItems: 'center',
  },
  numberText: {
    color: '#2563EB',
    fontWeight: 'bold',
  },
  eventText: {
    color: '#334155',
    fontSize: 14,
    fontWeight: '600',
  },
  timeText: {
    color: '#94A3B8',
    fontSize: 12,
    marginTop: 4,
  },
  footer: {
    textAlign: 'center',
    color: '#94A3B8',
    marginTop: 5,
  },
});
