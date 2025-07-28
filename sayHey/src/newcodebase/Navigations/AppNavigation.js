import React from 'react';
import { createStackNavigator, TransitionSpecs } from '@react-navigation/stack';
import { NavigationContainer } from '@react-navigation/native';
import MainSplashScreen from '../../Screen/SplashScreen/main_splash_screen';
import LoginScreen from '../Screens/LoginScreen/LoginScreen';
import VerifyUserScreen from '../Screens/VerifyUserScreen/VerifyUserScreen';
import UserRegistrationScreen from '../Screens/UserRegistrationScreen/UserRegistrationScreen';
import BottomNavigationTabs from '../Navigations/BottomNavigationTabs';
import MatchListenerScreen from '../Screens/MatchListenerScreen/MatchListenerScreen';
import CallScreen from '../Screens/CallScreen/CallScreen';
import CallFeedbackScreen from '../Screens/CallFeedbackScreen/CallFeedbackScreen';
import PaymentScreen from '../../Screen/PaymentScreen';
import Toast from 'react-native-toast-message';
import AppSplashScreen from '../Screens/AppSplashScreen/AppSplashScreen';
import ViewPostScreen from '../Screens/ViewPostScreen/ViewPostScreen';
import CreatePostScreen from '../Screens/CreatePostScreen/CreatePostScreen';
import WalletScreen from '../Screens/WalletScreen/WalletScreen';
import ProfileScreen from '../Screens/ProfileScreen/ProfileScreen';
import ChatScreen from '../Screens/ChatScreen/ChatScreen';

const Stack = createStackNavigator();

const MainNavigator = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="MainSplashScreen"
        component={AppSplashScreen}
        options={{ headerShown: false }}
      />

      <Stack.Screen
        name="UserMobileRegister"
        component={LoginScreen}
        options={{
          orientation: 'portrait',
          headerShown: false,
          transitionSpec: {
            open: TransitionSpecs.TransitionIOSSpec,
            close: TransitionSpecs.TransitionIOSSpec,
          },
        }}
      />

      <Stack.Screen
        name="VerifyUser"
        component={VerifyUserScreen}
        options={{
          orientation: 'portrait',
          headerShown: false,
          transitionSpec: {
            open: TransitionSpecs.TransitionIOSSpec,
            close: TransitionSpecs.TransitionIOSSpec,
          },
        }}
      />

      <Stack.Screen
        name="UserRegistration"
        component={UserRegistrationScreen}
        options={{
          orientation: 'portrait',
          headerShown: false,
          transitionSpec: {
            open: TransitionSpecs.TransitionIOSSpec,
            close: TransitionSpecs.TransitionIOSSpec,
          },
        }}
      />

      <Stack.Screen
        name={'BottomNavigation'}
        component={BottomNavigationTabs}
        options={{ headerShown: false }}
      />

      <Stack.Screen
        name={'MatchListenerScreen'}
        component={MatchListenerScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={'CallScreen'}
        component={CallScreen}
        options={{ headerShown: false }}
      />
        <Stack.Screen
    name="ChatScreen"
    component={ChatScreen}
    options={{ headerShown: false, tabBarStyle: { display: 'none' } }}
  />

      <Stack.Screen
        name={'CallFeedbackScreen'}
        component={CallFeedbackScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={'PaymentScreen'}
        component={PaymentScreen}
        options={{ headerShown: false }}
      />

      <Stack.Screen
        name={'ViewPostScreen'}
        component={ViewPostScreen}
        options={{ headerShown: false }}
      />

      <Stack.Screen
        name={'CreatePostScreen'}
        component={CreatePostScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={'WalletScreen'}
        component={WalletScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={'ProfileScreen'}
        component={ProfileScreen}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
};

export default AppNavigation = () => {
  return (
    <NavigationContainer>
      <MainNavigator />
      <Toast />
    </NavigationContainer>
  );
};
