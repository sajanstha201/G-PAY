import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const LINKS = [
  { icon: 'history', label: 'See transaction history' },
  { icon: 'bank', label: 'Check bank balance' }
];

export default function QuickLinksSection() {
  return (
    <View style={styles.container}>
      {LINKS.map(item => (
        <View key={item.label} style={styles.row}>
          <Icon name={item.icon} size={22} color="#1A73E8" />
          <Text style={styles.text}>{item.label}</Text>
          <Icon name="chevron-right" size={22} />
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { paddingBottom: 20, marginTop:8 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14
  },
  text: { flex: 1, marginLeft: 12, fontSize: 15 }
});
