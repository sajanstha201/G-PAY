import { Colors } from '@/constants/colors';
import { useNavigation } from 'expo-router';
import React from 'react';
import { Image, Pressable, StyleSheet, TextInput, View } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

export default function HomeHeader() {
  const navigation = useNavigation<any>();
  return (
    <View style={styles.container}>
      <Image 
        source={require('../../assets/gpay_header_bg.png')}
        style={styles.backgroundImage}
        resizeMode="contain"
      />
      <View style= {styles.topRow}>
        {/* Search Bar */}
        <View style={styles.searchBox}>
          <Icon name="magnify" size={20} color={Colors.subText} />
          <TextInput
            placeholder="Search contacts, bills & more"
            placeholderTextColor={Colors.subText}
            style={styles.input}
          />
        </View>

        {/* Profile Avatar */}
        <Pressable style={styles.avatar} onPress={()=>navigation.navigate('profile')}>
          <Icon name="account" size={22} color="#fff" />
        </Pressable>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
    container: {
      position:'relative',
      height:'20%',
      alignItems: 'flex-start',
      paddingHorizontal: 16,
      paddingTop: 16,
      paddingBottom: 12,
      backgroundColor: Colors.background,
      overflow:'hidden'
    },
    backgroundImage: {
      position: 'absolute',
      top: 30,
      left: 0,
      right: 0,
      bottom: 0,
      width: '100%',
      height: '100%',
    },
    searchBox: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: '#F1F3F4',
      borderRadius: 24,
      paddingHorizontal: 14,
      height: 44
    },
  
    input: {
      flex: 1,
      fontSize: 14,
      marginLeft: 8,
      color: Colors.darkText
    },
  
    avatar: {
      width: 36,
      height: 36,
      borderRadius: 18,
      backgroundColor: Colors.primaryBlue,
      justifyContent: 'center',
      alignItems: 'center',
      marginLeft: 12
    },
    topRow :{
      width:'100%',
      flexDirection:'row',
      alignItems:'center',
      paddingHorizontal:12,
      paddingTop:16
    }
  });
  