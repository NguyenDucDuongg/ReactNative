
import React, { useEffect, useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  FlatList, StyleSheet, Alert, Modal, ScrollView
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = 'MY_NOTEBOOK';
const BACKUP_KEY = 'MY_NOTEBOOK_BACKUP';

const categories = ['Học tập', 'Công việc', 'Cá nhân', 'Khác'];

const sampleNotes = [
  {
    id: '1',
    title: 'Học React Native',
    content: 'Ôn tập các component cơ bản.',
    category: 'Học tập',
    date: new Date().toLocaleDateString('vi-VN')
  },
  {
    id: '2',
    title: 'Bài tập lập trình',
    content: 'Hoàn thành bài thực hành.',
    category: 'Học tập',
    date: new Date().toLocaleDateString('vi-VN')
  }
];

export default function App() {
  const [notes, setNotes] = useState([]);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Tất cả');
  const [modalVisible, setModalVisible] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState('Học tập');

  useEffect(() => {
    loadNotes();
  }, []);

  const loadNotes = async () => {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEY);

      if (data) {
        const parsed = JSON.parse(data);
        if (Array.isArray(parsed)) {
          setNotes(parsed);
        } else {
          setNotes(sampleNotes);
        }
      } else {
        setNotes(sampleNotes);
        await AsyncStorage.setItem(
          STORAGE_KEY,
          JSON.stringify(sampleNotes)
        );
      }
    } catch (error) {
      Alert.alert('Thông báo', 'Không đọc được dữ liệu ghi chú.');
      setNotes(sampleNotes);
    }
  };

  const saveNotes = async (newNotes) => {
    try {
      await AsyncStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(newNotes)
      );
      setNotes(newNotes);
    } catch (error) {
      Alert.alert('Lỗi', 'Không thể lưu ghi chú.');
    }
  };

  const openAdd = () => {
    setEditingId(null);
    setTitle('');
    setContent('');
    setCategory('Học tập');
    setModalVisible(true);
  };

  const openEdit = (note) => {
    setEditingId(note.id);
    setTitle(note.title);
    setContent(note.content);
    setCategory(note.category);
    setModalVisible(true);
  };

  const handleSave = async () => {
    if (!title.trim() || !content.trim()) {
      Alert.alert('Thông báo', 'Vui lòng nhập tiêu đề và nội dung.');
      return;
    }

    let newNotes;

    if (editingId) {
      newNotes = notes.map(note =>
        note.id === editingId
          ? {
              ...note,
              title: title.trim(),
              content: content.trim(),
              category,
              date: new Date().toLocaleDateString('vi-VN')
            }
          : note
      );
    } else {
      const newNote = {
        id: Date.now().toString(),
        title: title.trim(),
        content: content.trim(),
        category,
        date: new Date().toLocaleDateString('vi-VN')
      };
      newNotes = [newNote, ...notes];
    }

    await saveNotes(newNotes);
    setModalVisible(false);
  };

  const deleteNote = (id) => {
    Alert.alert('Xác nhận', 'Bạn có muốn xóa ghi chú này không?', [
      { text: 'Hủy', style: 'cancel' },
      {
        text: 'Xóa',
        style: 'destructive',
        onPress: () => saveNotes(notes.filter(n => n.id !== id))
      }
    ]);
  };

  const backupNotes = async () => {
    try {
      await AsyncStorage.setItem(
        BACKUP_KEY,
        JSON.stringify(notes)
      );
      Alert.alert('Thành công', 'Đã sao lưu ghi chú!');
    } catch (error) {
      Alert.alert('Lỗi', 'Không thể sao lưu dữ liệu.');
    }
  };

  const restoreNotes = async () => {
    try {
      const backup = await AsyncStorage.getItem(BACKUP_KEY);

      if (!backup) {
        Alert.alert('Thông báo', 'Chưa có bản sao lưu.');
        return;
      }

      const parsed = JSON.parse(backup);

      if (!Array.isArray(parsed)) {
        throw new Error('Dữ liệu sao lưu không hợp lệ');
      }

      await saveNotes(parsed);
      Alert.alert('Thành công', 'Đã khôi phục dữ liệu!');
    } catch (error) {
      Alert.alert('Lỗi', 'Dữ liệu sao lưu không hợp lệ.');
    }
  };

  const clearNotes = () => {
    Alert.alert('Xác nhận', 'Bạn có muốn xóa tất cả ghi chú?', [
      { text: 'Hủy', style: 'cancel' },
      {
        text: 'Xóa tất cả',
        style: 'destructive',
        onPress: () => saveNotes([])
      }
    ]);
  };

  const filteredNotes = notes.filter(note => {
    const matchSearch =
      note.title.toLowerCase().includes(search.toLowerCase()) ||
      note.content.toLowerCase().includes(search.toLowerCase());

    const matchCategory =
      selectedCategory === 'Tất cả' ||
      note.category === selectedCategory;

    return matchSearch && matchCategory;
  });

  const countCategory = (name) =>
    notes.filter(note => note.category === name).length;

  const renderNote = ({ item }) => (
    <View style={styles.noteCard}>
      <View style={{ flex: 1 }}>
        <Text style={styles.noteTitle}>{item.title}</Text>
        <Text style={styles.noteContent}>{item.content}</Text>
        <Text style={styles.noteInfo}>
          {item.category} • {item.date}
        </Text>
      </View>

      <View style={styles.actions}>
        <TouchableOpacity onPress={() => openEdit(item)}>
          <Text style={styles.edit}>Sửa</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => deleteNote(item.id)}>
          <Text style={styles.delete}>Xóa</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>📒 My Notebook</Text>
      <Text style={styles.subtitle}>Quản lý ghi chú cá nhân</Text>

      <View style={styles.stats}>
        <Text style={styles.statText}>
          Tổng ghi chú: {notes.length}
        </Text>
        {categories.map(item => (
          <Text key={item} style={styles.statText}>
            {item}: {countCategory(item)}
          </Text>
        ))}
      </View>

      <TextInput
        style={styles.search}
        placeholder="🔍 Tìm kiếm ghi chú..."
        value={search}
        onChangeText={setSearch}
      />

      <ScrollView horizontal showsHorizontalScrollIndicator={false}
        style={styles.categoryList}>
        {['Tất cả', ...categories].map(item => (
          <TouchableOpacity
            key={item}
            style={[
              styles.categoryButton,
              selectedCategory === item && styles.categoryActive
            ]}
            onPress={() => setSelectedCategory(item)}
          >
            <Text style={[
              styles.categoryText,
              selectedCategory === item && styles.categoryTextActive
            ]}>
              {item}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <View style={styles.toolbar}>
        <TouchableOpacity style={styles.addButton} onPress={openAdd}>
          <Text style={styles.buttonText}>+ Thêm ghi chú</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.backupButton} onPress={backupNotes}>
          <Text style={styles.buttonText}>Sao lưu</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.restoreButton} onPress={restoreNotes}>
          <Text style={styles.buttonText}>Khôi phục</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity onPress={clearNotes} style={styles.clearButton}>
        <Text style={styles.clearText}>Xóa tất cả ghi chú</Text>
      </TouchableOpacity>

      <FlatList
        data={filteredNotes}
        keyExtractor={item => item.id}
        renderItem={renderNote}
        ListEmptyComponent={
          <Text style={styles.empty}>Chưa có ghi chú nào.</Text>
        }
      />

      <Modal visible={modalVisible} animationType="slide">
        <ScrollView style={styles.modalContainer}>
          <Text style={styles.modalTitle}>
            {editingId ? 'Sửa ghi chú' : 'Thêm ghi chú'}
          </Text>

          <TextInput
            style={styles.input}
            placeholder="Tiêu đề ghi chú"
            value={title}
            onChangeText={setTitle}
          />

          <TextInput
            style={[styles.input, styles.contentInput]}
            placeholder="Nội dung ghi chú"
            value={content}
            onChangeText={setContent}
            multiline
          />

          <Text style={styles.label}>Chọn danh mục:</Text>

          {categories.map(item => (
            <TouchableOpacity
              key={item}
              style={[
                styles.option,
                category === item && styles.optionActive
              ]}
              onPress={() => setCategory(item)}
            >
              <Text>{category === item ? '✓ ' : ''}{item}</Text>
            </TouchableOpacity>
          ))}

          <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
            <Text style={styles.buttonText}>Lưu ghi chú</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.cancelButton}
            onPress={() => setModalVisible(false)}
          >
            <Text style={styles.buttonText}>Hủy</Text>
          </TouchableOpacity>
        </ScrollView>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F5FA',
    padding: 16,
    paddingTop: 45
  },
  header: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#263B70'
  },
  subtitle: {
    color: '#777',
    marginBottom: 15
  },
  stats: {
    backgroundColor: 'white',
    padding: 12,
    borderRadius: 12,
    marginBottom: 12
  },
  statText: {
    fontSize: 13,
    color: '#344767',
    marginVertical: 2
  },
  search: {
    backgroundColor: 'white',
    padding: 13,
    borderRadius: 10,
    marginBottom: 10
  },
  categoryList: {
    maxHeight: 45,
    marginBottom: 10
  },
  categoryButton: {
    backgroundColor: '#E1E7F0',
    padding: 10,
    borderRadius: 20,
    marginRight: 8
  },
  categoryActive: {
    backgroundColor: '#3156A3'
  },
  categoryText: {
    color: '#333'
  },
  categoryTextActive: {
    color: 'white'
  },
  toolbar: {
    flexDirection: 'row',
    gap: 6,
    marginBottom: 8
  },
  addButton: {
    flex: 1,
    backgroundColor: '#3156A3',
    padding: 11,
    borderRadius: 8
  },
  backupButton: {
    backgroundColor: '#159B76',
    padding: 11,
    borderRadius: 8
  },
  restoreButton: {
    backgroundColor: '#E18A27',
    padding: 11,
    borderRadius: 8
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center'
  },
  clearButton: {
    alignSelf: 'flex-end',
    padding: 8
  },
  clearText: {
    color: '#D33',
    fontWeight: 'bold'
  },
  noteCard: {
    backgroundColor: 'white',
    padding: 14,
    borderRadius: 12,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center'
  },
  noteTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#263B70'
  },
  noteContent: {
    color: '#555',
    marginVertical: 6
  },
  noteInfo: {
    fontSize: 12,
    color: '#888'
  },
  actions: {
    gap: 12,
    marginLeft: 10
  },
  edit: {
    color: '#2865C7',
    fontWeight: 'bold'
  },
  delete: {
    color: '#D33',
    fontWeight: 'bold'
  },
  empty: {
    textAlign: 'center',
    color: '#888',
    marginTop: 30
  },
  modalContainer: {
    flex: 1,
    padding: 20,
    paddingTop: 45,
    backgroundColor: '#F2F5FA'
  },
  modalTitle: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#263B70',
    marginBottom: 20
  },
  input: {
    backgroundColor: 'white',
    padding: 14,
    borderRadius: 10,
    marginBottom: 12
  },
  contentInput: {
    height: 130,
    textAlignVertical: 'top'
  },
  label: {
    fontWeight: 'bold',
    marginBottom: 10
  },
  option: {
    backgroundColor: 'white',
    padding: 13,
    borderRadius: 8,
    marginBottom: 8
  },
  optionActive: {
    borderWidth: 2,
    borderColor: '#3156A3'
  },
  saveButton: {
    backgroundColor: '#3156A3',
    padding: 15,
    borderRadius: 10,
    marginTop: 15
  },
  cancelButton: {
    backgroundColor: '#777',
    padding: 15,
    borderRadius: 10,
    marginTop: 10,
    marginBottom: 30
  }
});
