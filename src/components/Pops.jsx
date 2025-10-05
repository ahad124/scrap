/* eslint-disable react-native/no-inline-styles */
/* eslint-disable eol-last */
import {View, Text, Button} from 'react-native';
import React, {useState} from 'react';
import Child from './Child';

const Pops = () => {
  const [count, Counter] = useState(0);
  return (
    <View>
      <Text style={{fontSize: 30}}> Pops</Text>
      <Button title="Count" onPress={() => Counter(count + 1)} />
      <Child data={count} />
    </View>
  );
};

export default Pops;
