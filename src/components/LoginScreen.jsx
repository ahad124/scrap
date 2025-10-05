/* eslint-disable eol-last */
/* eslint-disable react-native/no-inline-styles */
import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert, ActivityIndicator, Switch, StyleSheet } from 'react-native';
import { LoginUser } from '../services/auth';
import AsyncStorage from '@react-native-async-storage/async-storage';

const LoginScreen = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('user');
  const [loading, setLoading] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

    useEffect(() => {
    // Try to load saved credentials
    const loadSavedCredentials = async () => {
      try {
        const savedEmail = await AsyncStorage.getItem('email');
        const savedPassword = await AsyncStorage.getItem('password');

        if (savedEmail && savedPassword) {
          setEmail(savedEmail);
          setPassword(savedPassword);
          setRememberMe(true);
        }
      } catch (error) {
        console.error('Failed to load saved credentials', error);
      }
    };

    loadSavedCredentials();
  }, []);

  const handleLogin = async() => {
    if (!email || !password) {
      Alert.alert('Missing Info', 'Please fill all fields');
      return;
    }

    try {
        if (rememberMe) {
        await AsyncStorage.setItem('email', email);
        await AsyncStorage.setItem('password', password);
      } else {
        await AsyncStorage.removeItem('email');
        await AsyncStorage.removeItem('password');
      }
                const { emailVerified } =  await LoginUser(email,password);
                if(emailVerified){
                    Alert.alert('Success', 'You are logged in');
                setEmail('');
                setPassword('');
                setLoading(true);
                setTimeout(() => {
                setLoading(false);
                if (role === 'admin') {
                 navigation.navigate('AdminTab');
      } else {
        navigation.navigate('Main');
      }
    }, 2000);
                }
                else{
                    Alert.alert('Error', 'Email not verifred');
                setEmail('');
                setPassword('');
                }
            } catch (error) {
                Alert.alert('Error' , error.message);
            }
  };

  return (
    <View style={{
      flex: 1,
      backgroundColor: '#E8F5E9',
      justifyContent: 'center',
      paddingHorizontal: 24,
    }}>
      <Text style={{
        fontSize: 28,
        fontWeight: 'bold',
        color: '#2E7D32',
        marginBottom: 30,
        textAlign: 'center',
      }}>
        Smart Scrap Login
      </Text>

      {/* Email Input */}
      <TextInput
        placeholder="Enter your Email"
        placeholderTextColor={'gray'}
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
        style={{
          backgroundColor: '#fff',
          padding: 12,
          borderRadius: 8,
          fontSize: 16,
          marginBottom: 15,
        }}
      />

      {/* Password Input */}
      <TextInput
        placeholder="Enter your Password"
        placeholderTextColor={'gray'}
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        style={{
          backgroundColor: '#fff',
          padding: 12,
          borderRadius: 8,
          fontSize: 16,
          marginBottom: 20,
        }}
      />
      <View style={styles.switchContainer}>
        <Switch
          value={rememberMe}
          onValueChange={setRememberMe}
          trackColor={{ false: '#ccc', true: '#fff' }}
          thumbColor={rememberMe ? '#56C8D8' : '#888'}
        />
        <Text style={styles.switchText}>Remember Me</Text>
      </View>

      {/* Role Selector */}
      <View style={{
        flexDirection: 'row',
        justifyContent: 'center',
        marginBottom: 20,
      }}>
        <TouchableOpacity
          onPress={() => setRole('user')}
          style={{
            backgroundColor: role === 'user' ? '#4CAF50' : '#C8E6C9',
            paddingVertical: 10,
            paddingHorizontal: 25,
            borderRadius: 20,
            marginRight: 10,
          }}
        >
          <Text style={{ color: role === 'user' ? '#fff' : '#2E7D32', fontWeight: 'bold' }}>User</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => setRole('admin')}
          style={{
            backgroundColor: role === 'admin' ? '#4CAF50' : '#C8E6C9',
            paddingVertical: 10,
            paddingHorizontal: 25,
            borderRadius: 20,
          }}
        >
          <Text style={{ color: role === 'admin' ? '#fff' : '#2E7D32', fontWeight: 'bold' }}>Admin</Text>
        </TouchableOpacity>
      </View>

      {/* Login Button */}
      <TouchableOpacity
        onPress={handleLogin}
        style={{
          backgroundColor: '#2E7D32',
          padding: 14,
          borderRadius: 8,
          alignItems: 'center',
        }}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 16 }}>Login</Text>
        )}
      </TouchableOpacity>

      {/* Optional Footer */}
      <View style={{ flexDirection: 'row', justifyContent: 'center', marginTop: 20 }}>
        <Text style={{ fontSize: 14, color: '#555' }}>Don't have an account?</Text>
        <TouchableOpacity onPress={() => navigation.navigate('Register')}>
          <Text style={{ fontSize: 14, color: '#388E3C', marginLeft: 4 }}>Sign Up</Text>
        </TouchableOpacity>
      </View>
      <View style={{ flexDirection: 'row', justifyContent: 'center', marginTop: 20 }}>
        <Text style={{ fontSize: 14, color: '#555' }}>Forget Password</Text>
        <TouchableOpacity onPress={() => navigation.navigate('ForgotPassword')}>
          <Text style={{ fontSize: 14, color: '#388E3C', marginLeft: 4 }}>Reset</Text>
        </TouchableOpacity>
        </View>
    </View>
  );
};

export default LoginScreen;
const styles = StyleSheet.create({
  switchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  switchText: {
    marginLeft: 10,
    color: 'black',
    fontSize: 14,
  },
});