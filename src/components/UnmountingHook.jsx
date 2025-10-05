/* eslint-disable react-native/no-inline-styles */
/* eslint-disable eol-last */
import {View, Text, Button} from 'react-native';
import React, {useState} from 'react';
import ChildComponent from './ChildComponent';

const UnmountingHook = () => {
  const [showchild, setshowchild] = useState(true);
  return (
    <View>
      <Text style={{fontSize: 30}}>Parent Component</Text>
      {showchild ? <ChildComponent /> : null}
      <Button title="toggle" onPress={() => setshowchild(!showchild)} />
    </View>
  );
};

export default UnmountingHook;
