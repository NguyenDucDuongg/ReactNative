
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function CartBadge({ count }) {
  return (
    <View style={styles.container}>
      <Text style={styles.cart}>🛒</Text>

      {count > 0 && (
        <View style={styles.badge}>
          <Text style={styles.badgeText}>
            {count}
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'relative',
    padding: 5,
  },
  cart: {
    fontSize: 27,
  },
  badge: {
    position: 'absolute',
    top: -3,
    right: -5,
    backgroundColor: '#E53935',
    minWidth: 19,
    height: 19,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 4,
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: 'bold',
  },
});
