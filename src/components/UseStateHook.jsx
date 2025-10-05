/* eslint-disable eol-last */
/* eslint-disable react-native/no-inline-styles */
import {View, Text, Button} from 'react-native';
import React, {useState} from 'react';

const UseStateHook = () => {
  const [name, setName] = useState('Ali');
  const updateName = () => {
    setName('Ahad');
  };
  return (
    <View>
      <Text style={{fontSize: 30}}>{name}</Text>
      {/* <Button title="Press"  onPress={()=> setName('Ahad')}/> */}
      <Button title="Press" onPress={updateName} />
    </View>
  );
};

export default UseStateHook;
