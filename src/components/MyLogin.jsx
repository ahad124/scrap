import {View, Text, TextInput, TouchableOpacity} from 'react-native';
import React, {useState} from 'react';

const MyLogin = () => {
  const [email, setemail] = useState('');
  const [password, setpassword] = useState('');
  return (
    <View className="flex-1 justify-center bg-gray-900 p-5 items-center">
      <Text className="mb-8 text-4xl font-bold text-white justify-center">
        Welcome Back!
      </Text>
      <TextInput
        placeholder="Ener you Email"
        placeholderTextColor={'gray'}
        className="mb-4 h-12 w-full rounded-lg bg-gray-800 p-4 px-4 text-white "
        value={email}
        onChangeText={setemail}
        autoCapitalize="none"
        keyboardType="email-address"
      />
      <TextInput
        placeholder="Ener you Password"
        placeholderTextColor={'gray'}
        className="mb-4 h-12 w-full rounded-lg bg-gray-800 p-5 px-4 text-white"
        value={password}
        onChangeText={setpassword}
        secureTextEntry
      />
      <TouchableOpacity className="w-full rounded-lg bg-indigo-500 py-4">
        <Text className="text-center text-lg font-semibold text-cyan-50">
          Login
        </Text>
      </TouchableOpacity>
      <TouchableOpacity className="mt-5 w-full rounded-lg bg-indigo-500 py-4">
        <Text className="text-center text-lg font-semibold text-cyan-50">
          Forget Password?
        </Text>
      </TouchableOpacity>
      <View className="flex-row mt-6 items-center">
        <Text className=" text-center text-white">Don't have an account?</Text>
        <TouchableOpacity>
          <Text className="text-center  text-cyan-50 ">
            Sign up
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default MyLogin;
