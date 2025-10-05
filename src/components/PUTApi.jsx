/* eslint-disable react-native/no-inline-styles */
/* eslint-disable eol-last */
import {View, Text, TextInput, Button, Alert} from 'react-native';
import React, {useState} from 'react';
import axios from 'axios';

const PUTApi = () => {
  const [formdata, setformdata] = useState({id: '', name: '', email: ''});
  const handleInput = (field, value) => {
    setformdata({...formdata, [field]: value});
  };
  const handleUpdate = async () => {
    try {
      const response = await axios.put(
        `http://10.0.2.2:3000/users/${formdata.id}`,
        {
          name: formdata.name,
          email: formdata.email,
        },
      );
      Alert.alert('SUCCESS', 'updated successfully');
      console.log(response.data);
      setformdata({id: '', name: '', email: ''});
    } catch (error) {
      Alert.alert('Failed', 'failed to update');
    }
  };
  return (
    <View>
      <Text style={{textAlign: 'center', fontSize: 30, marginBottom: 10}}>
        PUTApi
      </Text>
      <TextInput
        placeholder="Enter Id"
        value={formdata.id}
        onChangeText={value => handleInput('id', value)}
      />
      <TextInput
        placeholder="Enter Name"
        value={formdata.name}
        onChangeText={value => handleInput('name', value)}
      />
      <TextInput
        placeholder="Enter Email"
        value={formdata.email}
        onChangeText={value => handleInput('email', value)}
      />
      <Button title="Update" onPress={handleUpdate} />
    </View>
  );
};

export default PUTApi;
