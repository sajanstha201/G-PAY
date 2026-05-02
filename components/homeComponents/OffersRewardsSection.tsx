import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function OffersRewardsSection() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Offers & rewards</Text>

      <View style={styles.banner}>
        <Text style={styles.bannerTitle}>New welcome back offer</Text>
        <Text style={styles.bannerSub}>
          Earn ₹21 when you welcome friends back to Google Pay
        </Text>
        <Text style={styles.link}>Invite & earn</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {marginTop:8 },
  title: { fontSize: 18, fontWeight: '600', marginBottom: 12 },
  banner: {
    backgroundColor: '#F8F9FA',
    borderRadius: 16,
    padding: 16
  },
  bannerTitle: { fontWeight: '600' },
  bannerSub: { color: '#5F6368', marginVertical: 6 },
  link: { color: '#1A73E8' }
});
