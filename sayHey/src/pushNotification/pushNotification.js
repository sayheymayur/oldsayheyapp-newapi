import PushNotificationIOS from '@react-native-community/push-notification-ios';
import { Platform } from 'react-native';
import firebase from '@react-native-firebase/app';
import PushNotification, { Importance } from 'react-native-push-notification';
import { getFirestore } from '@react-native-firebase/firestore';
import { getAuth } from '@react-native-firebase/auth';

class PushNotificationService {
  constructor(props) {
    this.state = {
      id: 0,
    };
  }
  configure = navigateToFromAndroid => {
    try {
      const firebaseConfig = {
        apiKey: 'AIzaSyDew8V8HS1YJZzV9t5GsgBzGMAT29nOTow',
        authDomain: 'kmr-and-friends.firebaseapp.com',
        projectId: 'kmr-and-friends',
        storageBucket: 'kmr-and-friends.appspot.com',
        messagingSenderId: '581410365650',
        appId: '1:581410365650:ios:6f4308738e413d537dcd0b',
      };

      if (!firebase.apps.length) {
        firebase.initializeApp(firebaseConfig);
      }

      const firestore = getFirestore(firebase.app());
      const auth = getAuth(firebase.app());
      PushNotification.configure({
        // (optional) Called when Token is generated (iOS and Android)
        onRegister: function (token) {},

        // (required) Called when a remote is received or opened, or local notification is opened
        onNotification: async function (notification) {
          console.log('NEW NOTIFICATION YES');
          // process the notification
          // Handle notification click
          // (required) Called when a remote is received or opened, or local notification is opened
          notification.finish(PushNotificationIOS.FetchResult.NoData);
        },

        // (optional) Called when Registered Action is pressed and invokeApp is false, if true onNotification will be called (Android)
        onAction: function (notification) {
          // process the action
        },

        // (optional) Called when the user fails to register for remote notifications. Typically occurs when APNS is having issues, or the device is a simulator. (iOS)
        onRegistrationError: function (err) {
          console.error(err.message, err);
        },

        // IOS ONLY (optional): default: all - Permissions to register.
        permissions: {
          alert: true,
          badge: true,
          sound: true,
        },

        // Should the initial notification be popped automatically
        // default: true
        popInitialNotification: true,

        /**
         * (optional) default: true
         * - Specified if permissions (ios) and token (android and ios) will requested or not,
         * - if not, you must call PushNotificationsHandler.requestPermissions() later
         * - if you are not using remote notification or do not have Firebase installed, use this:
         *     requestPermissions: Platform.OS === 'ios'
         */
        requestPermissions: true,
      });
    } catch (error) {}
  };

  createChannel = () => {
    PushNotification.createChannel({
      channelId: 'kmr-and-friends-id', // (required)
      channelName: 'KMR and Friends', // (required)
      channelDescription: 'A channel to categorise your notifications', // (optional) default: undefined.
      playSound: true, // (optional) default: true
      soundName: 'default', // (optional) See `soundName` parameter of `localNotification` function
      importance: Importance.HIGH, // (optional) default: Importance.HIGH. Int value of the Android notification importance
      vibrate: true, // (optional) default: true. Creates the default vibration pattern if true.
    });
  };

  getChannels = () => {
    PushNotification.getChannels(channel_ids => {});
  };
}

export default PushNotificationService;
