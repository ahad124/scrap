/* eslint-disable eol-last */
import {View, Text, Button, StyleSheet} from 'react-native';
import React, {useContext} from 'react';
import {CounterContext} from './Parent';

const SybChild = () => {
  const {counter, Inreament} = useContext(CounterContext);
  return (
    <View style={styles.contaimer}>
      <Text style={styles.text}>Count : {counter}</Text>
      <Button title="Count" onPress={Inreament} />
    </View>
  );
};

export default SybChild;
const styles = StyleSheet.create({
  contaimer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontSize: 18,
    color: 'green',
    marginBottom: 10,
  },
});
