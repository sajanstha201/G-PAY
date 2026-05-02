import { Redirect, useNavigation } from 'expo-router';
import React from 'react';
export default function HomeScreen() {
    const navigation = useNavigation<any>();
    return <Redirect href="/(tabs)/home" />;
}