import 'react-native-gesture-handler';
import React, { useEffect } from 'react';
import { Platform, Text } from 'react-native';
import AppContainer from './src/navigations/AppNavigation';
import PushNotificationService from './src/pushNotification/pushNotification';
const noti = new PushNotificationService();
Platform.OS == 'ios' && noti.configure();

import database from '@react-native-firebase/database';

import SpInAppUpdates, {
  NeedsUpdateResponse,
  IAUUpdateKind,
  StartUpdateOptions,
} from 'sp-react-native-in-app-updates';

import AsyncStorage from '@react-native-async-storage/async-storage';
import { initAppsFlyer } from './src/services/AppsFlyerConfig';
import InCallManager from 'react-native-incall-manager';
import messaging from '@react-native-firebase/messaging';
import { displayListenerCall } from './src/newcodebase/Utils/Call';
import AppNavigation from './src/newcodebase/Navigations/AppNavigation';

messaging().setBackgroundMessageHandler(async remoteMessage => {
  console.log('Message handled in the background!!!', remoteMessage);
  if (remoteMessage)
    if (remoteMessage.data && remoteMessage.data.type == 'listenerAcceptedCall')
      displayListenerCall(remoteMessage.data.sessionId);
});

messaging().onMessage(async remoteMessage => {
  console.log('A new FCM message arrived!', remoteMessage);
  if (remoteMessage)
    if (remoteMessage.data && remoteMessage.data.type == 'listenerAcceptedCall')
      displayListenerCall(remoteMessage.data.sessionId);
});

InCallManager.stopProximitySensor();

initAppsFlyer();

const inAppUpdates = new SpInAppUpdates(
  false, // isDebug
);
// curVersion is optional if you don't provide it will automatically take from the app using react-native-device-info
inAppUpdates
  .checkNeedsUpdate({})
  .then(result => {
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
  })
  .catch(error => {
    console.log('inappupdate error ' + error);
  });

const imageRef = database().ref('/remote-config');
imageRef.on('value', snapshot => {
  const data = snapshot.val();
  let config = JSON.stringify(data);
  console.log('INITIALIZED REMOTE CONFIG');
  console.log(config);

  AsyncStorage.setItem('remoteconfig', config);
});

export default function App() {
  // return <AppContainer />;
  return <AppNavigation />;
}
