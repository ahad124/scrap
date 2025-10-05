/* eslint-disable react-native/no-inline-styles */
/* eslint-disable eol-last */
import {View, Text} from 'react-native';
import React from 'react';
import Two from './Two';

const One = () => {
  return (
    <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
      <Text>One</Text>
      <Two />
    </View>
  );
};
export default One;
