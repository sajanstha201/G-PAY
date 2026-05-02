import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
const PEOPLE = [
  { id: '1', name: 'Saurabh', color: '#9C27B0' },
  { id: '2', name: 'Abhinav', color: '#6A1B9A' },
  { id: '3', name: 'Self transfer', color: '#E3F2FD', textColor: '#1A73E8' },
  { id: '4', name: 'Mrs Kavada', color: '#00897B' },
  { id: '5', name: 'Nimit', color: '#795548' },
  { id: '6', name: 'Salil', color: '#EF6C00' },
  { id: '7', name: 'Nimit', color: '#795548' },
  { id: '8', name: 'Self transfer', color: '#E3F2FD', textColor: '#1A73E8' }
];

export default function PeopleSection() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>People</Text>

      <View style={styles.grid}>
        {PEOPLE.map(person => (
          <View key={person.id} style={styles.item}>
            <View
              style={[
                styles.avatar,
                { backgroundColor: person.color }
              ]}
            >
              <Text
                style={[
                  styles.avatarText,
                  { color: person.textColor || '#fff' }
                ]}
              >
                {person.name[0]}
              </Text>
            </View>

            <Text style={styles.name} numberOfLines={1}>
              {person.name}
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
    container: {
      marginTop: 8
    },
  
    title: {
      fontSize: 18,
      fontWeight: '600',
      marginBottom: 12
    },
  
    grid: {
      flexDirection: 'row',
      flexWrap: 'wrap'
    },
  
    item: {
      width: '25%',           // 🔥 4 per row → 2 rows when 8 items
      alignItems: 'center',
      marginBottom: 20
    },
  
    avatar: {
      width: 52,
      height: 52,
      borderRadius: 26,
      justifyContent: 'center',
      alignItems: 'center'
    },
  
    avatarText: {
      fontSize: 20,
      fontWeight: '600'
    },
  
    name: {
      fontSize: 12,
      marginTop: 6,
      maxWidth: 70,
      textAlign: 'center'
    }
  });
  