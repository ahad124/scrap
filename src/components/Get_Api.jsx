/* eslint-disable react-native/no-inline-styles */
/* eslint-disable eol-last */
import {View, Text} from 'react-native';
import React, {useEffect, useState} from 'react';
import axios from 'axios';

const Get_Api = () => {
  const [myData, setmyData] = useState([]);
  useEffect(() => {
    // fetch('http://10.0.2.2:3000/users').then((response)=> {
    //     response.json().then((result) => {
    //          console.log(result);
    //     });
    // });
    axios.get('http://10.0.2.2:3000/users').then(result => {
      // console.log(result);
      setmyData(result.data);
    });
  }, []);
  return (
    <View>
      <Text style={{fontSize: 20, marginBottom: 10}}>Get_Api</Text>
      {myData.map(item => (
        <Text key={item.id} style={{fontSize: 20, marginBottom: 10}}>
          {item.name}
        </Text>
      ))}
    </View>
  );
};

export default Get_Api;
