import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function LoginScreen({ navigation }: any) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const login = async () => {
    // demo thôi, không check gì
    await AsyncStorage.setItem('isLoggedIn', 'true');
    navigation.replace('Home');
  };

  return (
    <View style={styles.container}>
      

      {/* Tên đăng nhập */}
      <Text style={styles.label}>Tên đăng nhập</Text>
      <TextInput
        style={styles.input}
        
        
      />

      {/* Password */}
      <Text style={styles.label}>Mật khẩu</Text>
      <TextInput
        style={styles.input}
        placeholder="Nhập mật khẩu"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <TouchableOpacity style={styles.forgot}>
        <Text style={styles.forgotText}>Quên mật khẩu?</Text>
      </TouchableOpacity>

      {/* Login button */}
      <TouchableOpacity style={styles.loginBtn} onPress={login}>
        <Text style={styles.loginText}>Đăng nhập</Text>
      </TouchableOpacity>

      <Text style={styles.or}>Hoặc đăng nhập bằng</Text>

      {/* Social buttons (demo) */}
      <View style={styles.socialRow}>
        <TouchableOpacity style={styles.socialBtn}>
          <Text>Google</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.socialBtn}>
          <Text>Facebook</Text>
        </TouchableOpacity>
      </View>

      {/* Register */}
      <View style={styles.registerRow}>
        <Text>Chưa có tài khoản? </Text>
        <TouchableOpacity onPress={() => navigation.navigate('Register')}>
          <Text style={styles.registerText}>Đăng ký ngay</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: '#fff',
    justifyContent: 'center',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 30,
    textAlign: 'center',
  },
  label: {
    marginBottom: 6,
    color: '#333',
  },
  input: {
    height: 48,
    borderRadius: 8,
    backgroundColor: '#f2f2f2',
    paddingHorizontal: 12,
    marginBottom: 16,
  },
  forgot: {
    alignItems: 'flex-end',
    marginBottom: 20,
  },
  forgotText: {
    color: '#3b82f6',
  },
  loginBtn: {
    height: 50,
    backgroundColor: '#3b82f6',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  loginText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  or: {
    textAlign: 'center',
    marginBottom: 12,
    color: '#666',
  },
  socialRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 30,
  },
  socialBtn: {
    flex: 1,
    height: 45,
    borderRadius: 8,
    backgroundColor: '#f2f2f2',
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 5,
  },
  registerRow: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  registerText: {
    color: '#3b82f6',
    fontWeight: 'bold',
  },
});
