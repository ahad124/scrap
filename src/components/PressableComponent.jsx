/* eslint-disable eol-last */
import {View, Text, Pressable, StyleSheet} from 'react-native';
import React from 'react';

const PressableComponent = () => {
  const HandlePressIn = () => {
    console.log('Press In');
  };
  const HandlePressOut = () => {
    console.log('Press Out');
  };
  const HandlePressLong = () => {
    console.log('Press long');
  };
  return (
    <View style={styles.container}>
      <Pressable
        style={styles.button}
        onPressIn={HandlePressIn}
        onPressOut={HandlePressOut}
        onLongPress={HandlePressLong}
        delayLongPress={5000}>
        <Text style={styles.buttontext}>Press Me</Text>
      </Pressable>
    </View>
  );
};

export default PressableComponent;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'purple',
  },
  button: {
    padding: 10,
    borderRadius: 5,
    backgroundColor: 'pink',
  },
  buttontext: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'black',
  },
});
