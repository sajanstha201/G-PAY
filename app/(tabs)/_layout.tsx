import { Colors } from '@/constants/colors';
import { Tabs } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,

        // 🔥 Keep 12% height
        tabBarStyle: styles.tabBar,

        // 🔥 FORCE vertical centering
        tabBarItemStyle: styles.tabBarItem,
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon
              focused={focused}
              activeIcon="home"
              inactiveIcon="home-outline"
            />
          ),
        }}
      />

      <Tabs.Screen
        name="money"
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon
              focused={focused}
              activeIcon="currency-inr"
              inactiveIcon="currency-inr"
            />
          ),
        }}
      />

      <Tabs.Screen
        name="you"
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon
              focused={focused}
              activeIcon="account"
              inactiveIcon="account-outline"
            />
          ),
        }}
      />
    </Tabs>
  );
}

/* ---------------- ICON ---------------- */

function TabIcon({
  focused,
  activeIcon,
  inactiveIcon,
}: {
  focused: boolean;
  activeIcon: string;
  inactiveIcon: string;
}) {
  return (
    <View
      style={[
        styles.iconContainer,
        focused && styles.activeContainer,
      ]}
    >
      <Icon
        name={focused ? activeIcon : inactiveIcon}
        size={30}
        color={focused ? Colors.primaryBlue : '#5F6368'}
      />
    </View>
  );
}

/* ---------------- STYLES ---------------- */

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: '#F8F9FA',
    borderTopWidth: 0,
  },

  tabBarItem: {
    marginTop:12,
    height:'100%',                     // 🔥 IMPORTANT
    justifyContent: 'center',      // 🔥 vertical centering
    alignItems: 'center',
  },

  iconContainer: {
    height:40,
    width:75,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
  },

  activeContainer: {
    backgroundColor: '#D2E3FC',
  },
});
