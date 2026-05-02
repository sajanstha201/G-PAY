import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function ManageMoneySection() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Manage your money</Text>

      <View style={styles.row}>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Personal loan</Text>
          <Text style={styles.cardSub}>
            Up to ₹10 lakh instant approval
          </Text>
          <Text style={styles.link}>Apply now</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Gold loan</Text>
          <Text style={styles.cardSub}>
            Interest rate starting at 0.96% monthly
          </Text>
          <Text style={styles.link}>Apply now</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {marginTop:8 },
  title: { fontSize: 18, fontWeight: '600', marginBottom: 12 },
  row: { flexDirection: 'row', gap: 12 },
  card: {
    flex: 1,
    backgroundColor: '#F8F9FA',
    borderRadius: 16,
    padding: 16
  },
  cardTitle: { fontWeight: '600' },
  cardSub: { fontSize: 12, color: '#5F6368', marginVertical: 6 },
  link: { color: '#1A73E8' }
});
