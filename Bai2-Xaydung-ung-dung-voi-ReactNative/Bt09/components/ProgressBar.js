
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function ProgressBar({ current, total }) {
  const progress = total > 0 ? (current / total) * 100 : 0;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Tiến độ học tập</Text>
        <Text style={styles.count}>
          {current}/{total} thẻ
        </Text>
      </View>

      <View style={styles.track}>
        <View
          style={[
            styles.fill,
            { width: `${progress}%` },
          ]}
        />
      </View>

      <Text style={styles.percent}>
        {Math.round(progress)}% hoàn thành
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 15,
    marginBottom: 10,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  title: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#263238',
  },
  count: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#2962FF',
  },
  track: {
    height: 10,
    backgroundColor: '#E0E7FF',
    borderRadius: 10,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    backgroundColor: '#2962FF',
    borderRadius: 10,
  },
  percent: {
    fontSize: 12,
    color: '#78909C',
    textAlign: 'right',
    marginTop: 6,
  },
});
