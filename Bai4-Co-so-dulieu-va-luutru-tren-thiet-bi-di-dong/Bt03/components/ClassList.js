import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, StyleSheet
} from 'react-native';

export default function ClassList({ classes, onAdd, onDelete }) {
  const [name, setName] = useState('');

  async function add() {
    if (!name.trim()) {
      alert('Vui lòng nhập tên lớp!');
      return;
    }

    try {
      await onAdd(name);
      setName('');
    } catch (error) {
      alert('Tên lớp đã tồn tại hoặc không thể thêm!');
    }
  }

  return (
    <View>
      <View style={styles.box}>
        <Text style={styles.heading}>➕ Thêm lớp học</Text>

        <TextInput
          style={styles.input}
          placeholder="Nhập tên lớp"
          value={name}
          onChangeText={setName}
        />

        <TouchableOpacity style={styles.add} onPress={add}>
          <Text style={styles.buttonText}>Thêm lớp</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.heading}>📚 Danh sách lớp học</Text>

      {classes.map(item => (
        <View key={item.id} style={styles.card}>
          <Text style={styles.name}>{item.name}</Text>
          <Text>Số sinh viên: {item.student_count}</Text>
          <Text>
            Điểm trung bình: {item.average_score ?? 'Chưa có dữ liệu'}
          </Text>

          <TouchableOpacity
            style={styles.delete}
            onPress={() => onDelete(item.id)}
          >
            <Text style={styles.buttonText}>Xóa lớp</Text>
          </TouchableOpacity>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  box: { backgroundColor: '#fff', padding: 15, borderRadius: 10, marginBottom: 18 },
  heading: { fontSize: 18, fontWeight: 'bold', marginBottom: 12 },
  input: { borderWidth: 1, borderColor: '#ddd', padding: 11, borderRadius: 8 },
  add: { backgroundColor: '#1976d2', padding: 12, borderRadius: 8, marginTop: 10, alignItems: 'center' },
  card: { backgroundColor: '#fff', padding: 14, borderRadius: 10, marginBottom: 10 },
  name: { fontSize: 17, fontWeight: 'bold', marginBottom: 6 },
  delete: { backgroundColor: '#e53935', padding: 9, borderRadius: 6, alignSelf: 'flex-start', marginTop: 10 },
  buttonText: { color: '#fff', fontWeight: 'bold' }
});
