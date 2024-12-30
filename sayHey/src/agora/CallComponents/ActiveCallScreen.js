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
import ActiveCallWindow from './ActiveCallWindow';
import VIForegroundService from '@voximplant/react-native-foreground-service';

const ActiveCallScreen = props => {
  const [_userToken, _setUserToken] = useState('');
  const [_listenerDetails, _setListenerDetails] = useState(null);
  const [_sessionId, _setSessionId] = useState('');
  const [_joinCall, _setJoinCall] = useState(false);

  useEffect(() => {
    console.log('listenerDetails', props.route.params);
    _setListenerDetails(JSON.parse(props.route.params?.listenerDetails));
    _setSessionId(props.route.params?.sessionId);

    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      () => true,
    );
    if (Platform.OS === 'android') {
      startForegroundService();
    } else _setJoinCall('online');

    updateSessionStatus(props.route.params?.sessionId);

    return () => {
      backHandler.remove();
      if (Platform.OS === 'android') {
        stopForegroundService();
      }
    };
  }, []);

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
      _setJoinCall('online');
    }
  };

  const stopForegroundService = async () => {
    await VIForegroundService.getInstance().stopService();
  };

  return _joinCall == 'online' && _listenerDetails ? (
    <ActiveCallWindow
      data={{
        profilePhoto: _listenerDetails?.profilePhoto,
        listenerName: _listenerDetails?.fullName,
        topupBalanceAvailable: _listenerDetails?.topupBalanceAvailable,
        sessionId: _sessionId,
      }}
      closeCall={() => _setJoinCall(false)}
    />
  ) : (
    <View
      style={{
        width: '100%',
        backgroundColor: 'white',
        padding: 20,
        borderRadius: 15,
        display: 'flex',
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
      }}>
      <ActivityIndicator size={32} color={'#2E1730'} />
    </View>
  );
};

export default ActiveCallScreen;
