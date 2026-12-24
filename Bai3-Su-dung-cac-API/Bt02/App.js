
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Keyboard
} from 'react-native';

export default function App() {
  const [text, setText] = useState('');
  const [clipboard, setClipboard] = useState('');
  const [result, setResult] = useState('Sẵn sàng sử dụng ứng dụng');

  // Sao chép
  const copyText = () => {
    if (!text.trim()) {
      setResult('Vui lòng nhập nội dung trước khi sao chép!');
      return;
    }

    setClipboard(text);
    Keyboard.dismiss();
    setResult('Sao chép thành công!');
  };

  // Dán
  const pasteText = () => {
    if (!clipboard) {
      setResult('Chưa có nội dung để dán!');
      return;
    }

    setText(clipboard);
    setResult('Dán nội dung thành công!');
  };

  // Xóa
  const clearText = () => {
    setText('');
    setClipboard('');
    Keyboard.dismiss();
    setResult('Đã xóa nội dung!');
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.header}>
        <View style={styles.logo}>
          <Text style={styles.logoText}>C</Text>
        </View>

        <Text style={styles.title}>CLIPBOARD APP</Text>
        <Text style={styles.subtitle}>
          Ứng dụng sao chép văn bản
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.heading}>NỘI DUNG VĂN BẢN</Text>

        <TextInput
          style={styles.input}
          placeholder="Nhập văn bản tại đây..."
          placeholderTextColor="#94A3B8"
          multiline
          value={text}
          onChangeText={setText}
          textAlignVertical="top"
        />

        <Text style={styles.counter}>
          Số ký tự: {text.length}
        </Text>
      </View>

      <Text style={styles.heading}>THAO TÁC</Text>

      <View style={styles.actions}>
        <TouchableOpacity
          style={[styles.button, { backgroundColor: '#2563EB' }]}
          onPress={copyText}
        >
          <Text style={styles.buttonText}>▣ Sao chép</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, { backgroundColor: '#0D9488' }]}
          onPress={pasteText}
        >
          <Text style={styles.buttonText}>↳ Dán</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, { backgroundColor: '#DC2626' }]}
          onPress={clearText}
        >
          <Text style={styles.buttonText}>✕ Xóa</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.resultCard}>
        <Text style={styles.resultTitle}>
          KẾT QUẢ CLIPBOARD
        </Text>

        <Text style={styles.resultText}>
          {clipboard || 'Nội dung sao chép sẽ hiển thị tại đây...'}
        </Text>
      </View>

      <View style={styles.status}>
        <Text style={styles.statusTitle}>TRẠNG THÁI</Text>
        <Text style={styles.statusText}>{result}</Text>
      </View>

      <Text style={styles.footer}>
        CLIPBOARD APP • REACT NATIVE
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#EEF4FF',
    padding: 22,
    paddingTop: 55,
    justifyContent: 'center'
  },
  header: {
    alignItems: 'center',
    marginBottom: 30
  },
  logo: {
    width: 65,
    height: 65,
    borderRadius: 20,
    backgroundColor: '#2563EB',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15
  },
  logoText: {
    color: 'white',
    fontSize: 35,
    fontWeight: 'bold'
  },
  title: {
    fontSize: 27,
    fontWeight: 'bold',
    color: '#1E3A8A'
  },
  subtitle: {
    color: '#64748B',
    marginTop: 7
  },
  card: {
    backgroundColor: 'white',
    padding: 18,
    borderRadius: 18,
    marginBottom: 25,
    elevation: 3
  },
  heading: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#334155',
    marginBottom: 13
  },
  input: {
    height: 145,
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 12,
    padding: 14,
    fontSize: 15,
    color: '#1E293B'
  },
  counter: {
    textAlign: 'right',
    color: '#2563EB',
    marginTop: 12,
    fontWeight: 'bold'
  },
  actions: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 25
  },
  button: {
    flex: 1,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center'
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 13
  },
  resultCard: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 18,
    marginBottom: 18,
    elevation: 3,
    minHeight: 130
  },
  resultTitle: {
    fontSize: 16,
    color: '#2563EB',
    fontWeight: 'bold',
    marginBottom: 15
  },
  resultText: {
    fontSize: 15,
    color: '#334155',
    lineHeight: 23
  },
  status: {
    backgroundColor: '#DBEAFE',
    padding: 18,
    borderRadius: 14,
    borderLeftWidth: 4,
    borderLeftColor: '#2563EB'
  },
  statusTitle: {
    color: '#1D4ED8',
    fontWeight: 'bold',
    marginBottom: 8
  },
  statusText: {
    color: '#334155'
  },
  footer: {
    textAlign: 'center',
    color: '#94A3B8',
    fontSize: 12,
    marginTop: 30,
    marginBottom: 20
  }
});
