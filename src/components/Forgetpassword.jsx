/* eslint-disable react-native/no-inline-styles */
/* eslint-disable eol-last */
import { View, Text, TextInput, TouchableOpacity, Alert } from 'react-native';
import React, { useState } from 'react';
import { Resetpassword } from '../services/auth';

const Forgetpassword = ({navigation}) => {
    const handleforget = async ()=>{
            if(!email){
                Alert.alert('eroor' , 'Please fill all entries');
                return;
            }
            try {
                await Resetpassword(email);
                Alert.alert('Success', 'Email Sent');
                setemail('');
            } catch (error) {
                Alert.alert('Error' , error.message);
            }
        };
    const [email , setemail] = useState('');
  return (
      <View style={{ flex: 1, padding: 24, justifyContent: 'center', backgroundColor: '#E8F5E9' }}>
      <Text style={{  fontSize: 28,
        fontWeight: 'bold',
        color: '#2E7D32',
        marginBottom: 30,
        textAlign: 'center' }}>
        Forgot Password
      </Text>

      <TextInput
        placeholder="Enter your email"
        placeholderTextColor={'gray'}
        value={email}
        onChangeText={setemail}
        keyboardType="email-address"
        autoCapitalize="none"
        style={{
          backgroundColor: '#fff',
          padding: 12,
          borderRadius: 8,
          fontSize: 16,
          marginBottom: 20,
        }}
      />

      <TouchableOpacity
        onPress={handleforget}
        style={{
          backgroundColor: '#2E7D32',
          padding: 14,
          borderRadius: 8,
          alignItems: 'center',
        }}
      >
        <Text style={{ color: '#fff', fontSize: 16, fontWeight: 'bold' }}>Send Reset Email</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate('Login')} style={{ marginTop: 20, alignItems: 'center' }}>
        <Text style={{ color: '#555' }}>Back to Login</Text>
      </TouchableOpacity>
    </View>
  );
};

export default Forgetpassword;