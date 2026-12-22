
import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView
} from 'react-native';

const courses = [
  { id: 1, name: 'React Native cơ bản', teacher: 'Nguyễn Văn Sĩ', description: 'Làm quen với React Native và xây dựng ứng dụng di động.' },
  { id: 2, name: 'JavaScript nâng cao', teacher: 'Trần Minh Tuấn', description: 'Tìm hiểu các kiến thức JavaScript nâng cao.' },
  { id: 3, name: 'Thiết kế giao diện', teacher: 'Lê Hoàng Nam', description: 'Học cách thiết kế giao diện ứng dụng thân thiện.' },
  { id: 4, name: 'NodeJS và Express', teacher: 'Phạm Quốc Bảo', description: 'Xây dựng máy chủ và API với NodeJS.' },
  { id: 5, name: 'Cơ sở dữ liệu', teacher: 'Nguyễn Thị Mai', description: 'Tìm hiểu cách lưu trữ và quản lý dữ liệu.' },
];

export default function App() {
  const [screen, setScreen] = useState('home');
  const [selectedCourse, setSelectedCourse] = useState(null);

  const openDetail = (course) => {
    setSelectedCourse(course);
    setScreen('detail');
  };

  return (
    <View style={styles.container}>
      {screen === 'home' && (
        <View style={styles.center}>
          <Text style={styles.logo}>📚</Text>
          <Text style={styles.title}>MultiScreenApp</Text>
          <Text style={styles.subtitle}>
            Ứng dụng quản lý khóa học
          </Text>

          <TouchableOpacity
            style={styles.button}
            onPress={() => setScreen('list')}
          >
            <Text style={styles.buttonText}>Khám phá khóa học</Text>
          </TouchableOpacity>
        </View>
      )}

      {screen === 'list' && (
        <ScrollView>
          <Text style={styles.title}>Danh sách khóa học</Text>
          {courses.map((course) => (
            <TouchableOpacity
              key={course.id}
              style={styles.card}
              onPress={() => openDetail(course)}
            >
              <Text style={styles.courseName}>{course.name}</Text>
              <Text style={styles.teacher}>Giảng viên: {course.teacher}</Text>
              <Text style={styles.link}>Xem chi tiết →</Text>
            </TouchableOpacity>
          ))}

          <TouchableOpacity
            style={styles.backButton}
            onPress={() => setScreen('home')}
          >
            <Text style={styles.buttonText}>← Trang chủ</Text>
          </TouchableOpacity>
        </ScrollView>
      )}

      {screen === 'detail' && selectedCourse && (
        <View>
          <Text style={styles.title}>Chi tiết khóa học</Text>
          <View style={styles.detailCard}>
            <Text style={styles.courseName}>
              {selectedCourse.name}
            </Text>
            <Text style={styles.teacher}>
              Giảng viên: {selectedCourse.teacher}
            </Text>
            <Text style={styles.description}>
              {selectedCourse.description}
            </Text>
          </View>

          <TouchableOpacity
            style={styles.button}
            onPress={() => setScreen('list')}
          >
            <Text style={styles.buttonText}>← Quay lại danh sách</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F1F5F9',
    padding: 20,
    paddingTop: 60,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    fontSize: 65,
    marginBottom: 15,
  },
  title: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#1E3A8A',
    marginBottom: 15,
  },
  subtitle: {
    fontSize: 16,
    color: '#64748B',
    marginBottom: 30,
  },
  button: {
    backgroundColor: '#2563EB',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 15,
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 16,
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 12,
    marginBottom: 14,
  },
  detailCard: {
    backgroundColor: '#FFFFFF',
    padding: 22,
    borderRadius: 15,
    marginTop: 15,
  },
  courseName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1E40AF',
    marginBottom: 10,
  },
  teacher: {
    color: '#475569',
    fontSize: 14,
    marginBottom: 10,
  },
  description: {
    color: '#334155',
    fontSize: 16,
    lineHeight: 24,
  },
  link: {
    color: '#2563EB',
    fontWeight: 'bold',
  },
  backButton: {
    backgroundColor: '#64748B',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 25,
  },
});
