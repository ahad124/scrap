/* eslint-disable eol-last */
import {View, Text, SectionList, StyleSheet} from 'react-native';
import React from 'react';

const ItemList = [
  {
    title: 'Fruits',
    data: [
      {id: 1, title: 'Apple'},
      {id: 2, title: 'Mango'},
      {id: 3, title: 'kiwi'},
    ],
  },
  {
    title: 'Vegetables',
    data: [
      {id: 4, title: 'Potato'},
      {id: 5, title: 'Tomato'},
      {id: 6, title: 'onion'},
    ],
  },
];
const SectionListItem = () => {
  const renderitem = ({item}) => (
    <View style={style.item}>
      <Text style={style.title}>{item.title} </Text>
    </View>
  );
  const renderSectionHeader = ({section}) => (
    <View style={style.header}>
      <Text style={style.headertile}>{section.title} </Text>
    </View>
  );
  return (
    <View style={style.container}>
      <SectionList
        sections={ItemList}
        renderItem={renderitem}
        keyExtractor={item => item.id}
        renderSectionHeader={renderSectionHeader}
      />
    </View>
  );
};

const style = StyleSheet.create({
  container: {
    backgroundColor: 'off white',
    marginVertical: 10,
  },
  item: {
    backgroundColor: '#add8e6',
    borderRadius: 10,
    borderColor: 'black',
    padding: 15,
    marginVertical: 10,
    marginHorizontal: 10,
  },
  title: {
    fontSize: 20,
  },
  header: {
    backgroundColor: '#90ee90',
    borderRadius: 5,
    marginVertical: 20,
    padding: 15,
    marginHorizontal: 5,
  },
  headertile: {
    fontSize: 20,
    fontWeight: 'bold',
  },
});
export default SectionListItem;
