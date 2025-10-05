// AdminProfileScreen.js
import React from 'react';
import { Text, StyleSheet, TouchableOpacity, Image, ScrollView } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import * as Animatable from 'react-native-animatable';
import { useNavigation } from '@react-navigation/native';

const AdminProfile = () => {
  const navigation = useNavigation();

  const handleLogout = () => {
    navigation.replace('Login'); // ✅ Replace so admin can’t go back after logout
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Profile Header */}
      <Animatable.View animation="fadeInDown" duration={800} style={styles.header}>
        <Image
          source={{ uri: 'https://i.pravatar.cc/150?img=5' }}
          style={styles.avatar}
        />
        <Text style={styles.name}>Admin Name</Text>
        <Text style={styles.email}>admin@example.com</Text>
      </Animatable.View>

      {/* Options */}
      <Animatable.View animation="fadeInUp" delay={300} style={styles.optionsContainer}>
        <TouchableOpacity style={styles.option}>
          <Icon name="settings-outline" size={24} color="#4CAF50" />
          <Text style={styles.optionText}>Account Settings</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.option}>
          <Icon name="shield-checkmark-outline" size={24} color="#4CAF50" />
          <Text style={styles.optionText}>Security</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.option}>
          <Icon name="help-circle-outline" size={24} color="#4CAF50" />
          <Text style={styles.optionText}>Help & Support</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.option}>
          <Icon name="notifications-outline" size={24} color="#4CAF50" />
          <Text style={styles.optionText}>Notifications</Text>
        </TouchableOpacity>
      </Animatable.View>

      {/* Logout Button */}
      <Animatable.View animation="fadeInUp" delay={500}>
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Icon name="log-out-outline" size={24} color="white" />
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </Animatable.View>
    </ScrollView>
  );
};

export default AdminProfile;

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#F5F5F5',
    paddingVertical: 20,
    paddingHorizontal: 15,
  },
  header: {
    alignItems: 'center',
    backgroundColor: '#4CAF50',
    padding: 20,
    borderRadius: 20,
    marginBottom: 20,
  },
  avatar: {
    width: 90,
    height: 90,
    borderRadius: 50,
    borderWidth: 2,
    borderColor: '#fff',
    marginBottom: 10,
  },
  name: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
  },
  email: {
    fontSize: 14,
    color: '#f0f0f0',
  },
  optionsContainer: {
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 10,
    marginBottom: 20,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  optionText: {
    fontSize: 16,
    marginLeft: 10,
    color: '#333',
  },
  logoutButton: {
    backgroundColor: '#E53935',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 12,
    borderRadius: 10,
  },
  logoutText: {
    fontSize: 16,
    color: 'white',
    marginLeft: 8,
    fontWeight: 'bold',
  },
});
