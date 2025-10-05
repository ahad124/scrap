/* eslint-disable eol-last */
import {
  View,
  Text,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import React, {useState} from 'react';

const Loader = () => {
  const [loading, setloading] = useState(false);
  const loaderr = () => {
    setloading(!loading);
  };
  return (
    <View style={styles.continer}>
      <TouchableOpacity style={styles.button} onPress={loaderr}>
        <Text style={styles.buttontext}>
          {loading ? 'Hide Loader' : 'Show Loader'}
        </Text>
      </TouchableOpacity>
      {loading && (
        <View style={styles.loadingcontainer}>
          <ActivityIndicator size="large" color="red" />
          <Text style={styles.loadingtext}>Loading....</Text>
        </View>
      )}
    </View>
  );
};

export default Loader;

const styles = StyleSheet.create({
  continer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#D5F5AB',
  },
  button: {
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: '#EBF995',
    borderRadius: 15,
    marginBottom: 20,
  },
  buttontext: {
    color: 'black',
    fontSize: 20,
    fontWeight: 'bold',
  },
  loadingcontainer: {
    backgroundColor: 'white',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: 'black',
    height: 100,
    width: 100,
    elevation: 5,
  },
  loadingtext: {
    color: 'black',
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 10,
  },
});
