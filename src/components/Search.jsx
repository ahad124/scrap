/* eslint-disable eol-last */
import {View, Text, TextInput, FlatList, StyleSheet} from 'react-native';
import React, {useState} from 'react';

const Search = () => {
  const [SearchQuery, setSearchQuery] = useState('');
  const contacts = [
    {id: 1, name: 'Ali'},
    {id: 2, name: 'Alishba'},
    {id: 3, name: 'Alia'},
    {id: 4, name: 'Alisa'},
    {id: 5, name: 'farzeen'},
  ];
  const filteredContacts = contacts.filter(contact =>
    contact.name.toLowerCase().includes(SearchQuery.toLowerCase()),
  );
  const renderItem = ({item}) => (
    <View style={styles.contactItems}>
      <Text style={styles.contactName}>{item.name}</Text>
    </View>
  );
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Contact List</Text>
      <TextInput
        style={styles.searchbar}
        placeholder="Search contacts"
        placeholderTextColor="black"
        onChangeText={setSearchQuery}
        value={SearchQuery}
      />
      <FlatList
        data={filteredContacts}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.listconainer}
      />
    </View>
  );
};

export default Search;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: 'white',
  },
  title: {
    fontSize: 24,
    marginBottom: 20,
    fontWeight: 'bold',
    color: 'black',
    textAlign: 'center',
  },
  searchbar: {
    height: 40,
    padding: 20,
    marginBottom: 20,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'red',
    paddingHorizontal: 10,
    backgroundColor: 'offwhite',
  },
  listconainer: {
    paddingBottom: 20,
  },
  contactItems: {
    padding: 15,
    borderRadius: 15,
    marginBottom: 15,
    backgroundColor: 'lightgreen',
    shadowColor: 'black',
    shadowOffset: {width: 0, height: 5},
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
    flexDirection: 'row',
    alignItems: 'center',
  },
  contactName: {
    fontSize: 15,
    color: 'Black',
  },
});
