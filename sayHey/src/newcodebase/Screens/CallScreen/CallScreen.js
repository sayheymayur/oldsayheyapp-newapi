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
  StyleSheet,
  Modal,
  AppState,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import VIForegroundService from '@voximplant/react-native-foreground-service';
import LiveCall from '../../Components/LiveCall/LiveCall';
import { doc, onSnapshot, updateDoc } from 'firebase/firestore';
import { db } from '../../../../firebase';
import CallConnectionLoader from '../../Components/CallConnectionLoader/CallConnectionLoader';
import { useNavigation } from '@react-navigation/native';
import Banner from '../../Components/CallWindow/Banner';
import Toast from 'react-native-toast-message';
const windowHeight = Dimensions.get('window').height;

export default CallScreen = props => {
  const navigation = useNavigation();
  const [_userToken, _setUserToken] = useState('');
  const [_listenerDetails, _setListenerDetails] = useState(null);
  const [_sessionId, _setSessionId] = useState('');
  const [_joinCall, _setJoinCall] = useState('waiting');
  const [displayStatus, setDisplayStatus] = useState('Window');
  const [backgroundMode, setBackgroundMode] = useState(false);

  useEffect(() => {
    console.log('listenerDetails', props);
    _setListenerDetails(props?.listenerDetails);
    _setSessionId(props?.sessionId);

    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      () => true,
    );
    if (Platform.OS === 'android') {
      startForegroundService();
    }

    // updateSessionStatus(props?.sessionId);

    return () => {
      backHandler.remove();
      if (Platform.OS === 'android') {
        stopForegroundService();
      }
    };
  }, []);

  useEffect(() => {
    AppState.addEventListener('change', _handleAppStateChange);
  }, []);

  const _handleAppStateChange = nextAppState => {
    console.log('App state at connection loader:', nextAppState);
    if (nextAppState === 'background') {
      setBackgroundMode(true);
    } else setBackgroundMode(false);
  };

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
          // alert(
          //   `${_listenerDetails?.fullName} is busy with another user. Try booking a session with other listeners`,
          // );

          Toast.show({
            type: 'error',
            text1: `${_listenerDetails?.fullName} is busy with another user.`,
            text2: 'Try booking a session with other listeners',
          });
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
    updateSessionStatus(props?.sessionId);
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

  return (
    <>
      {_joinCall == 'online' && (
        <LiveCall
          backgroundMode={backgroundMode}
          displayStatus={displayStatus}
          updateDisplayStatus={status => setDisplayStatus(status)}
          listenerDetails={_listenerDetails}
          data={{
            profilePhoto: _listenerDetails?.profilePhoto,
            listenerName: _listenerDetails?.fullName,
            topupBalanceAvailable: _listenerDetails?.topupBalanceAvailable,
            sessionId: _sessionId,
          }}
          closeCall={() => _setJoinCall('closed')}
        />
      )}
      {_joinCall == 'waiting' && (
        <CallConnectionLoader
          displayStatus={displayStatus}
          updateDisplayStatus={status => setDisplayStatus(status)}
          cancelSessionRequest={reasonCode =>
            props.cancelSessionRequest(reasonCode)
          }
          data={props?.listenerDetails}
        />
      )}

      {/* {displayStatus == 'Banner' &&
        _joinCall != 'online' &&
        _listenerDetails && (
          <Banner
            listenerDetails={props.listenerDetails}
            backToCall={() => setDisplayStatus('Window')}
          />
        )} */}
    </>
  );
};

const styles = StyleSheet.create({
  popupBackground: {
    height: windowHeight,
    backgroundColor: 'white',
  },
  centeredView: {
    flex: 1,
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
  },
  modalView: {
    width: '100%',
    backgroundColor: 'white',
  },
});
