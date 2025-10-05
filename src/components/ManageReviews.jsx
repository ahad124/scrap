/* eslint-disable react-native/no-inline-styles */
import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, Image, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import * as Animatable from 'react-native-animatable';
import database from '@react-native-firebase/database';

const ManageReviews = () => {
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    const ref = database().ref('Reviews');
    const listener = ref.on('value', snapshot => {
      if (snapshot.exists()) {
        const data = snapshot.val();
        const reviewList = Object.keys(data)
          .map(key => ({ id: key, ...data[key] }))
          .sort((a, b) => b.createdAt - a.createdAt); // latest first
        setReviews(reviewList);
      } else {
        setReviews([]);
      }
    });

    return () => ref.off('value', listener);
  }, []);

  const renderStars = rating => {
    return (
      <View style={{ flexDirection: 'row' }}>
        {[...Array(5)].map((_, index) => (
          <Icon
            key={index}
            name={index < rating ? 'star' : 'star-border'}
            size={20}
            color="#FFD700"
          />
        ))}
      </View>
    );
  };

  const renderItem = ({ item, index }) => (
    <Animatable.View
      animation="fadeInUp"
      delay={index * 100}
      duration={600}
      style={styles.cardWrapper}
    >
      <TouchableOpacity activeOpacity={0.9} style={styles.card}>
        <View style={styles.row}>
          <Image source={{ uri: item.avatar }} style={styles.avatar} />
          <View style={{ flex: 1 }}>
            <Text style={styles.username}>{item.username}</Text>
            {item.rating ? renderStars(item.rating) : null}
          </View>
          <Text style={styles.date}>
            {item.createdAt ? new Date(item.createdAt).toLocaleDateString() : ''}
          </Text>
        </View>
        {item.appReview ? (
          <Text style={styles.review}>📱 App: {item.appReview}</Text>
        ) : null}
        {item.sellerReview ? (
          <Text style={styles.review}>👤 Seller: {item.sellerReview}</Text>
        ) : null}
      </TouchableOpacity>
    </Animatable.View>
  );

  return (
    <View style={styles.container}>
      <Animatable.Text animation="fadeInDown" duration={800} style={styles.header}>
        User Reviews
      </Animatable.Text>
      <FlatList
        data={reviews}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        contentContainerStyle={{ paddingBottom: 20 }}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={<Text style={{ color: '#666' }}>No reviews yet.</Text>}
      />
    </View>
  );
};

export default ManageReviews;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f4f6f9',
    padding: 15,
  },
  header: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#333',
  },
  cardWrapper: {
    marginBottom: 12,
  },
  card: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 14,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 10,
  },
  username: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#111',
  },
  review: {
    fontSize: 14,
    color: '#555',
    marginTop: 4,
    lineHeight: 20,
  },
  date: {
    fontSize: 12,
    color: '#888',
  },
});
