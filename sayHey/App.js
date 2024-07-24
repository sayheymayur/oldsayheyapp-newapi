import 'react-native-gesture-handler';
import React, { useEffect } from 'react';
import { Platform } from 'react-native';
import AppContainer from './src/navigations/AppNavigation';
import PushNotificationService from './src/pushNotification/pushNotification';
const noti = new PushNotificationService();
Platform.OS == 'ios' && noti.configure();

import SpInAppUpdates, {
  NeedsUpdateResponse,
  IAUUpdateKind,
  StartUpdateOptions,
} from 'sp-react-native-in-app-updates';
import { AFLogEvent, appsFlyerConfig } from './src/services/AppsFlyerConfig';

const inAppUpdates = new SpInAppUpdates(
  true // isDebug
);
// curVersion is optional if you don't provide it will automatically take from the app using react-native-device-info
inAppUpdates.checkNeedsUpdate({}).then((result) => {

  if (result.shouldUpdate) {

    let updateOptions = {};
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
  useEffect(() => {
    appsFlyerConfig()
    AFLogEvent()
  }, [])
  return <AppContainer />;
}
