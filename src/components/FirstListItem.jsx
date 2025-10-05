/* eslint-disable eol-last */
import {View, Text, FlatList, StyleSheet} from 'react-native';
import React from 'react';

const FirstListItem = () => {
  const data = [
    {id: 1, title: 'Item 1'},
    {id: 2, title: 'Item 2'},
    {id: 3, title: 'Item 3'},
    {id: 4, title: 'Item 4'},
    {id: 5, title: 'Item 5'},
    {id: 6, title: 'Item 6'},
    {id: 7, title: 'Item 7'},
    {id: 8, title: 'Item 8'},
    {id: 9, title: 'Item 9'},
    {id: 10, title: 'Item 10'},
  ];
  const renderitem = ({item}) => (
    <View style={style.item}>
      <Text style={style.title}>{item.title} </Text>
    </View>
  );
  return (
    <View style={style.container}>
      <FlatList
        data={data}
        renderItem={renderitem}
        keyExtractor={item => item.id}
        contentContainerStyle={style.list}
      />
    </View>
  );
};

const style = StyleSheet.create({
  container: {
    backgroundColor: ' off white',
    paddingTop: 15,
  },
  list: {
    paddingHorizontal: 10,
  },
  item: {
    backgroundColor: 'lavender',
    padding: 10,
    borderWidth: 5,
    borderColor: 'black',
    borderRadius: 8,
    marginVertical: 9,
    shadowColor: 'black',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  title: {
    color: 'black',
    fontSize: 18,
  },
});
export default FirstListItem;
