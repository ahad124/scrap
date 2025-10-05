/* eslint-disable react-native/no-inline-styles */
/* eslint-disable eol-last */
import {View, Text, Button, Alert} from 'react-native';
import React from 'react';

const showalert = () => {
  Alert.alert(
    'Alert Title',
    'Alert Message',
    [
      {
        text: 'Cancel',
        onPress: () => console.log('Cancel'),
        style: 'cancel',
      },
      {
        text: 'OK',
        onPress: () => console.log('OK'),
      },
    ],
    {cancelable: false},
  );
};
const AlertExample = () => {
  return (
    <View>
      <Text style={{fontSize: 20}}>AlertExample</Text>
      <Button title="Show alert" onPress={showalert} />
    </View>
  );
};

export default AlertExample;
