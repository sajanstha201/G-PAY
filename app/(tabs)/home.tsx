import ActionButton from '@/components/ActionButton';
import BillsRechargesSection from '@/components/homeComponents/BillsRechargesSection';
import BusinessesSection from '@/components/homeComponents/BusinessesSection';
import GiftCardsSection from '@/components/homeComponents/GitCardSection';
import HomeHeader from '@/components/homeComponents/HomeHeader';
import ManageMoneySection from '@/components/homeComponents/ManageMoneySection';
import OffersRewardsSection from '@/components/homeComponents/OffersRewardsSection';
import PeopleSection from '@/components/homeComponents/PeopleSection';
import QuickLinksSection from '@/components/homeComponents/QuickLinksSection';
import { Colors } from '@/constants/colors';
import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
export default function Home() {
  return (
        <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
    >
        <HomeHeader/>
        <View style={styles.actionGrid}>
            <ActionButton icon="qrcode-scan" label="Scan any QR code" onPress={()=>navigation.navigate('scan')}/>
            <ActionButton icon="account-multiple" label="Pay anyone" />
            <ActionButton icon="bank" label="Bank transfer" />
            <ActionButton icon="cellphone" label="Mobile recharge" />
        </View>
        <PeopleSection/>
        <BillsRechargesSection/>
        <BusinessesSection/>
        <GiftCardsSection/>
        <OffersRewardsSection/>
        <ManageMoneySection/>
        <QuickLinksSection/>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    padding: 2
  },
  balanceCard: {
    paddingVertical: 24
  },
  sub: {
    color: Colors.subText,
    marginTop: 4
  },
  actionGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 8
  },
  scrollContent: {
    padding: 16,
    paddingBottom:'40%',
    backgroundColor: Colors.background,
  },
});
