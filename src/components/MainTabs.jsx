import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/Ionicons';

// ✅ These should be imported from separate files
import UploadScrapScreen from './UploadScrapScreen';
import ReviewScreen from './ReviewScreen';
import ProfileScreen from './ProfileScreen';
import UserHomeScreen from './UserHomeScreen';
import UserTrackingScreen from './UserTrackingScreen';

const Tab = createBottomTabNavigator();
const getTabBaricon = (routeName , focused,color,size)=>{
           let iconName;
            if(routeName === 'Home'){
                iconName = focused ? 'home' : 'home-outline';
            }
            else if(routeName === 'Profile'){
                iconName = focused ? 'person' : 'person-outline';
                }
            else if(routeName === 'Upload'){
                iconName = focused ? 'camera' : 'camera-outline';
                }
                else if(routeName === 'Reviews'){
                iconName = focused ? 'sparkles' : 'sparkles-outline';
                }
                 else if(routeName === 'Tracking'){
                iconName = focused ? 'reader' : 'reader-outline';
                }
            return <Icon name={iconName} size={size}color={color}/>;
        };
const MainTabs = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => getTabBaricon(route.name, focused, color, size),
        tabBarActiveTintColor: '#2E7D32',
        tabBarInactiveTintColor: 'gray',
        headerShown: false,
        tabBarStyle:{
            height:60,
            padding:4,
            backgroundColor : 'white',
        },
      })}
    >
      {/* ✅ Use already-defined components */}
      <Tab.Screen name="Home" component={UserHomeScreen} />
      <Tab.Screen name="Upload" component={UploadScrapScreen} />
      <Tab.Screen name="Reviews" component={ReviewScreen} />
      <Tab.Screen name="Tracking" component={UserTrackingScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
};
export default MainTabs;
