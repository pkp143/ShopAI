import React, { useEffect } from 'react';
import { ImageBackground, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function SplashScreen({ navigation }: any) {
  useEffect(() => {
    const timer = setTimeout(async () => {
      const loggedIn = await AsyncStorage.getItem('isLoggedIn');

      if (loggedIn === 'true') {
        navigation.replace('Home');
      } else {
        navigation.replace('Login');
      }
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <ImageBackground
      source={require('../assets/img/splash.png')}
      style={styles.bg}
      resizeMode="cover"
    />
  );
}

const styles = StyleSheet.create({
  bg: {
    flex: 1,
  },
});
