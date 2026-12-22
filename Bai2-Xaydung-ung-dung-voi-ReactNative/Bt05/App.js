
import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
  ScrollView,
} from 'react-native';

const goals = [
  { id: 1, name: 'Đọc tài liệu', detail: 'Đọc tài liệu trong 15 phút', icon: '📖' },
  { id: 2, name: 'Luyện lập trình', detail: 'Thực hành viết code', icon: '💻' },
  { id: 3, name: 'Ôn tập kiến thức', detail: 'Ôn lại bài đã học', icon: '📝' },
  { id: 4, name: 'Hoàn thành bài tập', detail: 'Làm bài tập thực hành', icon: '🎯' },
];

function ProgressCard({ completed }) {
  const progress = (completed.length / goals.length) * 100;

  return (
    <View style={styles.progressCard}>
      <Text style={styles.cardTitle}>📊 Tiến độ hôm nay</Text>

      <Text style={styles.percent}>{progress}%</Text>

      <View style={styles.progressBackground}>
        <View style={[styles.progressFill, { width: `${progress}%` }]} />
      </View>

      <Text style={styles.progressInfo}>
        Đã hoàn thành {completed.length}/4 mục tiêu
      </Text>
    </View>
  );
}

function ActionButton({ onPress, done }) {
  return (
    <TouchableOpacity
      style={[styles.button, done && styles.doneButton]}
      onPress={onPress}
    >
      <Text style={styles.buttonText}>
        {done ? '✓ Đã hoàn thành' : 'Hoàn thành'}
      </Text>
    </TouchableOpacity>
  );
}

function AnimatedMessage({ visible, allDone }) {
  const scale = useRef(new Animated.Value(0.5)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) {
      scale.setValue(0.5);
      opacity.setValue(0);

      Animated.parallel([
        Animated.spring(scale, {
          toValue: 1,
          friction: 4,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 1,
          duration: 500,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [visible, allDone]);

  if (!visible) return null;

  return (
    <Animated.View
      style={[
        styles.message,
        {
          opacity,
          transform: [{ scale }],
        },
      ]}
    >
      <Text style={styles.messageTitle}>
        {allDone ? '🏆 Xuất sắc!' : '🎉 Tuyệt vời!'}
      </Text>
      <Text style={styles.messageText}>
        {allDone
          ? 'Bạn đã hoàn thành tất cả mục tiêu hôm nay!'
          : 'Bạn vừa hoàn thành một mục tiêu!'}
      </Text>
    </Animated.View>
  );
}

export default function App() {
  const [completed, setCompleted] = useState([]);
  const [showMessage, setShowMessage] = useState(false);
  const [allDone, setAllDone] = useState(false);

  const handleComplete = (id) => {
    if (completed.includes(id)) return;

    const updated = [...completed, id];
    setCompleted(updated);
    setAllDone(updated.length === goals.length);
    setShowMessage(false);

    setTimeout(() => {
      setShowMessage(true);
    }, 100);
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>AnimateApp ✨</Text>
      <Text style={styles.subtitle}>
        Chinh phục mục tiêu học tập mỗi ngày
      </Text>

      <ProgressCard completed={completed} />

      <Text style={styles.sectionTitle}>Mục tiêu của bạn</Text>

      {goals.map((goal) => {
        const done = completed.includes(goal.id);

        return (
          <View key={goal.id} style={styles.goalCard}>
            <View style={styles.goalInfo}>
              <Text style={styles.icon}>{goal.icon}</Text>
              <View style={{ flex: 1 }}>
                <Text style={styles.goalName}>{goal.name}</Text>
                <Text style={styles.goalDetail}>{goal.detail}</Text>
              </View>
            </View>

            <ActionButton
              done={done}
              onPress={() => handleComplete(goal.id)}
            />
          </View>
        );
      })}

      <AnimatedMessage
        visible={showMessage}
        allDone={allDone}
      />

      {completed.length > 0 && (
        <TouchableOpacity
          style={styles.resetButton}
          onPress={() => {
            setCompleted([]);
            setShowMessage(false);
            setAllDone(false);
          }}
        >
          <Text style={styles.resetText}>↻ Đặt lại mục tiêu</Text>
        </TouchableOpacity>
      )}

      <Text style={styles.footer}>
        Cố gắng mỗi ngày để tiến bộ hơn! 🌱
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F1F5F9',
    padding: 20,
    paddingTop: 55,
  },
  header: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2563EB',
    textAlign: 'center',
  },
  subtitle: {
    textAlign: 'center',
    color: '#64748B',
    marginTop: 8,
    marginBottom: 25,
  },
  progressCard: {
    backgroundColor: '#FFFFFF',
    padding: 22,
    borderRadius: 18,
    elevation: 4,
    marginBottom: 25,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1E3A8A',
  },
  percent: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#2563EB',
    marginTop: 15,
  },
  progressBackground: {
    height: 12,
    backgroundColor: '#DBEAFE',
    borderRadius: 10,
    marginTop: 12,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#2563EB',
    borderRadius: 10,
  },
  progressInfo: {
    color: '#64748B',
    marginTop: 12,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1E293B',
    marginBottom: 15,
  },
  goalCard: {
    backgroundColor: '#FFFFFF',
    padding: 17,
    borderRadius: 15,
    marginBottom: 14,
    elevation: 2,
  },
  goalInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  icon: {
    fontSize: 30,
    marginRight: 14,
  },
  goalName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1E293B',
  },
  goalDetail: {
    color: '#64748B',
    marginTop: 5,
  },
  button: {
    backgroundColor: '#2563EB',
    padding: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  doneButton: {
    backgroundColor: '#16A34A',
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  message: {
    backgroundColor: '#DCFCE7',
    padding: 22,
    borderRadius: 15,
    marginTop: 15,
    alignItems: 'center',
  },
  messageTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#15803D',
  },
  messageText: {
    color: '#166534',
    textAlign: 'center',
    marginTop: 8,
  },
  resetButton: {
    padding: 15,
    alignItems: 'center',
    marginTop: 10,
  },
  resetText: {
    color: '#DC2626',
    fontWeight: 'bold',
  },
  footer: {
    textAlign: 'center',
    color: '#64748B',
    marginTop: 20,
    marginBottom: 30,
  },
});
