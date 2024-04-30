import 'react-native-gesture-handler';
import React from 'react';
import { Platform } from 'react-native';
import AppContainer from './src/navigations/AppNavigation';
import PushNotificationService from './src/pushNotification/pushNotification';
import NotificationIOS from './src/pushNotification/NotificationIOS';
const noti = new PushNotificationService();
Platform.OS == 'ios' && noti.configure();

export default function App() {
  return <AppContainer />;
}
