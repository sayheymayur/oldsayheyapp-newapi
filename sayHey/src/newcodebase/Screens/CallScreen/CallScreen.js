import React, { useState, useEffect } from 'react';
import {
  View,
  Image,
  TouchableOpacity,
  Text,
  SafeAreaView,
  Dimensions,
  BackHandler,
  Alert,
  ActivityIndicator,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import VIForegroundService from '@voximplant/react-native-foreground-service';
import LiveCall from '../../Components/LiveCall/LiveCall';
import { doc, onSnapshot, updateDoc } from 'firebase/firestore';
import { db } from '../../../../firebase';
import CallConnectionLoader from '../../Components/CallConnectionLoader/CallConnectionLoader';
import { useNavigation } from '@react-navigation/native';

export default CallScreen = props => {
  const navigation = useNavigation();
  const [_userToken, _setUserToken] = useState('');
  const [_listenerDetails, _setListenerDetails] = useState(null);
  const [_sessionId, _setSessionId] = useState('');
  const [_joinCall, _setJoinCall] = useState(false);

  useEffect(() => {
    console.log('listenerDetails', props.route.params);
    _setListenerDetails(props.route.params?.listenerDetails);
    _setSessionId(props.route.params?.sessionId);

    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      () => true,
    );
    if (Platform.OS === 'android') {
      startForegroundService();
    }

    updateSessionStatus(props.route.params?.sessionId);

    return () => {
      backHandler.remove();
      if (Platform.OS === 'android') {
        stopForegroundService();
      }
    };
  }, []);

  useEffect(() => {
    if (_sessionId?.length > 0) {
      const unsub = onSnapshot(doc(db, 'calls', _sessionId), doc => {
        if (
          doc.data()?.listenerJoinStatus == 'waiting' &&
          doc.data()?.userJoinStatus != 'declined' &&
          doc.data()?.userJoinStatus != 'NoResponseFromUser' &&
          doc.data()?.userJoinStatus != 'online' &&
          doc.data()?.callCancelledBySystem != true
        )
          updateUserStatus();

        if (
          doc.data()?.listenerJoinStatus == 'online' &&
          doc.data()?.callStatus != 'started' &&
          doc.data()?.callEndedByListener != true &&
          doc.data()?.callEndedByUser != true
        ) {
          updateListenerStatus();
        }

        if (doc.data()?.listenerJoinStatus == 'declined') {
          alert(
            `${_listenerDetails?.fullName} is busy with another user. Try booking a session with other listeners`,
          );
          navigation.reset({
            index: 0,
            routes: [{ name: 'BottomNavigation' }],
          });
        }
      });
    }
  }, [_sessionId]);

  const updateUserStatus = () => {
    updateDoc(doc(db, 'calls', _sessionId), {
      userJoinStatus: 'online',
    });
  };
  const updateListenerStatus = () => {
    updateDoc(doc(db, 'calls', _sessionId), {
      callStatus: 'started',
    });
    _setJoinCall('online');
  };

  const updateSessionStatus = async sessionId => {
    let listenerData = JSON.parse(await AsyncStorage.getItem(sessionId));
    listenerData.callLocalStatus = 'initiated';
    await AsyncStorage.setItem(sessionId, JSON.stringify(listenerData));
    console.log(
      'listenerDataAtConnectingScreen',
      JSON.parse(await AsyncStorage.getItem(sessionId)),
    );
  };

  const startForegroundService = async () => {
    if (Platform.OS === 'android') {
      const channelConfig = {
        id: 'channelId',
        name: 'Channel name',
        description: 'Channel description',
        enableVibration: false,
      };
      await VIForegroundService.getInstance().createNotificationChannel(
        channelConfig,
      );

      const notificationConfig = {
        channelId: 'channelId',
        id: 3456,
        title: 'Sayhey call is going on',
        text: 'Microphone actively used by sayhey!',
        icon: 'ic_launcher',
      };

      await VIForegroundService.getInstance().startService(notificationConfig);
    }
  };

  const stopForegroundService = async () => {
    await VIForegroundService.getInstance().stopService();
  };

  return _joinCall == 'online' && _listenerDetails ? (
    <LiveCall
      listenerDetails={_listenerDetails}
      data={{
        profilePhoto: _listenerDetails?.profilePhoto,
        listenerName: _listenerDetails?.fullName,
        topupBalanceAvailable: _listenerDetails?.topupBalanceAvailable,
        sessionId: _sessionId,
      }}
      closeCall={() => _setJoinCall(false)}
    />
  ) : (
    <CallConnectionLoader data={props.route.params?.listenerDetails} />
  );
};
