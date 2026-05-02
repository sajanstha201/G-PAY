import { Colors } from '@/constants/colors';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

export default function ActionButton({ icon, label, onPress }: any) {
  return (
    <Pressable style={styles.container} onPress={onPress}>
      <View style={styles.square}>
        <Icon name={icon} size={26} color={Colors.primaryBlue} />
      </View>
      <Text style={styles.label}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '25%',
    alignItems: 'center',
    marginVertical: 14
  },
  square: {
    width: 56,
    height: 56,
    borderRadius: 12,
    backgroundColor: '#E8F0FE',
    justifyContent: 'center',
    alignItems: 'center'
  },
  label: {
    fontSize: 12,
    color: Colors.darkText,
    marginTop: 6,
    textAlign: 'center'
  }
});
