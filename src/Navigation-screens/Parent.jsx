/* eslint-disable react-native/no-inline-styles */
/* eslint-disable eol-last */
import {View} from 'react-native';
import React, {createContext, useState} from 'react';
import Child from './Child';
export const CounterContext = createContext();
const Parent = () => {
  const [counter, setcounter] = useState(0);
  const Inreament = () => {
    setcounter(counter + 1);
  };
  return (
    <CounterContext.Provider value={{counter, Inreament}}>
      <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
        <Child />
      </View>
    </CounterContext.Provider>
  );
};

export default Parent;
