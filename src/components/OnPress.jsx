/* eslint-disable react-native/no-inline-styles */
import {View, Text, Button} from 'react-native';
import React from 'react';

const OnPress = () => {
  let name = 'Ahad';
  const getName = () => {
    name = 'Ali';
    console.warn('Name : ', name);
  };
  return (
    <View>
      <Text style={{fontSize: 30}}>{name}</Text>
      <Button title="Register " onPress={getName} />
    </View>
  );
};

export default OnPress;
