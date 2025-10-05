/* eslint-disable react-native/no-inline-styles */
/* eslint-disable eol-last */
import {View, Text, Button} from 'react-native';
import React, {useEffect, useState} from 'react';

const UseEffectHook = () => {
  const [counter, setCounter] = useState(0);
  const [score, setScore] = useState(20);
  //   useEffect(()=> {
  //     console.log('I am a useEffect hook');
  //   }, [counter]);
  return (
    <View>
      <Text style={{fontSize: 30, marginBottom: 20}}>UseEffectHook</Text>
      <Text style={{fontSize: 30, marginBottom: 20}}>Counter : {counter}</Text>
      <Text style={{fontSize: 30, marginBottom: 20}}>Score : {score}</Text>
      <Button title="Counter" onPress={() => setCounter(counter + 1)} />
      <Button title="Score" onPress={() => setScore(score + 1)} />

      <InfoDetails count={counter} points={score} />
    </View>
  );
};

const InfoDetails = ({count, points}) => {
  useEffect(() => {
    console.log('I am a child phase');
  }, [count]);
  return (
    <View>
      <Text style={{fontSize: 30, marginBottom: 20}}>Info</Text>
      <Text style={{fontSize: 30, marginBottom: 20}}>Counter : {count}</Text>
      <Text style={{fontSize: 30, marginBottom: 20}}>Points : {points}</Text>
    </View>
  );
};
export default UseEffectHook;
