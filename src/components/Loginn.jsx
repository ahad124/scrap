/* eslint-disable eol-last */
import { View, Text, Alert, TextInput, TouchableOpacity } from 'react-native';
import React, { useState } from 'react';
import { LoginUser } from '../services/auth';


const Loginn = ({navigation}) => {
    const [email , setemail] = useState('');
    const [password , setpassword] = useState('');
    const handleLogin = async ()=>{
        if(!email || !password){
            Alert.alert('eroor' , 'Please fill all entries');
            return;
        }
        try {
            const { emailVerified } =  await LoginUser(email,password);
            if(emailVerified){
                Alert.alert('Success', 'You are logged in');
            setemail('');
            setpassword('');
            }
            else{
                Alert.alert('Error', 'Email not verifred');
            setemail('');
            setpassword('');
            }
        } catch (error) {
            Alert.alert('Error' , error.message);
        }
    };
    return (
    <View className="flex-1 justify-center items-center bg-pink-700">
        <View className="rounded-lg bg-pink-900 w-96  p-8 shadow-lg">
            <Text className="text-4xl font-serif text-pink-300 text-center mb-8">Login</Text>
            <TextInput className=" text-white rounded-lg p-6 border border-gray-500 mt-3 focus:border-pink-600 w-full"
            placeholder ="Enter your email"
            placeholderTextColor={'gray'}
            onChangeText={setemail}
            autoCapitalize="none"
            value={email}
            keyboardType="email-address"
            />
            <TextInput className="text-white rounded-lg p-6 border border-gray-500 mt-3 focus:border-pink-600 w-full"
                placeholder="Enter your Password"
                placeholderTextColor={'gray'}
                value={password}
                onChangeText={setpassword}
                secureTextEntry
                />
                <TouchableOpacity className="bg-purple-600 p-4 w-full rounded-lg mt-3" onPress={handleLogin}>
                    <Text className="font-semibold text-center text-white text-2xl">Login</Text>
                </TouchableOpacity>
                <TouchableOpacity className=" mt-3" onPress={()=> navigation.navigate('Forget')} >
                    <Text className="font-semibold text-center text-purple-600 text-xl">forget Password?</Text>
                </TouchableOpacity>
                <TouchableOpacity className=" mt-3" onPress={()=> navigation.navigate('Register')} >
                    <Text className="font-semibold text-center text-purple-600 text-xl">Register?</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
};

export default Loginn;