/* eslint-disable eol-last */
import {View, Text, ScrollView, StyleSheet} from 'react-native';
import React from 'react';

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
const Grid = () => {
  return (
    <View style={style.mainContainer}>
      <Text style={style.heading}>Grid</Text>
      <ScrollView contentContainerStyle={style.container}>
        {data.map(item => (
          <View key={item.id} style={style.gridItems}>
            <Text style={style.itemtext}>{item.title}</Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
};

const style = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: '#f9f0fa',
  },
  heading: {
    fontSize: 30,
    fontWeight: 'bold',
    color: 'orange',
    textAlign: 'center',
    marginVertical: 20,
    backgroundColor: 'black',
    padding: 15,
  },
  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    textAlign: 'center',
    padding: 15,
    justifyContent: 'space-between',
  },
  gridItems: {
    backgroundColor: 'crimson',
    padding: 20,
    marginBottom: 10,
    height: 100,
    width: '48%',
    justifyContent: 'center ',
    textAlign: 'center',
    borderRadius: 8,
  },
  itemtext: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
});
export default Grid;
