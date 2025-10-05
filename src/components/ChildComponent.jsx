/* eslint-disable react-native/no-inline-styles */
/* eslint-disable eol-last */
import {View, Text} from 'react-native';
import React, {useEffect} from 'react';

const ChildComponent = () => {
  useEffect(() => {
    return () => {
      console.log('Unmounted');
    };
  });
  return (
    <View>
      <Text style={{fontSize: 30}}>ChildComponent</Text>
    </View>
  );
};

export default ChildComponent;
