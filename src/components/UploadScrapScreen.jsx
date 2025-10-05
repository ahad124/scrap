/* eslint-disable react-native/no-inline-styles */
import React, { useState, useContext } from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet, ScrollView, Alert } from 'react-native';
import { ThemeContext } from './theme/ThemeContext';
import { launchCamera, launchImageLibrary } from 'react-native-image-picker';
import database from '@react-native-firebase/database';
import auth from '@react-native-firebase/auth';
import Icon from 'react-native-vector-icons/MaterialIcons';

const quantities = ['1 kg', '2 kg', '3 kg', '5 kg', '10 kg', '20 kg'];
const scrapTypes = ['Plastic', 'Metal', 'Paper', 'Glass'];

const UploadScrapScreen = () => {
  const [images, setImages] = useState([]);
  const [selectedQty, setSelectedQty] = useState(null);
  const [selectedOption, setSelectedOption] = useState('Sell');
  const [scrapType, setScrapType] = useState(scrapTypes[0]);
  const [loading, setLoading] = useState(false);

  const { colors } = useContext(ThemeContext);

  const selectImage = () => {
    Alert.alert(
      'Choose an option',
      'Would you like to pick image from gallery or capture?',
      [
        {
          text: 'Take Photo',
          onPress: () => {
            launchCamera({ mediaType: 'photo' }, response => {
              if (!response.didCancel && !response.errorCode) {
                const newImage = { uri: response.assets[0].uri };
                setImages(prevImages => [...prevImages, newImage]);
              }
            });
          },
        },
        {
          text: 'Choose from Gallery',
          onPress: () => {
            launchImageLibrary({ mediaType: 'photo', selectionLimit: 1 }, response => {
              if (!response.didCancel && !response.errorCode) {
                const newImage = { uri: response.assets[0].uri };
                setImages(prevImages => [...prevImages, newImage]);
              }
            });
          },
        },
        { text: 'Cancel', style: 'cancel' },
      ],
      { cancelable: true }
    );
  };

  const deleteImage = index => {
    const updatedImages = images.filter((_, i) => i !== index);
    setImages(updatedImages);
  };

  const handleUpload = async () => {
    if (!images.length || !selectedQty) {
      Alert.alert('Error', 'Please select image and quantity.');
      return;
    }
    setLoading(true);

    const uid = auth().currentUser?.uid;
    const newreference = database().ref('Imagedata').push();

    newreference
      .set({
        userId: uid,
        images: images.map(img => img.uri),
        quantity: selectedQty,
        scrapType: scrapType,
        option: selectedOption,
        status: 'Pending',
        createdAt: Date.now(),
      })
      .then(() => {
        setLoading(false);
        Alert.alert('Information Saved');
        setImages([]);
      })
      .catch(error => {
        setLoading(false);
        Alert.alert('Error', error.message);
        console.log(error);
      });
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: colors.background }}>
      <View style={[styles.container]}>
        {/* Title */}
        <Text style={[styles.title, { color: colors.text }]}>Upload Scrap</Text>

        {/* Sell / Donate toggle */}
        <View style={styles.toggleContainer}>
          {['Sell', 'Donate'].map(option => (
            <TouchableOpacity
              key={option}
              style={[
                styles.toggleButton,
                {
                  backgroundColor: selectedOption === option ? '#B71C1C' : '#eee',
                },
              ]}
              onPress={() => setSelectedOption(option)}
            >
              <Text
                style={{
                  color: selectedOption === option ? '#fff' : '#333',
                  fontWeight: 'bold',
                }}
              >
                {option}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Image upload section */}
        <Text style={[styles.section, { color: colors.text }]}>Upload Image</Text>
        <View style={styles.imageGrid}>
          {images.map((img, index) => (
            <View key={index} style={styles.imageWrapper}>
              <Image source={{ uri: img.uri }} style={styles.image} />
              <TouchableOpacity style={styles.deleteBtn} onPress={() => deleteImage(index)}>
                <Icon name="close" size={18} color="#fff" />
              </TouchableOpacity>
            </View>
          ))}

          {/* Add button */}
          <TouchableOpacity style={styles.addImageBox} onPress={selectImage}>
            <Icon name="add-a-photo" size={32} color="#B71C1C" />
            <Text style={{ color: '#B71C1C', fontSize: 12 }}>Add</Text>
          </TouchableOpacity>
        </View>

        {/* Quantity options */}
        <Text style={[styles.section, { color: colors.text }]}>Select Quantity</Text>
        <View style={styles.optionRow}>
          {quantities.map(qty => (
            <TouchableOpacity
              key={qty}
              style={[
                styles.optionChip,
                {
                  backgroundColor: selectedQty === qty ? '#B71C1C' : '#f0f0f0',
                },
              ]}
              onPress={() => setSelectedQty(qty)}
            >
              <Text style={{ color: selectedQty === qty ? '#fff' : '#333', fontWeight: '500' }}>
                {qty}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Scrap type options */}
        <Text style={[styles.section, { color: colors.text }]}>Select Scrap Type</Text>
        <View style={styles.optionRow}>
          {scrapTypes.map(type => (
            <TouchableOpacity
              key={type}
              style={[
                styles.optionChip,
                {
                  backgroundColor: scrapType === type ? '#B71C1C' : '#f0f0f0',
                },
              ]}
              onPress={() => setScrapType(type)}
            >
              <Text style={{ color: scrapType === type ? '#fff' : '#333', fontWeight: '500' }}>
                {type}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Submit button */}
        <TouchableOpacity
          style={[styles.uploadButton, { backgroundColor: '#B71C1C' }]}
          onPress={handleUpload}
          disabled={loading}
        >
          <Text style={{ color: '#fff', fontWeight: 'bold' }}>
            {loading ? 'Submitting...' : 'Submit'}
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { padding: 16 },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 12, alignSelf: 'center' },
  section: { marginTop: 18, fontWeight: 'bold', fontSize: 16 },
  toggleContainer: { flexDirection: 'row', justifyContent: 'center', marginVertical: 10 },
  toggleButton: {
    flex: 1,
    padding: 12,
    borderRadius: 10,
    alignItems: 'center',
    marginHorizontal: 5,
  },
  imageGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginTop: 10 },
  imageWrapper: { width: 100, height: 100, borderRadius: 10, overflow: 'hidden', position: 'relative' },
  image: { width: '100%', height: '100%' },
  deleteBtn: {
    position: 'absolute',
    top: 4,
    right: 4,
    backgroundColor: 'rgba(0,0,0,0.6)',
    borderRadius: 12,
    padding: 2,
  },
  addImageBox: {
    width: 100,
    height: 100,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: '#B71C1C',
    justifyContent: 'center',
    alignItems: 'center',
  },
  optionRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginTop: 10,
  },
  optionChip: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    marginRight: 8,
    marginBottom: 8,
  },
  uploadButton: { marginTop: 30, padding: 15, borderRadius: 10, alignItems: 'center' },
});

export default UploadScrapScreen;
