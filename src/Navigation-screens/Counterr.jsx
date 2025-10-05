/* eslint-disable eol-last */
import {View, Text, Button} from 'react-native';
import React from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {decrement, increament, reset} from '../redux/slice/Counterslice';

const Counterr = () => {
  const counter = useSelector(state => state.counter.value);
  const dispatch = useDispatch();
  return (
    <View>
      <Text>Counterr : {counter}</Text>
      <Button title="Increament" onPress={() => dispatch(increament())} />
      <Button title="Decreament" onPress={() => dispatch(decrement())} />
      <Button title="reset" onPress={() => dispatch(reset())} />
    </View>
  );
};

export default Counterr;
