/* eslint-disable eol-last */
import {View, Text, Platform, StyleSheet} from 'react-native';
import React from 'react';

const PlatformExample = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.WelcomeText}>Welcome User</Text>
      <Text style={styles.PlatformText}>
        {Platform.select({
          ios: 'You are using IOS device',
          android: 'You are using Andriod device',
          macos: 'You are using MacOS device',
        })}
      </Text>
    </View>
  );
};

export default PlatformExample;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Platform.select({
      ios: 'blue',
      android: 'lightgreen',
    }),
    justifyContent: 'center',
    alignItems: 'center',
  },
  WelcomeText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'black',
  },
  PlatformText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Platform.OS === 'ios' ? 'blue' : 'green',
  },
});
