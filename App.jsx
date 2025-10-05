// /* eslint-disable react-native/no-inline-styles */
// import {SafeAreaView} from 'react-native';
import React, { useEffect } from 'react';
// import Loginn from './src/components/Loginn';
// import Forgetpassword from './src/components/Forgetpassword';
 import Register from './src/components/Register';
// import Animatedcard from './src/components/Animatedcard';
// import One from './src/components/One';
// import MyLogin from './src/components/MyLogin';
// import {Provider } from 'react-redux';
// import { store } from './src/redux/store/store';
// import Counterr from './src/Navigation-screens/Counterr';
// import Post_Api from './src/components/Post_Api';
// import PUTApi from './src/components/PUTApi';
// import GetApiList from './src/components/GetApiList';
// import PlatformExample from './src/components/PlatformExample';
// import Search from './src/components/Search';
 import { NavigationContainer } from '@react-navigation/native';
 import { createNativeStackNavigator } from '@react-navigation/native-stack';
// import UserCRUD from './src/components/UserCRUD';
// import { Screen } from 'react-native-screens';
// import Home from './src/Navigation-screens/Home';
// import About from './src/Navigation-screens/About';
// import Login from './src/Navigation-screens/Login';
// import { Alert, Button, StyleSheet } from 'react-native';
// import MyHeader from './src/Navigation-screens/Settings';
// import { createDrawerNavigator } from '@react-navigation/drawer';
// import Get_Api from './src/components/Get_Api';
// import AlertExample from './src/components/AlertExample';
// import UseRefHook from './src/components/UseRefHook';
// import ModalDialogueBox from './src/components/ModalDialogueBox';
// import PressableComponent from './src/components/PressableComponent';
// import StatusBarExample from './src/components/StatusBarExample';
// import Loader from './src/components/Loader';
// import UnmountingHook from './src/components/UnmountingHook';
// import Grid from './src/components/Grid';
// import UseEffectHook from './src/components/UseEffectHook';
// import ContactListScreen from './src/screens/contacts/ContactListScreen';
// import LoginForm from './src/components/LoginForm';
// import SectionListItem from './SectionListItem';
// import FirstListItem from './src/components/FirstListItem';
// import InputText from './src/components/InputText';
// import UseStateHook from './src/components/UseStateHook';
/// import First from './src/components/First';
// import OnPress from './src/components/OnPress';
// import Icon from 'react-native-vector-icons/Ionicons';
// import Profile from './src/Navigation-screens/Profile';
// import Settings  from './src/Navigation-screens/Settings';
// import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
// import AsyncSorage from './src/Navigation-screens/AsyncSorage';
// import ImageComponent from './src/Navigation-screens/ImageComponent';
// import Parent from './src/Navigation-screens/Parent';
import SplashScreen from 'react-native-splash-screen';
import LoginScreen from './src/components/LoginScreen';
import Forgetpassword from './src/components/Forgetpassword';
// import UserHomeScreen from './src/components/UserHomeScreen';
import MainTabs from './src/components/MainTabs';
import { ThemeProvider } from './src/components/theme/ThemeContext';
import HelpSupportScreen from './src/components/HelpSupportScreen';
import AboutUsScreen from './src/components/AboutUsScreen';
import AdminHomeScreen from './src/components/AdminHomeScreen';
import AdminTabs from './src/components/AdminTab';


// import SwitchUI from './src/components/SwitchUI';
// const Drawer = createDrawerNavigator();
// const Tab =  createMaterialTopTabNavigator();
 const Stack = createNativeStackNavigator();

const App = () => {
  useEffect(()=>{
    SplashScreen.hide();
  },[]);
  return (
    // <Forgetpassword/>
    //  <Loginn/>
    // <Register/>
    // <Animatedcard/>
    // <View style={{flex:1}}>
    //   <One/>
    // </View>
    // <SafeAreaView className="flex-1">
    //   <MyLogin />
    // </SafeAreaView>
    // <Provider store={store}>
    //   <Counterr />
    // </Provider>
    // <NavigationContainer>
    //   <Tab.Navigator
    //   screenOptions={{
    //     tabBarActiveTintColor : 'red',
    //     tabBarInactiveTintColor : 'gray',
    //     tabBarStyle : {backgroundColor : 'lighgreen'},
    //     tabBarIndicatorStyle : {backgroundColor : 'red', height : 3},
    //     tabBarLabelStyle : {fontSize : 16},
    //   }}
    //   >
    //     <Tab.Screen name="Home" component={Home}/>
    //     <Tab.Screen name="Profile" component={Profile}/>
    //     <Tab.Screen name="Settings" component={Settings}/>
    //   </Tab.Navigator>
    // </NavigationContainer>
    // <AsyncSorage/>
    // <ImageComponent/>
    // <Parent/>
    <ThemeProvider>
      <NavigationContainer>
      <Stack.Navigator initialRouteName="Login" screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Register" component={Register} />
        <Stack.Screen name="ForgotPassword" component={Forgetpassword} />
        <Stack.Screen name="Main" component={MainTabs} />
        <Stack.Screen name="Help" component={HelpSupportScreen} />
        <Stack.Screen name="About" component={AboutUsScreen} />
        <Stack.Screen name="Admin" component={AdminHomeScreen} />
        <Stack.Screen name="AdminTab" component={AdminTabs} />
      </Stack.Navigator>
    </NavigationContainer>
    </ThemeProvider>
    // <UserCRUD/>
    // <View className="flex-1">
    //   <SwitchUI/>
    // </View>
  );
};

export default App;
// const styles = StyleSheet.create({
//   header : {
//     backgroundColor : 'pink',
//   },
//   heaadertitle : {
//     fontSize : 26,
//     fontWeight : 'bold',
//     color : 'purple',
//   },
//   screen : {
//     backgroundColor : 'lightblue',
//   },
// });
