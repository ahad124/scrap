/* eslint-disable react-native/no-inline-styles */
import React, { useContext, useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
  FlatList,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { ThemeContext } from './theme/ThemeContext';
import * as Animatable from 'react-native-animatable';
import database from '@react-native-firebase/database';
import auth from '@react-native-firebase/auth';

const scrapTypes = ['Brass', 'Plastic', 'Steel', 'Iron', 'Aluminium', 'Lead'];
const reviews = ['Sajawal Rana', 'Kashif Ali', 'Robert Jackson'];

const UserHomeScreen = ({navigation}) => {
  const { colors } = useContext(ThemeContext);
  const themedStyles = styles(colors);
  const [recentUploads, setRecentUploads] = useState([]);
  const [userName, setUserName] = useState(''); // 👈 new state

  // ✅ Fetch user uploads
  useEffect(() => {
    const uid = auth().currentUser?.uid;
    if (!uid) {
      return;
    }
    const ref = database().ref('Imagedata');
    const onValueChange = ref.on('value', snapshot => {
      const data = snapshot.val();
      if (data) {
        const uploads = Object.keys(data)
          .map(key => ({ id: key, ...data[key] }))
          .filter(item => item.userId === uid); // ✅ only logged-in user's uploads
        setRecentUploads(uploads.reverse()); // latest first
      } else {
        setRecentUploads([]);
      }
    });

    return () => ref.off('value', onValueChange);
  }, []);

  // ✅ Fetch user profile (name)
  useEffect(() => {
    const uid = auth().currentUser?.uid;
    if (!uid) {
      return;
    }

    const ref = database().ref(`users/${uid}`);
    ref.once('value').then(snapshot => {
      const userData = snapshot.val();
      if (userData) {
        setUserName(`${userData.firstName} ${userData.lastName}`);
      }
    });
  }, []);

  return (
    <Animatable.View animation="fadeIn" duration={600} style={{ flex: 1 }}>
      <ScrollView style={themedStyles.container}>
        {/* Top Header */}
        <View style={themedStyles.header}>
          <View style={themedStyles.userInfo}>
            <Image
              source={{ uri: 'https://i.pravatar.cc/150?img=3' }}
              style={themedStyles.avatar}
            />
            <View>
              <Text style={themedStyles.welcomeText}>Welcome Back,</Text>
              <Text style={themedStyles.userName}>{userName || 'Guest'}</Text>
            </View>
          </View>
          <TouchableOpacity>
            <Icon name="notifications" size={26} color={colors.icon} />
          </TouchableOpacity>
        </View>
        {/* Enhanced Banner */}
        <View style={themedStyles.enhancedBanner}>
          {/* Left Button */}
          <TouchableOpacity style={themedStyles.pillButton} onPress={()=>navigation.navigate('Upload')}>
            <Text style={themedStyles.pillText}>Donate</Text>
          </TouchableOpacity>

          {/* Center Content */}
          <View style={themedStyles.bannerCenter}>
            <Icon name="handshake" size={34} color="#B71C1C" style={{ marginBottom: 5 }} />
            <Text style={themedStyles.bannerTitle}>Join the Scrap Movement</Text>
            <Text style={themedStyles.bannerSubtitle}>Sell or Donate, help the planet</Text>

            {/* Dot Indicators */}
            <View style={themedStyles.dots}>
              <View style={[themedStyles.dot, { backgroundColor: '#B71C1C' }]} />
              <View style={themedStyles.dot} />
              <View style={themedStyles.dot} />
            </View>
          </View>

          {/* Right Button */}
          <TouchableOpacity style={themedStyles.pillButton} onPress={()=>navigation.navigate('Upload')}>
            <Text style={themedStyles.pillText}>Sell</Text>
          </TouchableOpacity>
        </View>

        {/* Submit Scrap Button */}
        <TouchableOpacity style={themedStyles.submitBtn} onPress={()=>navigation.navigate('Upload')}>
          <Icon name="upload" size={22} color="#fff" />
          <Text style={themedStyles.submitText}>Submit Your Scrap</Text>
        </TouchableOpacity>

        {/* Scrap Categories */}
        <Text style={themedStyles.sectionTitle}>Scrap Categories</Text>
        <View style={themedStyles.grid}>
          {scrapTypes.map((type, idx) => (
            <Animatable.View key={idx} animation="fadeInUp" delay={idx * 100} style={themedStyles.gridItem}>
              <Icon name="category" size={22} color={colors.icon} />
              <Text style={{ color: colors.text }}>{type}</Text>
            </Animatable.View>
          ))}
        </View>

        {/* Recent Uploads */}
        <Text style={themedStyles.sectionTitle}>Recent Activity</Text>
        {recentUploads.length > 0 ? (
          recentUploads.map((item, idx) => (
            <Animatable.View
              key={item.id}
              animation="fadeInLeft"
              delay={idx * 100}
              style={themedStyles.card}
            >
              <Text style={themedStyles.boldText}>{item.scrapType}</Text>
              <Text style={{ color: colors.text }}>Quantity: {item.quantity}</Text>
              <Text
                style={{
                  color:
                    item.status === 'Accepted'
                      ? 'green'
                      : item.status === 'Rejected'
                      ? 'red'
                      : 'orange',
                  fontWeight: 'bold',
                }}
              >
                Status: {item.status ?? 'Pending'}
              </Text>
            </Animatable.View>
          ))
        ) : (
          <Text style={{ color: colors.text, textAlign: 'center' }}>
            No recent uploads
          </Text>
        )}

        {/* Review Section */}
        <Text style={themedStyles.sectionTitle}>What People Say</Text>
        <FlatList
          data={reviews}
          horizontal
          keyExtractor={(item, index) => index.toString()}
          renderItem={({ item, index }) => (
            <Animatable.View
              animation="zoomIn"
              delay={index * 100}
              style={themedStyles.reviewCard}
            >
              <Text style={[themedStyles.reviewName, { color: colors.text }]}>{item}</Text>
              <Text style={{ color: '#FFD700' }}>⭐⭐⭐⭐⭐</Text>
            </Animatable.View>
          )}
        />
      </ScrollView>
    </Animatable.View>
  );
};

const styles = (colors) =>
  StyleSheet.create({
    container: { flex: 1, padding: 10, backgroundColor: colors.background },
    header: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 15,
    },
    userInfo: { flexDirection: 'row', alignItems: 'center' },
    avatar: { width: 40, height: 40, borderRadius: 20, marginRight: 10 },
    welcomeText: { fontSize: 12, color: colors.text },
    userName: { fontSize: 16, fontWeight: 'bold', color: colors.text },
    submitBtn: {
      flexDirection: 'row',
      backgroundColor: '#B71C1C',
      padding: 12,
      borderRadius: 10,
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: 20,
    },
    submitText: { color: '#fff', marginLeft: 8, fontWeight: 'bold' },
    sectionTitle: { fontSize: 16, fontWeight: 'bold', marginBottom: 10, color: colors.text },
    grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
    gridItem: {
      width: '30%',
      alignItems: 'center',
      padding: 10,
      marginBottom: 10,
      backgroundColor: colors.card,
      borderRadius: 8,
    },
    card: {
      backgroundColor: colors.card,
      padding: 12,
      borderRadius: 10,
      marginBottom: 10,
    },
    boldText: { fontWeight: 'bold', color: colors.text },
    reviewCard: {
      width: 120,
      backgroundColor: colors.card,
      padding: 10,
      marginRight: 10,
      borderRadius: 10,
      alignItems: 'center',
    },
    reviewName: { fontWeight: 'bold', marginBottom: 5 },
    enhancedBanner: {
      flexDirection: 'row',
      alignItems: 'center',
      borderWidth: 1,
      borderColor: '#B71C1C',
      borderRadius: 12,
      padding: 10,
      backgroundColor: colors.card,
      justifyContent: 'space-between',
      marginBottom: 20,
      elevation: 2,
      shadowColor: '#000',
      shadowOpacity: 0.1,
      shadowRadius: 5,
    },
    bannerCenter: {
      alignItems: 'center',
      flex: 1,
      paddingHorizontal: 10,
    },
    bannerTitle: {
      fontSize: 16,
      fontWeight: 'bold',
      color: '#B71C1C',
      marginBottom: 4,
    },
    bannerSubtitle: {
      fontSize: 12,
      color: colors.text,
      textAlign: 'center',
    },
    pillButton: {
      backgroundColor: '#B71C1C',
      paddingHorizontal: 12,
      paddingVertical: 6,
      borderRadius: 20,
    },
    pillText: {
      color: '#fff',
      fontSize: 12,
      fontWeight: 'bold',
    },
    dots: {
      flexDirection: 'row',
      justifyContent: 'center',
      marginTop: 8,
    },
    dot: {
      width: 8,
      height: 8,
      borderRadius: 4,
      backgroundColor: '#ccc',
      marginHorizontal: 4,
    },
  });

export default UserHomeScreen;
