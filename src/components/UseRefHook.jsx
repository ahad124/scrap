/* eslint-disable eol-last */
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import React, {useRef} from 'react';

const UseRefHook = () => {
  const myRef = useRef();
  const handlePress = () => {
    myRef.current.setNativeProps({
      text: 'Ahad',
      style: {color: 'black ', backgroundColor: 'red'},
    });
  };

  return (
    <View style={styles.container}>
      <TextInput
        ref={myRef}
        style={styles.input}
        placeholder="Enter you Text"
        placeholderTextColor="black"
      />
      <TouchableOpacity style={styles.button} onPress={handlePress}>
        <Text style={styles.text}>Submit</Text>
      </TouchableOpacity>
    </View>
  );
};

export default UseRefHook;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 10,
    backgroundColor: 'pink',
  },
  input: {
    width: '100%',
    height: 50,
    marginBottom: 20,
    backgroundColor: 'white',
    borderRadius: 5,
    borderWidth: 2,
    borderColor: 'black',
    paddingHorizontal: 10,
  },
  button: {
    width: '50%',
    height: 50,
    backgroundColor: 'blue',
    padding: 10,
    borderRadius: 5,
    borderWidth: 2,
    borderColor: 'black',
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'white',
  },
});
