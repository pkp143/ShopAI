import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';

export default function RegisterScreen({ navigation }: any) {
  const [agree, setAgree] = useState(false);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Đăng ký tài khoản</Text>

      <Text style={styles.label}>Họ tên</Text>
      <TextInput style={styles.input} placeholder="Cao Hữu Phương" />

      <Text style={styles.label}>Email</Text>
      <TextInput style={styles.input} placeholder="example@email.com" />

      <Text style={styles.label}>Số điện thoại</Text>
      <TextInput
        style={styles.input}
        placeholder="09xxxxxxxx"
        keyboardType="phone-pad"
      />

      <Text style={styles.label}>Tên đăng nhập</Text>
      <TextInput style={styles.input} placeholder="Tên đăng nhập" />

      <Text style={styles.label}>Mật khẩu</Text>
      <TextInput
        style={styles.input}
        placeholder="Tối thiểu 8 ký tự"
        secureTextEntry
      />

      <Text style={styles.label}>Nhập lại mật khẩu</Text>
      <TextInput
        style={styles.input}
        placeholder="Nhập lại mật khẩu"
        secureTextEntry
      />

      

      {/* Điều khoản */}
      <TouchableOpacity
        style={styles.checkboxRow}
        onPress={() => setAgree(!agree)}
      >
        <View style={[styles.checkbox, agree && styles.checked]} />
        <Text style={styles.checkboxText}>
          Tôi đồng ý với điều khoản & chính sách
        </Text>
      </TouchableOpacity>

      {/* Đăng ký */}
      <TouchableOpacity
        style={[
          styles.registerBtn,
          { backgroundColor: agree ? '#3b82f6' : '#9ca3af' },
        ]}
        disabled={!agree}
        onPress={() => navigation.replace('Login')}
      >
        <Text style={styles.registerText}>Đăng ký</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 24,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30,
  },
  label: {
    marginBottom: 6,
    color: '#333',
  },
  input: {
    height: 48,
    backgroundColor: '#f2f2f2',
    borderRadius: 8,
    paddingHorizontal: 12,
    marginBottom: 16,
  },
  textArea: {
    height: 100,
    textAlignVertical: 'top',
  },
  checkboxRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 16,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderWidth: 1,
    borderColor: '#666',
    marginRight: 10,
  },
  checked: {
    backgroundColor: '#3b82f6',
  },
  checkboxText: {
    color: '#333',
  },
  registerBtn: {
    height: 50,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
  },
  registerText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
