
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert
} from 'react-native';

const STORAGE_KEY = 'student_profile';

export default function App() {
  const [studentId, setStudentId] = useState('');
  const [fullName, setFullName] = useState('');
  const [className, setClassName] = useState('');
  const [email, setEmail] = useState('');
  const [hobbies, setHobbies] = useState('');
  const [isSaved, setIsSaved] = useState(false);
  const [loading, setLoading] = useState(true);

  // ĐỌC HỒ SƠ KHI MỞ ỨNG DỤNG
  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEY);

      if (data !== null) {
        const profile = JSON.parse(data);

        setStudentId(profile.studentId);
        setFullName(profile.fullName);
        setClassName(profile.className);
        setEmail(profile.email);
        setHobbies(profile.hobbies);
        setIsSaved(true);
      }
    } catch (error) {
      Alert.alert('Lỗi', 'Không thể đọc hồ sơ!');
    } finally {
      setLoading(false);
    }
  };

  // KIỂM TRA DỮ LIỆU
  const validateForm = () => {
    if (
      !studentId.trim() ||
      !fullName.trim() ||
      !className.trim() ||
      !email.trim() ||
      !hobbies.trim()
    ) {
      Alert.alert('Thông báo', 'Vui lòng nhập đầy đủ thông tin!');
      return false;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      Alert.alert('Thông báo', 'Email không hợp lệ!');
      return false;
    }

    return true;
  };

  // LƯU HOẶC CẬP NHẬT
  const saveProfile = async () => {
    if (!validateForm()) return;

    const profile = {
      studentId: studentId.trim(),
      fullName: fullName.trim(),
      className: className.trim(),
      email: email.trim(),
      hobbies: hobbies.trim()
    };

    try {
      await AsyncStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(profile)
      );

      setIsSaved(true);

      Alert.alert(
        'Thành công',
        isSaved
          ? 'Cập nhật hồ sơ thành công!'
          : 'Lưu hồ sơ thành công!'
      );
    } catch (error) {
      Alert.alert('Lỗi', 'Không thể lưu hồ sơ!');
    }
  };

  // XÓA HỒ SƠ
  const deleteProfile = () => {
    Alert.alert(
      'Xác nhận xóa',
      'Bạn có chắc chắn muốn xóa hồ sơ này không?',
      [
        {
          text: 'Hủy bỏ',
          style: 'cancel'
        },
        {
          text: 'Đồng ý',
          style: 'destructive',
          onPress: async () => {
            try {
              await AsyncStorage.removeItem(STORAGE_KEY);

              setStudentId('');
              setFullName('');
              setClassName('');
              setEmail('');
              setHobbies('');
              setIsSaved(false);

              Alert.alert('Thành công', 'Đã xóa hồ sơ!');
            } catch (error) {
              Alert.alert('Lỗi', 'Không thể xóa hồ sơ!');
            }
          }
        }
      ]
    );
  };

  if (loading) {
    return (
      <View style={styles.loading}>
        <Text style={styles.loadingText}>
          Đang tải hồ sơ...
        </Text>
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
    >
      {/* HEADER */}
      <View style={styles.header}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>👤</Text>
        </View>

        <Text style={styles.title}>PROFILE APP</Text>
        <Text style={styles.subtitle}>
          Quản lý hồ sơ sinh viên
        </Text>
      </View>

      {/* STATUS */}
      <View style={styles.statusCard}>
        <Text style={styles.statusIcon}>✓</Text>
        <View>
          <Text style={styles.statusTitle}>
            {isSaved ? 'Hồ sơ đã lưu' : 'Hồ sơ mới'}
          </Text>
          <Text style={styles.statusText}>
            {isSaved
              ? 'Thông tin của bạn đã được lưu'
              : 'Vui lòng nhập thông tin bên dưới'}
          </Text>
        </View>
      </View>

      {/* FORM */}
      <View style={styles.form}>
        <Text style={styles.formTitle}>
          THÔNG TIN CÁ NHÂN
        </Text>

        <Text style={styles.label}>Mã sinh viên *</Text>
        <TextInput
          style={styles.input}
          placeholder="Nhập mã sinh viên"
          value={studentId}
          onChangeText={setStudentId}
        />

        <Text style={styles.label}>Họ và tên *</Text>
        <TextInput
          style={styles.input}
          placeholder="Nhập họ và tên"
          value={fullName}
          onChangeText={setFullName}
        />

        <Text style={styles.label}>Lớp *</Text>
        <TextInput
          style={styles.input}
          placeholder="Nhập tên lớp"
          value={className}
          onChangeText={setClassName}
        />

        <Text style={styles.label}>Email *</Text>
        <TextInput
          style={styles.input}
          placeholder="example@gmail.com"
          keyboardType="email-address"
          autoCapitalize="none"
          value={email}
          onChangeText={setEmail}
        />

        <Text style={styles.label}>Sở thích *</Text>
        <TextInput
          style={[styles.input, styles.hobbyInput]}
          placeholder="Nhập sở thích của bạn"
          multiline
          value={hobbies}
          onChangeText={setHobbies}
        />

        {/* BUTTONS */}
        <TouchableOpacity
          style={styles.saveButton}
          onPress={saveProfile}
        >
          <Text style={styles.buttonText}>
            {isSaved ? '✎  CẬP NHẬT HỒ SƠ' : '✓  LƯU HỒ SƠ'}
          </Text>
        </TouchableOpacity>

        {isSaved && (
          <TouchableOpacity
            style={styles.deleteButton}
            onPress={deleteProfile}
          >
            <Text style={styles.buttonText}>
              ✕  XÓA HỒ SƠ
            </Text>
          </TouchableOpacity>
        )}
      </View>

      {/* FOOTER */}
      <View style={styles.footer}>
        <Text style={styles.footerTitle}>
          PROFILE APP
        </Text>
        <Text style={styles.footerText}>
          React Native • AsyncStorage
        </Text>
        <Text style={styles.footerText}>
          Nguyễn Đức Dưỡng
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#EEF4FF'
  },

  container: {
    padding: 22,
    paddingTop: 50,
    paddingBottom: 35
  },

  loading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },

  loadingText: {
    fontSize: 17,
    color: '#2563EB'
  },

  header: {
    alignItems: 'center',
    marginBottom: 25
  },

  avatar: {
    width: 75,
    height: 75,
    borderRadius: 25,
    backgroundColor: '#2563EB',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12
  },

  avatarText: {
    fontSize: 38
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1E3A8A',
    letterSpacing: 1
  },

  subtitle: {
    color: '#64748B',
    marginTop: 6
  },

  statusCard: {
    backgroundColor: '#DBEAFE',
    borderRadius: 15,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 22
  },

  statusIcon: {
    fontSize: 25,
    color: '#2563EB',
    marginRight: 14,
    fontWeight: 'bold'
  },

  statusTitle: {
    color: '#1D4ED8',
    fontWeight: 'bold',
    fontSize: 15
  },

  statusText: {
    color: '#475569',
    fontSize: 12,
    marginTop: 5
  },

  form: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 18,
    elevation: 3
  },

  formTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#1E3A8A',
    marginBottom: 20
  },

  label: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#334155',
    marginBottom: 8,
    marginTop: 12
  },

  input: {
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 11,
    padding: 13,
    fontSize: 14,
    color: '#1E293B'
  },

  hobbyInput: {
    height: 85,
    textAlignVertical: 'top'
  },

  saveButton: {
    backgroundColor: '#2563EB',
    padding: 17,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 25
  },

  deleteButton: {
    backgroundColor: '#DC2626',
    padding: 17,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 12
  },

  buttonText: {
    color: 'white',
    fontSize: 15,
    fontWeight: 'bold'
  },

  footer: {
    alignItems: 'center',
    marginTop: 30
  },

  footerTitle: {
    color: '#2563EB',
    fontWeight: 'bold',
    fontSize: 15
  },

  footerText: {
    color: '#94A3B8',
    fontSize: 12,
    marginTop: 5
  }
});
