import React from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet
} from 'react-native';

export default function StudentList({ students, onEdit, onDelete }) {
  return (
    <View>
      {students.length === 0 ? (
        <Text style={styles.empty}>Không tìm thấy sinh viên.</Text>
      ) : (
        students.map(student => (
          <View key={student.id} style={styles.card}>
            <Text style={styles.name}>{student.fullname}</Text>
            <Text>Mã sinh viên: {student.code}</Text>
            <Text>Lớp: {student.class_name}</Text>
            <Text>Email: {student.email || 'Chưa có'}</Text>
            <Text>Điện thoại: {student.phone || 'Chưa có'}</Text>
            <Text style={styles.score}>Điểm: {student.score}</Text>

            <View style={styles.row}>
              <TouchableOpacity
                style={styles.edit}
                onPress={() => onEdit(student)}
              >
                <Text style={styles.buttonText}>Sửa</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.delete}
                onPress={() => onDelete(student.id)}
              >
                <Text style={styles.buttonText}>Xóa</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    padding: 14,
    borderRadius: 10,
    marginBottom: 10,
    borderLeftWidth: 4,
    borderLeftColor: '#1976d2'
  },
  name: { fontSize: 17, fontWeight: 'bold', marginBottom: 6 },
  score: { fontWeight: 'bold', color: '#1976d2', marginTop: 5 },
  row: { flexDirection: 'row', marginTop: 10, gap: 10 },
  edit: { backgroundColor: '#1976d2', padding: 9, borderRadius: 6 },
  delete: { backgroundColor: '#e53935', padding: 9, borderRadius: 6 },
  buttonText: { color: '#fff', fontWeight: 'bold' },
  empty: { textAlign: 'center', padding: 20, color: '#777' }
});
