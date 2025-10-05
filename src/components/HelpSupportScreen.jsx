/* eslint-disable react-native/no-inline-styles */
import React, { useState, useContext } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  TextInput,
  LayoutAnimation,
  Platform,
  UIManager,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useNavigation } from '@react-navigation/native';
import { ThemeContext } from './theme/ThemeContext';
import * as Animatable from 'react-native-animatable';

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

const helpTopics = [
  {
    icon: 'upload',
    title: 'How to Submit Scrap?',
    description: 'Go to the Upload section, select scrap type, upload images, choose quantity, and submit.',
  },
  {
    icon: 'location-on',
    title: 'How to Track Pickup?',
    description: 'Go to your Bookings to see status, track assigned workers, and expected pickup times.',
  },
  {
    icon: 'card-giftcard',
    title: 'How to Donate Scrap?',
    description: 'Select “Donate” while uploading scrap instead of “Sell”. Donations are picked up for free.',
  },
  {
    icon: 'star',
    title: 'Earning Rewards',
    description: 'You earn points for every pickup. Points can be redeemed for discounts or coupons.',
  },
  {
    icon: 'account-circle',
    title: 'Update Profile Info',
    description: 'Go to Profile > Edit. You can change your avatar, username, or contact details.',
  },
  {
    icon: 'lock',
    title: 'Privacy & Security',
    description: 'We use end-to-end encryption for your data. You can manage permissions under Settings.',
  },
];

const HelpSupportScreen = () => {
  const { colors } = useContext(ThemeContext);
  const navigation = useNavigation();
  const [expandedIndex, setExpandedIndex] = useState(null);
  const [searchText, setSearchText] = useState('');
  const themedStyles = styles(colors);

  const toggleExpand = (index) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setExpandedIndex(index === expandedIndex ? null : index);
  };

  const filteredTopics = helpTopics.filter((topic) =>
    topic.title.toLowerCase().includes(searchText.toLowerCase())
  );

  return (
    <ScrollView style={themedStyles.container} keyboardShouldPersistTaps="handled">
      {/* Header with Back Button */}
      <View style={themedStyles.headerRow}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name="arrow-back" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={themedStyles.title}>Help & Support</Text>
      </View>
      <Text style={themedStyles.subtitle}>How can we assist you today?</Text>

      {/* Search Bar */}
      <View style={themedStyles.searchContainer}>
        <Icon name="search" size={20} color={colors.icon} style={{ marginRight: 8 }} />
        <TextInput
          style={themedStyles.searchInput}
          placeholder="Search help topics..."
          placeholderTextColor={colors.text + '88'}
          value={searchText}
          onChangeText={setSearchText}
        />
      </View>

      {/* Help Topics */}
      <View style={themedStyles.section}>
        {filteredTopics.map((item, index) => (
          <Animatable.View
            key={index}
            animation="fadeInUp"
            delay={index * 100}
            style={themedStyles.topicCard}
          >
            <TouchableOpacity
              style={themedStyles.topicRow}
              onPress={() => toggleExpand(index)}
            >
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Icon name={item.icon} size={22} color={colors.icon} style={{ marginRight: 10 }} />
                <Text style={themedStyles.topicText}>{item.title}</Text>
              </View>
              <Icon
                name={expandedIndex === index ? 'expand-less' : 'expand-more'}
                size={22}
                color={colors.icon}
              />
            </TouchableOpacity>

            {expandedIndex === index && (
              <View style={themedStyles.expandedContent}>
                <Text style={{ color: colors.text }}>{item.description}</Text>
              </View>
            )}
          </Animatable.View>
        ))}
        {filteredTopics.length === 0 && (
          <Text style={[themedStyles.subtitle, { marginTop: 20, fontStyle: 'italic' }]}>
            No topics found for "{searchText}"
          </Text>
        )}
      </View>

      {/* Contact Options */}
      <Text style={themedStyles.contactTitle}>Need more help?</Text>
      <View style={themedStyles.contactContainer}>
        <TouchableOpacity style={themedStyles.contactCard}>
          <Icon name="chat" size={24} color="#2E7D32" />
          <Text style={themedStyles.contactText}>Chat with Us</Text>
        </TouchableOpacity>

        <TouchableOpacity style={themedStyles.contactCard}>
          <Icon name="email" size={24} color="#B71C1C" />
          <Text style={themedStyles.contactText}>Email Support</Text>
        </TouchableOpacity>

        <TouchableOpacity style={themedStyles.contactCard}>
          <Icon name="call" size={24} color="#0277BD" />
          <Text style={themedStyles.contactText}>Call Helpline</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = (colors) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
      padding: 15,
    },
    headerRow: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 10,
    },
    title: {
      fontSize: 22,
      fontWeight: 'bold',
      marginLeft: 10,
      color: colors.text,
    },
    subtitle: {
      fontSize: 14,
      color: colors.text,
      marginBottom: 10,
    },
    searchContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.card,
      borderRadius: 10,
      paddingHorizontal: 12,
      paddingVertical: 8,
      marginBottom: 15,
    },
    searchInput: {
      flex: 1,
      color: colors.text,
      fontSize: 14,
    },
    section: {
      marginBottom: 20,
    },
    topicCard: {
      backgroundColor: colors.card,
      padding: 12,
      borderRadius: 10,
      marginVertical: 6,
      elevation: 2,
    },
    topicRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    topicText: {
      fontSize: 14,
      color: colors.text,
    },
    expandedContent: {
      marginTop: 8,
      borderTopWidth: 1,
      borderColor: colors.border,
      paddingTop: 8,
    },
    contactTitle: {
      fontSize: 16,
      fontWeight: 'bold',
      color: colors.text,
      marginBottom: 10,
    },
    contactContainer: {
      marginBottom: 30,
    },
    contactCard: {
      backgroundColor: colors.card,
      flexDirection: 'row',
      alignItems: 'center',
      padding: 12,
      borderRadius: 10,
      marginBottom: 10,
      elevation: 2,
    },
    contactText: {
      marginLeft: 10,
      fontSize: 14,
      color: colors.text,
    },
  });

export default HelpSupportScreen;
