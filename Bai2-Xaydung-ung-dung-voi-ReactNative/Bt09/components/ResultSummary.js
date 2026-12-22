
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

export default function ResultSummary({
  remembered,
  review,
  total,
  onRestart,
}) {
  const percentage = total > 0
    ? Math.round((remembered / total) * 100)
    : 0;

  return (
    <View style={styles.container}>
      <Text style={styles.emoji}>🎉</Text>

      <Text style={styles.title}>
        Hoàn thành xuất sắc!
      </Text>

      <Text style={styles.subtitle}>
        Bạn đã hoàn thành bộ từ vựng.
      </Text>

      <View style={styles.scoreBox}>
        <Text style={styles.score}>{percentage}%</Text>
        <Text style={styles.scoreLabel}>Tỷ lệ đã nhớ</Text>
      </View>

      <View style={styles.stats}>
        <View style={styles.statCard}>
          <Text style={styles.statIcon}>✅</Text>
          <Text style={styles.statNumber}>{remembered}</Text>
          <Text style={styles.statLabel}>Đã nhớ</Text>
        </View>

        <View style={styles.statCard}>
          <Text style={styles.statIcon}>📚</Text>
          <Text style={styles.statNumber}>{review}</Text>
          <Text style={styles.statLabel}>Cần ôn tập</Text>
        </View>
      </View>

      <Text style={styles.total}>
        Tổng số: {total} từ vựng
      </Text>

      <TouchableOpacity
        style={styles.button}
        onPress={onRestart}
      >
        <Text style={styles.buttonText}>
          ↻ Học lại từ đầu
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    padding: 25,
    borderRadius: 24,
    alignItems: 'center',
    elevation: 5,
  },
  emoji: {
    fontSize: 65,
    marginBottom: 15,
  },
  title: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#263238',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    color: '#78909C',
    marginTop: 8,
  },
  scoreBox: {
    backgroundColor: '#E8F5E9',
    padding: 25,
    borderRadius: 20,
    marginVertical: 25,
    width: '100%',
    alignItems: 'center',
  },
  score: {
    fontSize: 45,
    fontWeight: 'bold',
    color: '#00A86B',
  },
  scoreLabel: {
    color: '#558B6E',
    fontSize: 14,
  },
  stats: {
    flexDirection: 'row',
    gap: 15,
    width: '100%',
  },
  statCard: {
    flex: 1,
    backgroundColor: '#F5F7FA',
    padding: 18,
    borderRadius: 16,
    alignItems: 'center',
  },
  statIcon: {
    fontSize: 25,
  },
  statNumber: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#263238',
    marginVertical: 8,
  },
  statLabel: {
    fontSize: 13,
    color: '#78909C',
  },
  total: {
    marginTop: 20,
    color: '#607D8B',
  },
  button: {
    backgroundColor: '#2962FF',
    padding: 16,
    borderRadius: 14,
    width: '100%',
    alignItems: 'center',
    marginTop: 25,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
