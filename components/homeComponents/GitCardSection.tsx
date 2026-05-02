import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function GiftCardsSection() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Gift cards & more</Text>

      <View style={styles.row}>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Subscriptions</Text>
          <Text style={styles.cardSub}>
            Buy plans from leading OTT platforms
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Gift cards</Text>
          <Text style={styles.cardSub}>
            Buy gift cards from the biggest brands
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {marginTop:8},
  title: { fontSize: 18, fontWeight: '600', marginBottom: 12 },
  row: { flexDirection: 'row', gap: 12 },
  card: {
    flex: 1,
    backgroundColor: '#F8F9FA',
    borderRadius: 16,
    padding: 16
  },
  cardTitle: { fontSize: 15, fontWeight: '600' },
  cardSub: { fontSize: 12, color: '#5F6368', marginTop: 6 }
});
