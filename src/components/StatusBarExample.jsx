/* eslint-disable eol-last */
import {View, Text, StatusBar, StyleSheet} from 'react-native';
import React from 'react';

const StatusBarExample = () => {
  return (
    <View style={styles.conatiner}>
      <StatusBar
        barStyle={'dark-content'}
        backgroundColor="red"
        hidden={false}
        translucent={false}
      />
      <Text style={styles.text}>StatusBar</Text>
    </View>
  );
};

export default StatusBarExample;
const styles = StyleSheet.create({
  conatiner: {
    backgroundColor: 'pink',
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1,
  },
  text: {
    fontSize: 19,
    fontWeight: 'bold',
  },
});
