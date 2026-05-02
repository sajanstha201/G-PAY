import { StyleSheet } from "react-native";
export const styles = StyleSheet.create({
    section: { padding: 16 },
    title: { fontSize: 18, fontWeight: '600', marginBottom: 12 },
  
    row: { flexDirection: 'row', alignItems: 'center' },
    manage: { color: '#1A73E8', marginLeft: 'auto' },
  
    person: { alignItems: 'center', marginRight: 16 },
    avatar: {
      width: 48, height: 48, borderRadius: 24,
      backgroundColor: '#E0E0E0',
      justifyContent: 'center', alignItems: 'center'
    },
    avatarText: { color: '#fff', fontWeight: '600' },
    name: { fontSize: 12, marginTop: 6 },
  
    grid: { flexDirection: 'row', flexWrap: 'wrap' },
  
    cardRow: { flexDirection: 'row', gap: 12 },
    card: {
      flex: 1,
      backgroundColor: '#F8F9FA',
      borderRadius: 16,
      padding: 16
    },
    cardTitle: { fontWeight: '600' },
    cardSub: { fontSize: 12, color: '#5F6368', marginTop: 6 },
    link: { color: '#1A73E8', marginTop: 8 },
  
    banner: {
      backgroundColor: '#F8F9FA',
      borderRadius: 16,
      padding: 16,
      marginTop: 16
    },
    bannerTitle: { fontWeight: '600' },
    bannerSub: { color: '#5F6368', marginVertical: 4 },
    bannerLink: { color: '#1A73E8' },
  
    list: { paddingHorizontal: 16 },
    listItem: {
      flexDirection: 'row',
      paddingVertical: 14,
      alignItems: 'center'
    },
    listText: { flex: 1, fontSize: 15 }
  });
  