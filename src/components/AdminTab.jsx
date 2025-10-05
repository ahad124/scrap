// AdminTabs.jsx
import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/Ionicons';
import AdminHomeScreen from './AdminHomeScreen';
import ManageOrders from './ManageOrders';
import ManageReviews from './ManageReviews';
import AdminProfile from './AdminProfile';



const Tab = createBottomTabNavigator();

const getTabBarIcon = (routeName, focused, color, size) => {
  let iconName;
  if (routeName === 'Home') {
    iconName = focused ? 'home' : 'home-outline';
  } else if (routeName === 'Bookings') {
    iconName = focused ? 'clipboard' : 'clipboard-outline';
  } else if (routeName === 'Scrap Types') {
    iconName = focused ? 'list' : 'list-outline';
  } else if (routeName === 'Reviews') {
    iconName = focused ? 'star' : 'star-outline';
  } else if (routeName === 'Profile') {
    iconName = focused ? 'person' : 'person-outline';
  }
  return <Icon name={iconName} size={size} color={color} />;
};

const AdminTabs = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) =>
          getTabBarIcon(route.name, focused, color, size),
        tabBarActiveTintColor: '#2E7D32',
        tabBarInactiveTintColor: 'gray',
        headerShown: false,
        tabBarStyle: {
          height: 60,
          padding: 4,
          backgroundColor: 'white',
        },
      })}
    >
      <Tab.Screen name="Home" component={AdminHomeScreen} />
      <Tab.Screen name="Bookings" component={ManageOrders} />
      <Tab.Screen name="Reviews" component={ManageReviews} />
      <Tab.Screen name="Profile" component={AdminProfile} />
    </Tab.Navigator>
  );
};

export default AdminTabs;
