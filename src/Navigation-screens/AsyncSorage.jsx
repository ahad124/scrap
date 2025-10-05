/* eslint-disable eol-last */
import {View, Text, TextInput, Button, Alert} from 'react-native';
import React, {useEffect, useState} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const AsyncSorage = () => {
  const [usernamee, setusername] = useState('');
  const [storeusername, setsavedusername] = useState('');
  const saveusername = async () => {
    await AsyncStorage.setItem('username', usernamee);
    setusername('');
    Alert.alert('username saved ');
  };
  const getusername = async () => {
    const savedusername = await AsyncStorage.getItem('username');
    if (savedusername) {
      setsavedusername(savedusername);
    } else {
      Alert.alert('username not found ');
    }
  };
  const removeusername = async () => {
    await AsyncStorage.removeItem('username');
    setsavedusername('');
    Alert.alert('username removed ');
  };
  useEffect(() => {
    getusername();
  }, []);
  return (
    <View>
      <TextInput
        placeholder="Enter username"
        value={usernamee}
        onChangeText={setusername}
      />
      <Button title="Save username" onPress={saveusername} />
      <Button title="Get username" onPress={getusername} />
      <Button title="Delete username" onPress={removeusername} />
      <Text>Uswrname :{storeusername} </Text>
    </View>
  );
};

export default AsyncSorage;
