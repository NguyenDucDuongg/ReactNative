
import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Alert,
  StyleSheet,
  StatusBar,
  ScrollView
} from 'react-native';

export default function App() {
  const [result, setResult] = useState('Chưa có thao tác nào.');
  const [count, setCount] = useState(0);

  const saveData = () => {
    setResult('Lưu thông tin thành công!');
    setCount(count + 1);
    Alert.alert('Thành công', 'Thông tin đã được lưu!');
  };

  const deleteData = () => {
    Alert.alert(
      'Xác nhận xóa',
      'Bạn có chắc chắn muốn xóa dữ liệu không?',
      [
        {
          text: 'Hủy bỏ',
          style: 'cancel',
          onPress: () => setResult('Bạn đã hủy thao tác xóa.')
        },
        {
          text: 'Đồng ý',
          style: 'destructive',
          onPress: () => setResult('Dữ liệu đã được xóa thành công!')
        }
      ]
    );
  };

  const exitApp = () => {
    Alert.alert(
      'Xác nhận thoát',
      'Bạn có muốn kết thúc phiên làm việc không?',
      [
        {
          text: 'Hủy bỏ',
          style: 'cancel',
          onPress: () => setResult('Bạn đã hủy thao tác thoát.')
        },
        {
          text: 'Đồng ý',
          onPress: () => setResult('Bạn đã xác nhận kết thúc phiên làm việc.')
        }
      ]
    );
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.header}>
        <View style={styles.logo}>
          <Text style={styles.logoText}>✓</Text>
        </View>
        <Text style={styles.title}>ALLERT APP</Text>
        <Text style={styles.subtitle}>
          Ứng dụng xác nhận thao tác
        </Text>
        <View style={styles.line} />
      </View>

      <Text style={styles.sectionTitle}>CHỌN THAO TÁC</Text>

      <TouchableOpacity
        activeOpacity={0.7}
        style={[styles.button, { backgroundColor: '#16A34A' }]}
        onPress={saveData}
      >
        <Text style={styles.icon}>✓</Text>
        <Text style={styles.buttonText}>Lưu thông tin</Text>
      </TouchableOpacity>

      <TouchableOpacity
        activeOpacity={0.7}
        style={[styles.button, { backgroundColor: '#DC2626' }]}
        onPress={deleteData}
      >
        <Text style={styles.icon}>✕</Text>
        <Text style={styles.buttonText}>Xóa dữ liệu</Text>
      </TouchableOpacity>

      <TouchableOpacity
        activeOpacity={0.7}
        style={[styles.button, { backgroundColor: '#334E78' }]}
        onPress={exitApp}
      >
        <Text style={styles.icon}>➜</Text>
        <Text style={styles.buttonText}>Thoát</Text>
      </TouchableOpacity>

      <View style={styles.resultBox}>
        <Text style={styles.resultTitle}>✓  KẾT QUẢ THAO TÁC</Text>
        <Text style={styles.resultText}>{result}</Text>
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>
          ALLERT APP • React Native
        </Text>
        <Text style={styles.footerText}>
          Người thực hiện: Nguyễn Đức Dưỡng
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#EAF2FF',
    padding: 24,
    paddingTop: 65,
    justifyContent: 'center'
  },
  header: {
    alignItems: 'center',
    marginBottom: 35
  },
  logo: {
    width: 75,
    height: 75,
    borderRadius: 22,
    backgroundColor: '#2563EB',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 18
  },
  logoText: {
    fontSize: 45,
    color: 'white',
    fontWeight: 'bold'
  },
  title: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#173B75',
    letterSpacing: 2
  },
  subtitle: {
    fontSize: 15,
    color: '#64748B',
    marginTop: 8
  },
  line: {
    height: 3,
    backgroundColor: '#BFDBFE',
    width: '100%',
    marginTop: 25
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#64748B',
    marginBottom: 15,
    letterSpacing: 1
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 19,
    borderRadius: 16,
    marginBottom: 16,
    elevation: 3
  },
  icon: {
    fontSize: 23,
    color: 'white',
    fontWeight: 'bold',
    marginRight: 15
  },
  buttonText: {
    fontSize: 17,
    color: 'white',
    fontWeight: 'bold'
  },
  resultBox: {
    backgroundColor: 'white',
    borderRadius: 18,
    padding: 22,
    marginTop: 15,
    elevation: 3
  },
  resultTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2563EB',
    marginBottom: 15
  },
  resultText: {
    fontSize: 15,
    color: '#334155',
    lineHeight: 24
  },
  footer: {
    alignItems: 'center',
    marginTop: 35,
    marginBottom: 20
  },
  footerText: {
    color: '#94A3B8',
    fontSize: 12,
    marginBottom: 5
  }
});
