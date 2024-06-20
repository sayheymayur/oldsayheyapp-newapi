import 'react-native-gesture-handler';
import React from 'react';
import { Platform } from 'react-native';
import AppContainer from './src/navigations/AppNavigation';
import PushNotificationService from './src/pushNotification/pushNotification';
import NotificationIOS from './src/pushNotification/NotificationIOS';
const noti = new PushNotificationService();
Platform.OS == 'ios' && noti.configure();

import SpInAppUpdates, {
  NeedsUpdateResponse,
  IAUUpdateKind,
  StartUpdateOptions,
} from 'sp-react-native-in-app-updates';

const inAppUpdates = new SpInAppUpdates(
  true // isDebug
);
// curVersion is optional if you don't provide it will automatically take from the app using react-native-device-info
inAppUpdates.checkNeedsUpdate({}).then((result) => {
  
  if (result.shouldUpdate) {
   
    let updateOptions= {};
    if (Platform.OS === 'android') {
      // android only, on iOS the user will be promped to go to your app store page
      updateOptions = {
        updateType: IAUUpdateKind.IMMEDIATE,
      };
    }
    inAppUpdates.startUpdate(updateOptions); 
  }
});

export default function App() {
  return <AppContainer />;
}
