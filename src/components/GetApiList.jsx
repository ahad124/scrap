/* eslint-disable eol-last */
import {View, Text, FlatList, StyleSheet} from 'react-native';
import React, {useEffect, useState} from 'react';
import axios from 'axios';

const GetApiList = () => {
  const [myData, setmyData] = useState([]);
  useEffect(() => {
    axios.get('http://10.0.2.2:3000/users').then(response => {
      setmyData(response.data);
    });
  }, []);
  const renderItem = ({item}) => (
    <View style={styles.card}>
      <Text style={styles.name}>{item.name}</Text>
      <Text style={styles.email}>{item.email}</Text>
    </View>
  );
  return (
    <View style={styles.container}>
      <Text style={styles.header}>User</Text>
      <FlatList
        data={myData}
        renderItem={renderItem}
        keyExtractor={item => item.id}
      />
    </View>
  );
};

export default GetApiList;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'off white',
    padding: 20,
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    color: 'black',
  },
  card: {
    backgroundColor: 'pink',
    marginBottom: 20,
    padding: 10,
    shadowColor: 'black',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.2,
    elevation: 8,
    borderRadius: 10,
    borderLeftWidth: 5,
    borderLeftColor: 'green',
  },
  name: {
    fontSize: 20,
    color: 'grey',
    fontWeight: 'bold',
    marginBottom: 10,
  },
  email: {
    fontSize: 19,
    color: 'grey',
  },
});
