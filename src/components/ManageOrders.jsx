/* eslint-disable react-native/no-inline-styles */
// screens/ManageOrderScreen.jsx
import React, { useState, useEffect } from 'react';
import { View, FlatList, StyleSheet, Image, Text, TouchableOpacity } from 'react-native';
import * as Animatable from 'react-native-animatable';
import database from '@react-native-firebase/database';

const ManageOrders = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    const ref = database().ref('Imagedata');

    const onValueChange = ref.on('value', snapshot => {
      const retrievedData = [];
      snapshot.forEach(childSnapshot => {
        const item = childSnapshot.val();
        if (item) {
          retrievedData.push({
            key: childSnapshot.key,
            images: item.images ?? [],
            scrapType: item.scrapType ?? 'N/A',
            quantity: item.quantity ?? 'N/A',
            option: item.option ?? 'N/A',
            status: item.status ?? 'Pending',  // ✅ include status
          });
        }
      });
      setData(retrievedData);
    });

    return () => ref.off('value', onValueChange);
  }, []);

  // ✅ function to update status
  const updateStatus = (orderId, newStatus) => {
    database()
      .ref(`Imagedata/${orderId}`)
      .update({ status: newStatus })
      .then(() => console.log(`Order ${orderId} updated to ${newStatus}`))
      .catch(err => console.log(err));
  };

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      {item.images && item.images.length > 0 ? (
        <FlatList
          data={item.images}
          horizontal
          keyExtractor={(uri, index) => index.toString()}
          renderItem={({ item: imgUri }) => (
            <Image source={{ uri: imgUri }} style={styles.image} />
          )}
          showsHorizontalScrollIndicator={false}
        />
      ) : (
        <Image source={require('./assets/placeholder.png')} style={styles.image} />
      )}

      <Text style={styles.userName}>Order ID: {item.key}</Text>
      <Text style={styles.details}>Scrap Type: {item.scrapType}</Text>
      <Text style={styles.details}>Quantity: {item.quantity}</Text>
      <Text style={styles.details}>Option: {item.option}</Text>
      <Text
        style={[
          styles.status,
          { color: item.status === 'Accepted' ? 'green' : item.status === 'Rejected' ? 'red' : 'orange' },
        ]}
      >
        Status: {item.status}
      </Text>

      {/* ✅ Accept / Reject Buttons */}
      <View style={styles.actionRow}>
        <TouchableOpacity
          style={[styles.button, { backgroundColor: 'green' }]}
          onPress={() => updateStatus(item.key, 'Accepted')}
        >
          <Text style={styles.btnText}>Accept</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, { backgroundColor: 'red' }]}
          onPress={() => updateStatus(item.key, 'Rejected')}
        >
          <Text style={styles.btnText}>Reject</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <Animatable.Text animation="fadeInDown" style={styles.title}>
        Manage Orders
      </Animatable.Text>

      <FlatList
        data={data}
        keyExtractor={item => item.key}
        renderItem={renderItem}
        contentContainerStyle={{ paddingBottom: 20 }}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

export default ManageOrders;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: 'white',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 16,
    alignSelf: 'center',
    color: 'black',
  },
  card: {
    backgroundColor: '#f9f9f9',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 5,
    elevation: 4,
  },
  image: {
    width: 120,
    height: 120,
    borderRadius: 10,
    marginRight: 10,
    resizeMode: 'cover',
  },
  userName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  details: {
    fontSize: 14,
    color: '#555',
    marginTop: 2,
  },
  status: {
    fontSize: 14,
    fontWeight: 'bold',
    marginTop: 5,
  },
  actionRow: {
    flexDirection: 'row',
    marginTop: 10,
    justifyContent: 'space-between',
  },
  button: {
    flex: 1,
    padding: 10,
    marginHorizontal: 5,
    borderRadius: 8,
    alignItems: 'center',
  },
  btnText: {
    color: 'white',
    fontWeight: 'bold',
  },
});
