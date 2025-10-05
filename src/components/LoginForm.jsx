/* eslint-disable eol-last */
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import React, {useState} from 'react';

const LoginForm = () => {
  const [email, setemail] = useState('');
  const [password, setpassword] = useState('');
  const handlelogin = () => {
    console.warn('Email :', email);
    console.warn('password :', password);

    setemail('');
    setpassword('');
  };
  return (
    <View style={style.conatiner}>
      <Text style={style.heading}>Login</Text>
      <TextInput
        style={style.input}
        placeholder="Email"
        value={email}
        onChangeText={setemail}
        placeholderTextColor="#999"
        keyboardType="email-address"
      />
      <TextInput
        style={style.input}
        placeholder="Password"
        value={password}
        onChangeText={setpassword}
        placeholderTextColor="#999"
        secureTextEntry
      />
      <TouchableOpacity style={style.button}>
        onPress={handlelogin}
        <Text style={style.buttontext}>Login</Text>
      </TouchableOpacity>
    </View>
  );
};
const style = StyleSheet.create({
  conatiner: {
    backgroundColor: '#f0f0f0',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  heading: {
    fontSize: 20,
    fontWeight: 'bold',
    paddingTop: 40,
    color: '#333',
    textAlign: 'center',
    paddingBottom: 15,
  },
  input: {
    fontSize: 18,
    backgroundColor: '#fff',
    borderColor: 'black',
    borderRadius: 15,
    borderWidth: 2,
    paddingHorizontal: 15,
    marginBottom: 15,
    height: 50,
    padding: 5,
  },
  button: {
    backgroundColor: 'orange',
    alignItems: 'center',
    borderRadius: 10,
    borderWidth: 2,
    borderColor: 'black',
    paddingVertical: 10,
  },
  buttontext: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'black',
  },
});

export default LoginForm;
