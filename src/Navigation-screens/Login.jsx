/* eslint-disable eol-last */
import {View, TextInput, Button} from 'react-native';
import React, {useState} from 'react';

const Login = ({navigation}) => {
  const [username, setusername] = useState('');

  return (
    <View>
      <TextInput placeholder="Enter username" onChangeText={setusername} />
      <Button
        title="Login"
        onPress={() => navigation.navigate('About', {username})}
      />
    </View>
  );
};

export default Login;
