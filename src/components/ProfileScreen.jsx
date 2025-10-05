/* eslint-disable react/no-unstable-nested-components */
/* eslint-disable react-native/no-inline-styles */
import React, { useContext, useState ,useEffect} from 'react';
import { View, Text, Switch, TouchableOpacity, Image, StyleSheet, Alert, TextInput } from 'react-native';
import auth from '@react-native-firebase/auth';
import Icon from 'react-native-vector-icons/Ionicons';
import * as ImagePicker from 'react-native-image-picker';
import { ThemeContext } from './theme/ThemeContext';
import database from '@react-native-firebase/database';


const ProfileScreen = ({navigation}) => {
  const { darkMode, toggleDarkMode } = useContext(ThemeContext);
  const [editingUsername, setEditingUsername] = useState(false);
  const [username, setUsername] = useState('John Doe');
  const [avatar, setAvatar] = useState(null);

  useEffect(() => {
  const uid = auth().currentUser?.uid;
  if (!uid) {return;}

  const ref = database().ref(`/users/${uid}`);
  ref.once('value').then(snapshot => {
    if (snapshot.exists()) {
      const userData = snapshot.val();
      setUsername(userData.fullName || 'User');  // 👈 get full name from DB
      if (userData.avatar) {setAvatar(userData.avatar);}
    }
  });
}, []);


  const handleLogout = () => {
    auth().signOut().then(() => {
        Alert.alert('Logged Out', 'You have been logged out successfully');
        navigation.reset({
          index: 0,
          routes: [{ name: 'Login' }], // Replace 'Login' with your login screen name
        });
      })
      .catch(error => {
        Alert.alert('Error', error.message);
      });
  };

  const changeAvatar = () => {
    ImagePicker.launchImageLibrary({ mediaType: 'photo' }, (response) => {
      if (!response.didCancel && !response.error && response.assets.length > 0) {
        setAvatar(response.assets[0].uri);
      }
    });
  };

  const handleUsernameChange = () => {
  const uid = auth().currentUser?.uid;
  if (!uid) {return;}

  database()
    .ref(`/users/${uid}`)
    .update({ fullName: username })   // 👈 save new name in DB
    .then(() => {
      setEditingUsername(false);
      Alert.alert('Username updated!', username);
    });
};
  const Option = ({ icon, label, onPress }) => (
    <TouchableOpacity style={styles.option} onPress={onPress}>
      <Icon name={icon} size={22} color={darkMode ? '#fff' : '#333'} />
      <Text style={[styles.optionText, { color: darkMode ? '#fff' : '#333' }]}>{label}</Text>
      <Icon name="chevron-forward" size={20} color={darkMode ? '#aaa' : '#888'} />
    </TouchableOpacity>
  );

  return (
    <View style={[styles.container, { backgroundColor: darkMode ? '#121212' : '#fff' }]}>
      <View style={styles.profileContainer}>
        <TouchableOpacity onPress={changeAvatar}>
          <Image
           source={
  avatar
    ? { uri: avatar }
    : { uri: 'https://www.gravatar.com/avatar/00000000000000000000000000000000?d=mp&f=y' }
}
            style={styles.avatar}
          />
        </TouchableOpacity>
        {editingUsername ? (
          <View style={styles.usernameEdit}>
            <TextInput
              value={username}
              onChangeText={setUsername}
              style={[styles.input, { color: darkMode ? '#fff' : '#000' }]}
              placeholder="Enter username"
              placeholderTextColor={darkMode ? '#ccc' : '#888'}
            />
            <TouchableOpacity onPress={handleUsernameChange}>
              <Icon name="checkmark" size={22} color="#4CAF50" />
            </TouchableOpacity>
          </View>
        ) : (
          <TouchableOpacity onLongPress={() => setEditingUsername(true)}>
            <Text style={[styles.username, { color: darkMode ? '#fff' : '#000' }]}>{username}</Text>
          </TouchableOpacity>
        )}
      </View>

      <View style={styles.section}>
        <Option icon="notifications-outline" label="Notifications" onPress={() => Alert.alert('Notifications')} />
        <Option icon="help-circle-outline" label="Help & Support" onPress={() => navigation.navigate('Help')} />
        <Option icon="information-circle-outline" label="App Info" onPress={() => navigation.navigate('About')} />
      </View>

      <View style={styles.section}>
        <View style={styles.option}>
          <Icon name="moon-outline" size={22} color={darkMode ? '#fff' : '#333'} />
          <Text style={[styles.optionText, { color: darkMode ? '#fff' : '#333' }]}>Dark Mode</Text>
          <Switch value={darkMode} onValueChange={toggleDarkMode} />
        </View>
        <TouchableOpacity style={styles.logout} onPress={handleLogout}>
          <Icon name="log-out-outline" size={22} color="#E53935" />
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default ProfileScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  profileContainer: {
    alignItems: 'center',
    marginBottom: 30,
  },
  avatar: {
    height: 100,
    width: 100,
    borderRadius: 50,
    marginBottom: 10,
  },
  username: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  usernameEdit: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  input: {
    borderBottomWidth: 1,
    fontSize: 16,
    width: 160,
    marginRight: 10,
    borderColor: '#aaa',
  },
  section: {
    marginTop: 10,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    justifyContent: 'space-between',
  },
  optionText: {
    flex: 1,
    marginLeft: 12,
    fontSize: 16,
  },
  logout: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 30,
  },
  logoutText: {
    marginLeft: 10,
    color: '#E53935',
    fontSize: 16,
  },
});
