import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

const BUSINESSES = ['Groww', 'Madhukar', 'Bharat Co', 'More'];

export default function BusinessesSection() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Businesses</Text>

      <View style={styles.row}>
        {BUSINESSES.map(name => (
          <View key={name} style={styles.person}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{name[0]}</Text>
            </View>
            <Text style={styles.name}>{name}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginTop: 8 },
  title: { fontSize: 18, fontWeight: '600', marginBottom: 12 },
  row: { flexDirection: 'row' },
  person: { alignItems: 'center', marginRight: 20, marginBottom:10 },
  avatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: '#F4511E',
    justifyContent: 'center',
    alignItems: 'center'
  },
  avatarText: { color: '#fff', fontSize: 20, fontWeight: '600' },
  name: { fontSize: 12, marginTop: 6 }
});
