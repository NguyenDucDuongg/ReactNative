import React, { useEffect, useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  ScrollView, StyleSheet, ActivityIndicator, Alert
} from 'react-native';

import * as DB from './database/database';
import StudentForm from './components/StudentForm';
import StudentList from './components/StudentList';
import ClassList from './components/ClassList';

export default function App() {
  const [page, setPage] = useState('students');
  const [students, setStudents] = useState([]);
  const [classes, setClasses] = useState([]);
  const [search, setSearch] = useState('');
  const [classFilter, setClassFilter] = useState('all');
  const [sort, setSort] = useState('name');
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(true);

  async function refresh() {
    const classData = await DB.getClasses();
    const studentData = await DB.getStudents(search, classFilter, sort);

    setClasses(classData);
    setStudents(studentData);
  }

  useEffect(() => {
    async function start() {
      try {
        await DB.initDatabase();
        await refresh();
      } catch (error) {
        Alert.alert('Lỗi cơ sở dữ liệu', String(error));
      } finally {
        setLoading(false);
      }
    }

    start();
  }, []);

  useEffect(() => {
    if (!loading) {
      refresh();
    }
  }, [search, classFilter, sort]);

  async function saveStudent(data) {
    if (editing) {
      await DB.updateStudent(editing.id, data);
      setEditing(null);
    } else {
      await DB.addStudent(data);
    }

    await refresh();
  }

  function removeStudent(id) {
    Alert.alert('Xác nhận', 'Bạn có muốn xóa sinh viên này không?', [
      { text: 'Hủy', style: 'cancel' },
      {
        text: 'Xóa',
        style: 'destructive',
        onPress: async () => {
          try {
            await DB.deleteStudent(id);
            await refresh();
          } catch (error) {
            Alert.alert('Lỗi', 'Không thể xóa sinh viên.');
          }
        }
      }
    ]);
  }

  function removeClass(id) {
    Alert.alert(
      'Xác nhận',
      'Xóa lớp sẽ xóa cả sinh viên thuộc lớp đó. Bạn có chắc không?',
      [
        { text: 'Hủy', style: 'cancel' },
        {
          text: 'Xóa',
          style: 'destructive',
          onPress: async () => {
            try {
              await DB.deleteClass(id);
              if (String(classFilter) === String(id)) {
                setClassFilter('all');
              }
              await refresh();
            } catch (error) {
              Alert.alert('Lỗi', 'Không thể xóa lớp.');
            }
          }
        }
      ]
    );
  }

  async function createClass(name) {
    await DB.addClass(name);
    await refresh();
  }

  if (loading) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color="#1976d2" />
        <Text>Đang khởi tạo StudentApp...</Text>
      </View>
    );
  }

  const totalStudents = classes.reduce(
    (total, item) => total + item.student_count, 0
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>🎓 Student Manager</Text>
        <Text style={styles.subtitle}>Ứng dụng quản lý sinh viên</Text>
      </View>

      <View style={styles.menu}>
        <TouchableOpacity
          style={[styles.menuButton, page === 'students' && styles.active]}
          onPress={() => setPage('students')}
        >
          <Text style={styles.menuText}>Sinh viên</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.menuButton, page === 'classes' && styles.active]}
          onPress={() => setPage('classes')}
        >
          <Text style={styles.menuText}>Lớp học</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.menuButton, page === 'stats' && styles.active]}
          onPress={() => setPage('stats')}
        >
          <Text style={styles.menuText}>Thống kê</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} keyboardShouldPersistTaps="handled">
        {page === 'students' && (
          <>
            <StudentForm
              classes={classes}
              editing={editing}
              onSave={saveStudent}
              onCancel={() => setEditing(null)}
            />

            <Text style={styles.sectionTitle}>🔎 Tìm kiếm sinh viên</Text>
            <TextInput
              style={styles.search}
              placeholder="Nhập mã hoặc họ tên..."
              value={search}
              onChangeText={setSearch}
            />

            <Text style={styles.sectionTitle}>Lọc theo lớp:</Text>
            <View style={styles.filters}>
              <TouchableOpacity
                style={[styles.filterButton, classFilter === 'all' && styles.activeFilter]}
                onPress={() => setClassFilter('all')}
              >
                <Text>Tất cả</Text>
              </TouchableOpacity>

              {classes.map(item => (
                <TouchableOpacity
                  key={item.id}
                  style={[
                    styles.filterButton,
                    String(classFilter) === String(item.id) && styles.activeFilter
                  ]}
                  onPress={() => setClassFilter(String(item.id))}
                >
                  <Text>{item.name}</Text>
                </TouchableOpacity>
              ))}
            </View>

            <Text style={styles.sectionTitle}>Sắp xếp:</Text>
            <View style={styles.filters}>
              <TouchableOpacity
                style={[styles.filterButton, sort === 'name' && styles.activeFilter]}
                onPress={() => setSort('name')}
              >
                <Text>Theo tên</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.filterButton, sort === 'score' && styles.activeFilter]}
                onPress={() => setSort('score')}
              >
                <Text>Theo điểm</Text>
              </TouchableOpacity>
            </View>

            <Text style={styles.sectionTitle}>
              Danh sách sinh viên ({students.length})
            </Text>

            <StudentList
              students={students}
              onEdit={student => setEditing(student)}
              onDelete={removeStudent}
            />
          </>
        )}

        {page === 'classes' && (
          <ClassList
            classes={classes}
            onAdd={createClass}
            onDelete={removeClass}
          />
        )}

        {page === 'stats' && (
          <View>
            <Text style={styles.sectionTitle}>📊 Thống kê tổng quan</Text>

            <View style={styles.statCard}>
              <Text style={styles.statNumber}>{classes.length}</Text>
              <Text>Số lớp học</Text>
            </View>

            <View style={styles.statCard}>
              <Text style={styles.statNumber}>{totalStudents}</Text>
              <Text>Tổng số sinh viên</Text>
            </View>

            <Text style={styles.sectionTitle}>Thống kê từng lớp</Text>

            {classes.map(item => (
              <View key={item.id} style={styles.statRow}>
                <Text style={styles.statName}>{item.name}</Text>
                <Text>Số sinh viên: {item.student_count}</Text>
                <Text>Điểm trung bình: {item.average_score ?? 'Chưa có'}</Text>
              </View>
            ))}
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#eef3f8' },
  header: { backgroundColor: '#1976d2', padding: 20, paddingTop: 45 },
  title: { color: '#fff', fontSize: 23, fontWeight: 'bold' },
  subtitle: { color: '#e3f2fd', marginTop: 5 },
  menu: { flexDirection: 'row', backgroundColor: '#fff', padding: 6 },
  menuButton: { flex: 1, padding: 11, alignItems: 'center', borderRadius: 8 },
  active: { backgroundColor: '#1976d2' },
  menuText: { fontWeight: 'bold', color: '#222' },
  content: { flex: 1, padding: 12 },
  sectionTitle: { fontSize: 17, fontWeight: 'bold', marginTop: 12, marginBottom: 9 },
  search: { backgroundColor: '#fff', borderWidth: 1, borderColor: '#ddd', padding: 12, borderRadius: 8 },
  filters: { flexDirection: 'row', flexWrap: 'wrap', gap: 7 },
  filterButton: { backgroundColor: '#fff', padding: 9, borderRadius: 7, marginBottom: 5 },
  activeFilter: { backgroundColor: '#bbdefb' },
  statCard: { backgroundColor: '#fff', padding: 18, borderRadius: 10, marginBottom: 10, alignItems: 'center' },
  statNumber: { fontSize: 28, fontWeight: 'bold', color: '#1976d2' },
  statRow: { backgroundColor: '#fff', padding: 14, borderRadius: 10, marginBottom: 9 },
  statName: { fontSize: 16, fontWeight: 'bold', marginBottom: 5 },
  loading: { flex: 1, justifyContent: 'center', alignItems: 'center', gap: 10 }
});
