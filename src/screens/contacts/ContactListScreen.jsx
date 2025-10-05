/* eslint-disable eol-last */
import {FlatList, Text} from 'react-native';
import React from 'react';
import {data} from './userContact';
import ContactItems from '../../components/ContactItems';
import {styles} from './styles';
const ContactListScreen = () => {
  const renderItem = ({item}) => (
    <ContactItems name={item.name} email={item.email} />
  );
  return (
    <FlatList
      data={data}
      renderItem={renderItem}
      keyExtractor={item => item.id}
      contentContainerStyle={styles.list}
      ListHeaderComponent={<Text style={styles.heading}> Contacts</Text>}
    />
  );
};

export default ContactListScreen;
