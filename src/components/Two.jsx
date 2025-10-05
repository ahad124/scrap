/* eslint-disable react-native/no-inline-styles */
/* eslint-disable eol-last */
import {View, Text, Button} from 'react-native';
import React from 'react';
import {useCounterstate} from '../zustand/store';

const Two = () => {
  const {counter, increament, decreament} = useCounterstate();
  return (
    <View>
      <Text style={{fontSize: 30}}>counter : {counter}</Text>
      <Button title="Inreament" onPress={increament} />
      <Button title="Decreament" onPress={decreament} />
    </View>
  );
};

export default Two;
