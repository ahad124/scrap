/* eslint-disable react-native/no-inline-styles */
/* eslint-disable eol-last */
import {View, Text} from 'react-native';
import React from 'react';

const Child = pops => {
  let count = pops.data;
  return (
    <View>
      <Text style={{fontSize: 30}}> Child</Text>
      <Text style={{fontSize: 30}}> {count}</Text>
    </View>
  );
};

export default Child;
