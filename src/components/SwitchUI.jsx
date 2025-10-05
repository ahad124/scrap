/* eslint-disable eol-last */
import { View,Text, Switch } from 'react-native';
import React, { useState } from 'react';

const SwitchUI = () => {
    const [enable,setenable] = useState(false);
    const toggle = () => setenable(previousState=>!previousState);
  return (
    <View className={`flex-1 justify-center items-center ${enable ? 'bg-black' : 'bg-white'}`}>
        <Text className={`items-center text-lg ${enable ? 'text-white' : 'text-black'}`}>Switch is {enable ? 'On' : 'Off'}</Text>
      <Switch
      trackColor={{true:'blue',false : 'gray'}}
      thumbColor={enable ? 'green' : 'white' }
      onValueChange={toggle}
      style={{transform:[{scaleX:1.5},{scaleY:1.5}]}}
      />
    </View>
  );
};

export default SwitchUI;