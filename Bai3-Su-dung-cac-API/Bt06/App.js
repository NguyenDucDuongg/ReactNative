
import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Alert,
  AppState,
  PanResponder,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
} from 'react-native';

import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Clipboard from 'expo-clipboard';

const NOTES_KEY = 'offline_notes';
const DRAFT_KEY = 'offline_note_draft';

const CATEGORIES = ['Tất cả', 'Cá nhân', 'Học tập', 'Công việc'];

const COLORS = {
  primary: '#4F46E5',
  background: '#F5F6FA',
  text: '#1E293B',
  muted: '#94A3B8',
  white: '#FFFFFF',
};

function NoteCard({ note, onEdit, onDelete, onToggle }) {
  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => false,

      onMoveShouldSetPanResponder: (_, gesture) =>
        Math.abs(gesture.dx) > 12 &&
        Math.abs(gesture.dx) > Math.abs(gesture.dy),

      onPanResponderRelease: (_, gesture) => {
        if (gesture.dx < -70) {
          onDelete(note.id);
        } else if (gesture.dx > 70) {
          onToggle(note.id);
        }
      },
    })
  ).current;

  return (
    <View {...panResponder.panHandlers}>
      <TouchableOpacity
        style={styles.noteCard}
        activeOpacity={0.85}
        onPress={() => onEdit(note)}
      >
        <View style={styles.noteTop}>
          <Text style={styles.noteCategory}>{note.category}</Text>
          <TouchableOpacity onPress={() => onToggle(note.id)}>
            <Text style={styles.star}>
              {note.important ? '⭐' : '☆'}
            </Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.noteTitle} numberOfLines={1}>
          {note.title || 'Không có tiêu đề'}
        </Text>

        <Text style={styles.noteContent} numberOfLines={3}>
          {note.content}
        </Text>

        <View style={styles.noteBottom}>
          <Text style={styles.noteDate}>{note.date}</Text>
          <Text style={styles.swipeHint}>
            Vuốt ← xóa | Vuốt → quan trọng
          </Text>
        </View>
      </TouchableOpacity>
    </View>
  );
}

