import React, { useContext } from 'react';
import { Text, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useNavigation } from '@react-navigation/native';
import { ThemeContext } from './theme/ThemeContext';
import * as Animatable from 'react-native-animatable';

const AboutUsScreen = () => {
  const { colors } = useContext(ThemeContext);
  const navigation = useNavigation();
  const themedStyles = styles(colors);

  return (
    <ScrollView style={themedStyles.container}>
      {/* Header */}
      <Animatable.View animation="fadeInDown" duration={800} style={themedStyles.headerRow}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name="arrow-back" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={themedStyles.title}>About Us</Text>
      </Animatable.View>

      {/* App Logo */}
      <Animatable.View animation="zoomIn" delay={200} style={themedStyles.logoContainer}>
        <Image
          source={{ uri: 'https://i.pravatar.cc/150?img=3' }}
          style={themedStyles.logo}
          resizeMode="contain"
        />
        <Text style={themedStyles.appName}>Smart Scrap Management</Text>
      </Animatable.View>

      {/* Mission */}
      <Animatable.Text animation="fadeInUp" delay={400} style={themedStyles.heading}>
        Our Mission
      </Animatable.Text>
      <Animatable.Text animation="fadeInUp" delay={500} style={themedStyles.bodyText}>
        We aim to revolutionize waste management by connecting scrap contributors with responsible collectors.
        Our mission is to promote sustainability, reduce landfill waste, and reward environmentally-conscious behavior.
      </Animatable.Text>

      {/* Features */}
      <Animatable.Text animation="fadeInUp" delay={600} style={themedStyles.heading}>
        What We Offer
      </Animatable.Text>

      <Animatable.View animation="fadeInUp" delay={700} style={themedStyles.featureItem}>
        <Icon name="upload-file" size={22} color={colors.icon} />
        <Text style={themedStyles.featureText}>Easy scrap upload and booking</Text>
      </Animatable.View>

      <Animatable.View animation="fadeInUp" delay={800} style={themedStyles.featureItem}>
        <Icon name="location-on" size={22} color={colors.icon} />
        <Text style={themedStyles.featureText}>Real-time pickup tracking</Text>
      </Animatable.View>

      <Animatable.View animation="fadeInUp" delay={900} style={themedStyles.featureItem}>
        <Icon name="card-giftcard" size={22} color={colors.icon} />
        <Text style={themedStyles.featureText}>Sell or donate scrap with rewards</Text>
      </Animatable.View>

      <Animatable.View animation="fadeInUp" delay={1000} style={themedStyles.featureItem}>
        <Icon name="support-agent" size={22} color={colors.icon} />
        <Text style={themedStyles.featureText}>Quick support & help center</Text>
      </Animatable.View>

      {/* Team */}
      <Animatable.Text animation="fadeInUp" delay={1100} style={themedStyles.heading}>
        Created By
      </Animatable.Text>
      <Animatable.Text animation="fadeInUp" delay={1200} style={themedStyles.bodyText}>
        Smart Scrap Management was developed by a passionate team of developers, designers, and environmental advocates. We're committed to building digital tools that drive positive change.
      </Animatable.Text>

      {/* Version */}
      <Animatable.View animation="fadeInUp" delay={1300} style={themedStyles.versionContainer}>
        <Text style={themedStyles.versionText}>App Version 1.0.0</Text>
      </Animatable.View>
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
      marginBottom: 15,
    },
    title: {
      fontSize: 22,
      fontWeight: 'bold',
      marginLeft: 10,
      color: colors.text,
    },
    logoContainer: {
      alignItems: 'center',
      marginBottom: 20,
    },
    logo: {
      width: 100,
      height: 100,
      borderRadius: 20,
      marginBottom: 10,
    },
    appName: {
      fontSize: 18,
      fontWeight: '600',
      color: colors.text,
    },
    heading: {
      fontSize: 16,
      fontWeight: 'bold',
      color: colors.text,
      marginTop: 20,
      marginBottom: 8,
    },
    bodyText: {
      fontSize: 14,
      color: colors.text,
      marginBottom: 10,
    },
    featureItem: {
      flexDirection: 'row',
      alignItems: 'center',
      marginVertical: 6,
    },
    featureText: {
      marginLeft: 10,
      fontSize: 14,
      color: colors.text,
    },
    versionContainer: {
      marginTop: 30,
      alignItems: 'center',
      padding: 10,
    },
    versionText: {
      fontSize: 13,
      color: colors.text + '88',
    },
  });

export default AboutUsScreen;
