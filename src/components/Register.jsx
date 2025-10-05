/* eslint-disable react-native/no-inline-styles */
import { View, Text, TextInput, TouchableOpacity, Alert, ActivityIndicator } from 'react-native';
import React, { useState } from 'react';
import database from '@react-native-firebase/database';
import { Registeruser } from '../services/auth';

const Register = ({ navigation }) => {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmpassword, setConfirmpassword] = useState('');
  const [role, setRole] = useState('user');
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    if (!firstName || !lastName) {
      Alert.alert('Error', 'Please enter your first and last name.');
      return;
    }

    if (password !== confirmpassword) {
      Alert.alert('Error', 'Passwords do not match.');
      return;
    }

    setLoading(true);
    try {
      const userCredential = await Registeruser(email, password);
      const uid = userCredential.user.uid;

      // Save user profile to Realtime Database
      await database().ref(`users/${uid}`).set({
        firstName,
        lastName,
        email,
        role,
      });

      Alert.alert('Success', 'Account created. Please verify your email.');
      setFirstName('');
      setLastName('');
      setEmail('');
      setPassword('');
      setConfirmpassword('');
    } catch (error) {
      Alert.alert('Error', error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#E8F5E9', justifyContent: 'center', paddingHorizontal: 24 }}>
      <Text
        style={{
          fontSize: 28,
          fontWeight: 'bold',
          color: '#2E7D32',
          marginBottom: 30,
          textAlign: 'center',
        }}
      >
        Register
      </Text>

      <TextInput
        placeholder="First Name"
        placeholderTextColor={'gray'}
        value={firstName}
        onChangeText={setFirstName}
        style={{
          backgroundColor: '#fff',
          padding: 12,
          borderRadius: 8,
          fontSize: 16,
          marginBottom: 15,
        }}
      />

      <TextInput
        placeholder="Last Name"
        placeholderTextColor={'gray'}
        value={lastName}
        onChangeText={setLastName}
        style={{
          backgroundColor: '#fff',
          padding: 12,
          borderRadius: 8,
          fontSize: 16,
          marginBottom: 15,
        }}
      />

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

      <TextInput
        placeholder="Password"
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

      <TextInput
        placeholder="Confirm Password"
        value={confirmpassword}
        onChangeText={setConfirmpassword}
        secureTextEntry
        style={{
          backgroundColor: '#fff',
          padding: 12,
          borderRadius: 8,
          fontSize: 16,
          marginBottom: 20,
        }}
      />

      {/* Role Selector */}
      <View style={{ flexDirection: 'row', justifyContent: 'center', marginBottom: 20 }}>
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

      {/* Register Button */}
      <TouchableOpacity
        onPress={handleRegister}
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
          <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 16 }}>Sign Up</Text>
        )}
      </TouchableOpacity>

      {/* Go to Login */}
      <View style={{ flexDirection: 'row', justifyContent: 'center', marginTop: 20 }}>
        <Text style={{ fontSize: 14, color: '#555' }}>Already have an account?</Text>
        <TouchableOpacity onPress={() => navigation.navigate('Login')}>
          <Text style={{ fontSize: 14, color: '#388E3C', marginLeft: 4 }}>Login</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Register;
