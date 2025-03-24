/**
 * @format
 */

import { AppRegistry, Text, TextInput } from 'react-native';
import App from './App';
import { name as appName } from './app.json';
import PushNotificationIOS from '@react-native-community/push-notification-ios';
import PushNotification from 'react-native-push-notification';
import { Settings } from 'react-native-fbsdk-next';
// import { setupCallNotification } from './utils/call';
import { setupCallNotification } from './src/newcodebase/Utils/Call';

setupCallNotification();
Settings.initializeSDK();
Settings.setAdvertiserTrackingEnabled(true);

// Must be outside of any component LifeCycle (such as `componentDidMount`).
PushNotification.configure({
  // Called when a remote or local notification is opened or received
  onNotification: function (notification) {
    // console.log('Notification android:', notification);
    // You can handle the notification data here
  },
  // ... other configuration options
});

// Required for iOS
PushNotificationIOS.addEventListener('notification', notification => {
  // console.log('Notification (iOS):', notification);
  // You can handle the iOS notification data here
});

Text.defaultProps = {
  ...(Text.defaultProps || {}),
  allowFontScaling: false,
};
TextInput.defaultProps = {
  ...(TextInput.defaultProps || {}),
  allowFontScaling: false,
};

AppRegistry.registerComponent(appName, () => App);