export default function App() {
  const [notes, setNotes] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('Tất cả');
  const [showEditor, setShowEditor] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [noteCategory, setNoteCategory] = useState('Cá nhân');

  const draftRef = useRef({ title: '', content: '', category: 'Cá nhân' });
  const notesRef = useRef([]);

  // Cập nhật bản nháp mới nhất
  useEffect(() => {
    draftRef.current = {
      title,
      content,
      category: noteCategory,
    };
  }, [title, content, noteCategory]);

  // Tải ghi chú và bản nháp khi mở ứng dụng
  useEffect(() => {
    const loadData = async () => {
      try {
        const savedNotes = await AsyncStorage.getItem(NOTES_KEY);
        const savedDraft = await AsyncStorage.getItem(DRAFT_KEY);

        if (savedNotes) {
          setNotes(JSON.parse(savedNotes));
        }

        if (savedDraft) {
          const draft = JSON.parse(savedDraft);
          setTitle(draft.title || '');
          setContent(draft.content || '');
          setNoteCategory(draft.category || 'Cá nhân');
        }
      } catch (error) {
        Alert.alert('Thông báo', 'Không thể tải dữ liệu ghi chú.');
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  // Lưu danh sách ghi chú
  useEffect(() => {
    notesRef.current = notes;

    if (!loading) {
      AsyncStorage.setItem(NOTES_KEY, JSON.stringify(notes))
        .catch(() => {
          Alert.alert('Lỗi', 'Không thể lưu ghi chú.');
        });
    }
  }, [notes, loading]);

  // Theo dõi Background và lưu bản nháp
  useEffect(() => {
    const subscription = AppState.addEventListener(
      'change',
      async (nextState) => {
        if (nextState === 'background' || nextState === 'inactive') {
          try {
            await AsyncStorage.setItem(
              DRAFT_KEY,
              JSON.stringify(draftRef.current)
            );
            Keyboard.dismiss();
          } catch (error) {
            console.log('Không thể lưu bản nháp:', error);
          }
        }

        if (nextState === 'active') {
          console.log('Ứng dụng đã quay lại Foreground');
        }
      }
    );

    return () => {
      subscription.remove();
    };
  }, []);

  // Lọc và tìm kiếm ghi chú
  const filteredNotes = notes.filter((note) => {
    const keyword = search.toLowerCase();

    const matchSearch =
      note.title.toLowerCase().includes(keyword) ||
      note.content.toLowerCase().includes(keyword);

    const matchCategory =
      category === 'Tất cả' || note.category === category;

    return matchSearch && matchCategory;
  });

  // Mở màn hình tạo ghi chú
  const openNewNote = () => {
    setEditingId(null);
    setTitle('');
    setContent('');
    setNoteCategory('Cá nhân');
    setShowEditor(true);
  };

  // Mở ghi chú để chỉnh sửa
  const openEditNote = (note) => {
    setEditingId(note.id);
    setTitle(note.title);
    setContent(note.content);
    setNoteCategory(note.category);
    setShowEditor(true);
  };

  // Lưu ghi chú
  const saveNote = async () => {
    if (!title.trim() && !content.trim()) {
      Alert.alert('Thông báo', 'Bạn chưa nhập nội dung ghi chú!');
      return;
    }

    const now = new Date().toLocaleString('vi-VN');

    if (editingId) {
      setNotes((oldNotes) =>
        oldNotes.map((note) =>
          note.id === editingId
            ? {
                ...note,
                title: title.trim(),
                content: content.trim(),
                category: noteCategory,
                date: now,
              }
            : note
        )
      );
    } else {
      const newNote = {
        id: Date.now().toString(),
        title: title.trim() || 'Không có tiêu đề',
        content: content.trim(),
        category: noteCategory,
        important: false,
        date: now,
      };

      setNotes((oldNotes) => [newNote, ...oldNotes]);
    }

    await AsyncStorage.setItem(
      DRAFT_KEY,
      JSON.stringify({ title: '', content: '', category: 'Cá nhân' })
    );

    setTitle('');
    setContent('');
    setNoteCategory('Cá nhân');
    setEditingId(null);
    setShowEditor(false);
    Keyboard.dismiss();
  };

  // Xóa ghi chú có xác nhận
  const deleteNote = (id) => {
    Alert.alert(
      'Xác nhận xóa',
      'Bạn có chắc chắn muốn xóa ghi chú này không?',
      [
        { text: 'Hủy', style: 'cancel' },
        {
          text: 'Xóa',
          style: 'destructive',
          onPress: () => {
            setNotes((oldNotes) =>
              oldNotes.filter((note) => note.id !== id)
            );
          },
        },
      ]
    );
  };

  // Đánh dấu quan trọng
  const toggleImportant = (id) => {
    setNotes((oldNotes) =>
      oldNotes.map((note) =>
        note.id === id
          ? { ...note, important: !note.important }
          : note
      )
    );
  };

  // Sao chép nội dung
  const copyNote = async () => {
    if (!content.trim()) {
      Alert.alert('Thông báo', 'Không có nội dung để sao chép.');
      return;
    }

    await Clipboard.setStringAsync(content);
    Alert.alert('Thành công', 'Đã sao chép nội dung ghi chú!');
  };

  // Dán nội dung Clipboard
  const pasteNote = async () => {
    const text = await Clipboard.getStringAsync();

    if (!text) {
      Alert.alert('Thông báo', 'Clipboard đang trống.');
      return;
    }

    setContent((oldContent) => oldContent + text);
  };

  const closeEditor = () => {
    Keyboard.dismiss();
    setShowEditor(false);
  };

  if (loading) {
    return (
      <View style={styles.loading}>
        <Text style={styles.loadingText}>Đang tải ghi chú...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#3730A3" />

      <View style={styles.header}>
        <Text style={styles.headerTitle}>📝 OfflineNoteApp</Text>
        <Text style={styles.headerSubtitle}>
          Không gian ghi chú của bạn
        </Text>

        <View style={styles.headerStats}>
          <View>
            <Text style={styles.statNumber}>{notes.length}</Text>
            <Text style={styles.statLabel}>Tổng ghi chú</Text>
          </View>

          <View>
            <Text style={styles.statNumber}>
              {notes.filter((n) => n.important).length}
            </Text>
            <Text style={styles.statLabel}>Quan trọng</Text>
          </View>
        </View>
      </View>

      {!showEditor ? (
        <>
          <View style={styles.searchBox}>
            <Text style={styles.searchIcon}>🔍</Text>
            <TextInput
              style={styles.searchInput}
              placeholder="Tìm kiếm ghi chú..."
              value={search}
              onChangeText={setSearch}
            />
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.categoryScroll}
            contentContainerStyle={styles.categoryList}
          >
            {CATEGORIES.map((item) => (
              <TouchableOpacity
                key={item}
                style={[
                  styles.categoryButton,
                  category === item && styles.categoryActive,
                ]}
                onPress={() => setCategory(item)}
              >
                <Text
                  style={[
                    styles.categoryText,
                    category === item && styles.categoryTextActive,
                  ]}
                >
                  {item}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          <ScrollView
            style={styles.list}
            contentContainerStyle={styles.listContent}
            keyboardShouldPersistTaps="handled"
          >
            <View style={styles.listHeader}>
              <Text style={styles.listTitle}>Ghi chú của tôi</Text>
              <Text style={styles.listCount}>
                {filteredNotes.length} ghi chú
              </Text>
            </View>

            {filteredNotes.length === 0 ? (
              <View style={styles.empty}>
                <Text style={styles.emptyIcon}>📒</Text>
                <Text style={styles.emptyTitle}>
                  Chưa có ghi chú nào
                </Text>
                <Text style={styles.emptyText}>
                  Hãy tạo ghi chú đầu tiên của bạn nhé!
                </Text>
              </View>
            ) : (
              filteredNotes.map((note) => (
                <NoteCard
                  key={note.id}
                  note={note}
                  onEdit={openEditNote}
                  onDelete={deleteNote}
                  onToggle={toggleImportant}
                />
              ))
            )}
          </ScrollView>

          <TouchableOpacity
            style={styles.addButton}
            onPress={openNewNote}
          >
            <Text style={styles.addButtonText}>＋ Tạo ghi chú mới</Text>
          </TouchableOpacity>
        </>
      ) : (
        <KeyboardAvoidingView
          style={styles.editor}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
          <View style={styles.editorHeader}>
            <TouchableOpacity onPress={closeEditor}>
              <Text style={styles.backButton}>‹ Quay lại</Text>
            </TouchableOpacity>

            <Text style={styles.editorHeading}>
              {editingId ? 'Chỉnh sửa ghi chú' : 'Ghi chú mới'}
            </Text>
          </View>

          <ScrollView
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={styles.editorContent}
          >
            <Text style={styles.fieldLabel}>Tiêu đề</Text>
            <TextInput
              style={styles.titleInput}
              placeholder="Nhập tiêu đề ghi chú..."
              value={title}
              onChangeText={setTitle}
              maxLength={100}
            />

            <Text style={styles.fieldLabel}>Phân loại</Text>
            <View style={styles.editorCategories}>
              {CATEGORIES.filter((c) => c !== 'Tất cả').map((item) => (
                <TouchableOpacity
                  key={item}
                  style={[
                    styles.editorCategory,
                    noteCategory === item && styles.editorCategoryActive,
                  ]}
                  onPress={() => setNoteCategory(item)}
                >
                  <Text
                    style={[
                      styles.editorCategoryText,
                      noteCategory === item &&
                        styles.editorCategoryTextActive,
                    ]}
                  >
                    {item}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <Text style={styles.fieldLabel}>Nội dung</Text>
            <TextInput
              style={styles.contentInput}
              placeholder="Viết nội dung ghi chú tại đây..."
              value={content}
              onChangeText={setContent}
              multiline
              textAlignVertical="top"
            />

            <Text style={styles.characterCount}>
              {content.length} ký tự
            </Text>

            <View style={styles.clipboardRow}>
              <TouchableOpacity
                style={styles.clipboardButton}
                onPress={copyNote}
              >
                <Text style={styles.clipboardText}>📋 Sao chép</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.clipboardButton}
                onPress={pasteNote}
              >
                <Text style={styles.clipboardText}>📥 Dán</Text>
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              style={styles.saveButton}
              onPress={saveNote}
            >
              <Text style={styles.saveButtonText}>
                💾 Lưu ghi chú
              </Text>
            </TouchableOpacity>

            {editingId && (
              <TouchableOpacity
                style={styles.deleteButton}
                onPress={() => deleteNote(editingId)}
              >
                <Text style={styles.deleteButtonText}>
                  🗑 Xóa ghi chú
                </Text>
              </TouchableOpacity>
            )}
          </ScrollView>
        </KeyboardAvoidingView>
      )}

      <View style={styles.footer}>
        <Text style={styles.footerText}>
          🔒 Dữ liệu được lưu trên thiết bị
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F6FA',
  },
  loading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F5F6FA',
  },
  loadingText: {
    fontSize: 16,
    color: '#4F46E5',
  },
  header: {
    backgroundColor: '#3730A3',
    paddingTop: 45,
    paddingHorizontal: 22,
    paddingBottom: 24,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 25,
    fontWeight: 'bold',
  },
  headerSubtitle: {
    color: '#C7D2FE',
    marginTop: 5,
    fontSize: 14,
  },
  headerStats: {
    flexDirection: 'row',
    gap: 45,
    marginTop: 22,
  },
  statNumber: {
    color: '#FFFFFF',
    fontSize: 25,
    fontWeight: 'bold',
  },
  statLabel: {
    color: '#C7D2FE',
    fontSize: 12,
    marginTop: 3,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    marginHorizontal: 18,
    marginTop: 18,
    borderRadius: 13,
    paddingHorizontal: 14,
    height: 48,
  },
  searchIcon: {
    fontSize: 18,
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: '#1E293B',
  },
  categoryScroll: {
    maxHeight: 52,
    marginTop: 12,
  },
  categoryList: {
    paddingHorizontal: 18,
    gap: 9,
    alignItems: 'center',
  },
  categoryButton: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 17,
    paddingVertical: 10,
    borderRadius: 20,
  },
  categoryActive: {
    backgroundColor: '#4F46E5',
  },
  categoryText: {
    color: '#64748B',
    fontSize: 13,
    fontWeight: '600',
  },
  categoryTextActive: {
    color: '#FFFFFF',
  },
  list: {
    flex: 1,
    marginTop: 14,
  },
  listContent: {
    paddingHorizontal: 18,
    paddingBottom: 15,
  },
  listHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 13,
  },
  listTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1E293B',
  },
  listCount: {
    color: '#94A3B8',
    fontSize: 12,
  },
  noteCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 16,
    marginBottom: 12,
    elevation: 2,
  },
  noteTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  noteCategory: {
    color: '#4F46E5',
    backgroundColor: '#EEF2FF',
    overflow: 'hidden',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 10,
    fontSize: 11,
    fontWeight: 'bold',
  },
  star: {
    fontSize: 21,
  },
  noteTitle: {
    color: '#1E293B',
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 12,
  },
  noteContent: {
    color: '#64748B',
    fontSize: 13,
    lineHeight: 20,
    marginTop: 7,
  },
  noteBottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 13,
  },
  noteDate: {
    color: '#94A3B8',
    fontSize: 10,
  },
  swipeHint: {
    color: '#A5B4FC',
    fontSize: 9,
  },
  empty: {
    alignItems: 'center',
    paddingVertical: 55,
  },
  emptyIcon: {
    fontSize: 48,
  },
  emptyTitle: {
    color: '#334155',
    fontWeight: 'bold',
    fontSize: 16,
    marginTop: 12,
  },
  emptyText: {
    color: '#94A3B8',
    fontSize: 12,
    marginTop: 7,
  },
  addButton: {
    backgroundColor: '#4F46E5',
    marginHorizontal: 18,
    marginBottom: 12,
    padding: 16,
    borderRadius: 13,
    alignItems: 'center',
  },
  addButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 'bold',
  },
  editor: {
    flex: 1,
    paddingHorizontal: 18,
    paddingTop: 18,
  },
  editorHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 22,
  },
  backButton: {
    color: '#4F46E5',
    fontSize: 14,
    fontWeight: '600',
  },
  editorHeading: {
    color: '#1E293B',
    fontWeight: 'bold',
    fontSize: 18,
    marginLeft: 20,
  },
  editorContent: {
    paddingBottom: 25,
  },
  fieldLabel: {
    color: '#334155',
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 9,
    marginTop: 13,
  },
  titleInput: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 14,
    fontSize: 14,
    color: '#1E293B',
  },
  editorCategories: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  editorCategory: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 10,
  },
  editorCategoryActive: {
    backgroundColor: '#4F46E5',
  },
  editorCategoryText: {
    color: '#64748B',
    fontSize: 12,
  },
  editorCategoryTextActive: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  contentInput: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 14,
    minHeight: 180,
    fontSize: 14,
    color: '#1E293B',
  },
  characterCount: {
    color: '#94A3B8',
    fontSize: 11,
    textAlign: 'right',
    marginTop: 6,
  },
  clipboardRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 16,
  },
  clipboardButton: {
    flex: 1,
    backgroundColor: '#E0E7FF',
    padding: 13,
    borderRadius: 10,
    alignItems: 'center',
  },
  clipboardText: {
    color: '#4338CA',
    fontWeight: 'bold',
    fontSize: 12,
  },
  saveButton: {
    backgroundColor: '#4F46E5',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 20,
  },
  saveButtonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 15,
  },
  deleteButton: {
    backgroundColor: '#FEE2E2',
    padding: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 10,
  },
  deleteButtonText: {
    color: '#DC2626',
    fontWeight: 'bold',
  },
  footer: {
    alignItems: 'center',
    paddingVertical: 10,
  },
  footerText: {
    color: '#94A3B8',
    fontSize: 11,
  },
});
