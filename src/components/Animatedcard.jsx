/* eslint-disable eol-last */

import { View, Text, TouchableOpacity,Image } from 'react-native';
import React from 'react';
import Animated , {useSharedValue , useAnimatedStyle , withSpring} from 'react-native-reanimated';


const Animatedcard = () => {
  const flip = useSharedValue(0);

  const frontimage = require('../image/images.jpg');
  const backimage = require('../image/7CqYFk.jpg');

  const animatedflipfront = useAnimatedStyle(()=>{
    return{
      transform :[
        {perspective : 1000},
        {rotateY : `${flip.value}deg`},
      ],
      opacity : flip.value < 90 ? 1 : 0,
    };
  });
  const animatedflipback = useAnimatedStyle(()=>{
    return{
      transform :[
        {perspective : 1000},
        {rotateY : `${flip.value + 180}deg`},
      ],
      opacity : flip.value >= 90 ? 1 : 0,
    };
  });
  const handleflip = ()=> {
    flip.value = withSpring(flip.value === 0 ? 180 : 0);
  };
  return (
    <View className="flex-1 justify-center items-center bg-green-600">
      <View className="w-64 h-64 relative">
        <Animated.View
          style={[animatedflipfront]}
          className="w-full h-full justify-center items-center bg-slate-50 absolute rounded-3xl shadow-xl"
        >
          <Image
          source={frontimage}
          resizeMode="cover"
          className="w-56 h-36 rounded-lg"
          />
          <Text className="font-bold text-orange-600 mt-3 text-lg">Ronaldo side</Text>
          <Text className="font-semibold text-orange-600 text-sm mt-1">This is Front</Text>
        </Animated.View>
        <Animated.View
        style={[animatedflipback]}
        className="w-full h-full justify-center items-center bg-slate-50 absolute rounded-3xl shadow-xl"
        >
          <Image
          source={backimage}
          resizeMode="cover"
          className="w-56 h-36 rounded-lg"
          />
          <Text className="font-bold text-purple-800 mt-3 text-lg">Messi side</Text>
          <Text className="font-semibold text-purple-800 text-sm mt-1">This is Back</Text>
        </Animated.View>
      </View>
      <TouchableOpacity  onPress={handleflip} className="mt-8 px-8 py-3 bg-indigo-900 rounded-2xl ">
        <Text className="font-semibold text-lg text-cyan-700 justify-center items-center">Click to Flip</Text>
      </TouchableOpacity>
    </View>
  );
};

export default Animatedcard;