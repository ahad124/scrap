import React, { useState, useContext, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  Image,
  StyleSheet,
  Alert,
} from 'react-native';
import { ThemeContext } from './theme/ThemeContext';
import database from '@react-native-firebase/database';
import auth from '@react-native-firebase/auth';

const ReviewScreen = () => {
  const { colors } = useContext(ThemeContext);
  const [username, setUsername] = useState('');
  const [avatar, setAvatar] = useState('');
  const [appReview, setAppReview] = useState('');
  const [sellerReview, setSellerReview] = useState('');
  const [reviews, setReviews] = useState([]);

  // 🔥 Fetch reviews in real-time
  useEffect(() => {
    const reviewsRef = database().ref('Reviews');
    const listener = reviewsRef.on('value', snapshot => {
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

    return () => reviewsRef.off('value', listener);
  }, []);

  const handleSubmit = () => {
    if (!username || !avatar || (!appReview && !sellerReview)) {
      Alert.alert('Error', 'Please fill all required fields');
      return;
    }

    const uid = auth().currentUser?.uid || 'guest';
    const newRef = database().ref('Reviews').push();

    const newReview = {
      id: newRef.key,
      userId: uid,
      username,
      avatar,
      appReview,
      sellerReview,
      createdAt: Date.now(),
    };

    newRef
      .set(newReview)
      .then(() => {
        setUsername('');
        setAvatar('');
        setAppReview('');
        setSellerReview('');
        Alert.alert('Review submitted!');
      })
      .catch(error => Alert.alert('Error', error.message));
  };

  const renderItem = ({ item }) => (
    <View style={[styles.reviewCard, { backgroundColor: colors.card }]}>
      <View style={styles.userRow}>
        <Image source={{ uri: item.avatar }} style={styles.avatar} />
        <Text style={[styles.username, { color: colors.text }]}>{item.username}</Text>
      </View>
      {item.appReview ? (
        <Text style={[styles.reviewText, { color: colors.text }]}>📱 App: {item.appReview}</Text>
      ) : null}
      {item.sellerReview ? (
        <Text style={[styles.reviewText, { color: colors.text }]}>👤 Seller: {item.sellerReview}</Text>
      ) : null}
    </View>
  );

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Text style={[styles.heading, { color: colors.text }]}>Leave a Review</Text>

      <TextInput
        placeholder="Username"
        value={username}
        onChangeText={setUsername}
        style={[styles.input, { borderColor: colors.border, color: colors.text }]}
        placeholderTextColor={colors.iconMuted}
      />

      <TextInput
        placeholder="Avatar Image URL"
        value={avatar}
        onChangeText={setAvatar}
        style={[styles.input, { borderColor: colors.border, color: colors.text }]}
        placeholderTextColor={colors.iconMuted}
      />

      <TextInput
        placeholder="Review about the App"
        value={appReview}
        onChangeText={setAppReview}
        multiline
        style={[styles.input, { borderColor: colors.border, color: colors.text }]}
        placeholderTextColor={colors.iconMuted}
      />

      <TextInput
        placeholder="Review about the Seller"
        value={sellerReview}
        onChangeText={setSellerReview}
        multiline
        style={[styles.input, { borderColor: colors.border, color: colors.text }]}
        placeholderTextColor={colors.iconMuted}
      />

      <TouchableOpacity onPress={handleSubmit} style={styles.button}>
        <Text style={styles.buttonText}>Submit Review</Text>
      </TouchableOpacity>

      <FlatList
        data={reviews}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.reviewList}
        ListEmptyComponent={<Text style={{ color: colors.text }}>No reviews yet.</Text>}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  heading: { fontSize: 22, fontWeight: 'bold', marginBottom: 12 },
  input: { borderWidth: 1, padding: 10, borderRadius: 8, marginBottom: 12 },
  button: {
    backgroundColor: '#cc0000',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 20,
  },
  buttonText: { color: '#fff', fontWeight: 'bold' },
  reviewCard: { padding: 12, borderRadius: 8, marginBottom: 10 },
  userRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 6 },
  avatar: { width: 36, height: 36, borderRadius: 18, marginRight: 10 },
  username: { fontWeight: 'bold' },
  reviewText: { marginTop: 4 },
  reviewList: { paddingTop: 10 },
});

export default ReviewScreen;
