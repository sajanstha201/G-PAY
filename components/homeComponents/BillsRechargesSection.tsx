import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const ITEMS = [
  { icon: 'cellphone', label: 'Mobile recharge' },
  { icon: 'flash', label: 'Electricity' },
  { icon: 'television', label: 'DTH / Cable TV' },
  { icon: 'credit-card', label: 'Credit cards' },
  { icon: 'file-document-outline', label: 'Loan EMI' },
  { icon: 'shield-check', label: 'LIC / Insurance' },
];

export default function BillsRechargesSection() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Bills & recharges</Text>
        <Text style={styles.manage}>Manage ›</Text>
      </View>

      <View style={styles.grid}>
        {ITEMS.map(item => (
          <View key={item.label} style={styles.item}>
            <View style={styles.iconBox}>
              <Icon name={item.icon} size={24} color="#1A73E8" />
            </View>
            <Text style={styles.label}>{item.label}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginTop:8},
  header: { flexDirection: 'row', alignItems: 'center' },
  title: { fontSize: 18, fontWeight: '600' },
  manage: { marginLeft: 'auto', color: '#1A73E8' },

  grid: { flexDirection: 'row', flexWrap: 'wrap', marginTop: 12 },
  item: { width: '25%', alignItems: 'center', marginBottom: 20 },
  iconBox: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#E8F0FE',
    justifyContent: 'center',
    alignItems: 'center'
  },
  label: { fontSize: 12, marginTop: 6, textAlign: 'center' }
});
