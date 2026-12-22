
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

export default function StudyControls({
  onPrevious,
  onNext,
  onRemember,
  onReview,
  isFirst,
  isLast,
}) {
  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <TouchableOpacity
          style={[styles.navButton, isFirst && styles.disabled]}
          onPress={onPrevious}
          disabled={isFirst}
        >
          <Text style={styles.navText}>← Quay lại</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.nextButton, isLast && styles.lastButton]}
          onPress={onNext}
        >
          <Text style={styles.nextText}>
            {isLast ? 'Hoàn thành ✓' : 'Tiếp theo →'}
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.row}>
        <TouchableOpacity
          style={styles.rememberButton}
          onPress={onRemember}
        >
          <Text style={styles.actionText}>✓ Đã nhớ</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.reviewButton}
          onPress={onReview}
        >
          <Text style={styles.actionText}>↻ Cần ôn tập</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 20,
    gap: 15,
  },
  row: {
    flexDirection: 'row',
    gap: 12,
  },
  navButton: {
    flex: 1,
    padding: 15,
    borderRadius: 14,
    backgroundColor: '#E8EAF6',
    alignItems: 'center',
  },
  nextButton: {
    flex: 1,
    padding: 15,
    borderRadius: 14,
    backgroundColor: '#2962FF',
    alignItems: 'center',
  },
  lastButton: {
    backgroundColor: '#00BFA5',
  },
  disabled: {
    opacity: 0.4,
  },
  navText: {
    color: '#263238',
    fontWeight: 'bold',
  },
  nextText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  rememberButton: {
    flex: 1,
    padding: 15,
    borderRadius: 14,
    backgroundColor: '#C8E6C9',
    alignItems: 'center',
  },
  reviewButton: {
    flex: 1,
    padding: 15,
    borderRadius: 14,
    backgroundColor: '#FFE0B2',
    alignItems: 'center',
  },
  actionText: {
    fontWeight: 'bold',
    color: '#263238',
  },
});
