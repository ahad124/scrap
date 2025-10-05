/* eslint-disable react-native/no-inline-styles */
/* eslint-disable eol-last */
import {View, Text, TextInput, Button} from 'react-native';
import React, {useState} from 'react';
import style from '../style/styles';

const InputText = () => {
  const [username, setName] = useState('');
  return (
    <View>
      <Text style={style.text}> AI-KABAREYA</Text>
      <Text style={style.text2}> New Here?Register Now</Text>

      <Text style={style.text2}> Username:{username}</Text>

      <TextInput
        style={{fontSize: 20, borderWidth: 2, margin: 10, borderColor: 'red'}}
        value={username}
        placeholder="Enter username"
        onChangeText={data => setName(data)}
      />
      <Button title="Clear" onPress={() => setName('')} />
    </View>
  );
};

export default InputText;
