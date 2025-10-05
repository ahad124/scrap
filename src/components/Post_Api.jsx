/* eslint-disable react-native/no-inline-styles */
/* eslint-disable eol-last */
import {View, Text, TextInput, Button, Alert} from 'react-native';
import React, {useState} from 'react';
import axios from 'axios';

const Post_Api = () => {
  const [myform, setmyform] = useState({id: '', name: '', email: ''});
  const handleInput = (field, value) => {
    setmyform({...myform, [field]: value});
  };
  const handlesubmit = async () => {
    try {
      const response = await axios.post('http://10.0.2.2:3000/users', myform);
      Alert.alert('Success!', 'submitted successfully');
      console.log(response.data);
      setmyform({id: '', name: '', email: ''});
    } catch (error) {
      Alert.alert('Failed!', 'Fail to submit data');
    }
  };
  return (
    <View>
      <Text style={{fontSize: 20, marginBottom: 10, textAlign: 'center'}}>
        Post_Api
      </Text>
      <TextInput
        style={{
          borderRadius: 5,
          borderWidth: 2,
          borderColor: 'black',
          marginBottom: 5,
        }}
        placeholder="Enter Name"
        onChangeText={value => handleInput('name', value)}
        value={myform.name}
      />
      <TextInput
        style={{
          borderRadius: 5,
          borderWidth: 2,
          borderColor: 'black',
          marginBottom: 5,
        }}
        placeholder="Enter Email"
        onChangeText={value => handleInput('email', value)}
        value={myform.email}
      />
      <TextInput
        style={{
          borderRadius: 5,
          borderWidth: 2,
          borderColor: 'black',
          marginBottom: 5,
        }}
        placeholder="Enter ID"
        onChangeText={value => handleInput('id', value)}
        value={myform.id}
      />
      <Button title="Submit" onPress={handlesubmit} />
    </View>
  );
};
export default Post_Api;
