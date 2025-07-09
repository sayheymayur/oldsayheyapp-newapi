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
import { subscribeWs } from '../../Utils/ws';
const windowHeight = Dimensions.get('window').height;

export default CallScreen = props => {
  const navigation = useNavigation();
  const [_userToken, _setUserToken] = useState('');
  const [_listenerDetails, _setListenerDetails] = useState(null);
  const [_sessionId, _setSessionId] = useState('');
  const [_joinCall, _setJoinCall] = useState('waiting');
  const [displayStatus, setDisplayStatus] = useState('Window');
  const [backgroundMode, setBackgroundMode] = useState(false);
  const [agoraTokenObj, setAgoraTokenObj] = useState(null);

  useEffect(() => {
    console.log('listenerDetails', props);
    _setListenerDetails(props?.listenerDetails);
    _setSessionId(props?.sessionId);

            subscribeWs('callsession', (message) => {
          console.log("CALLSCREEN")
             Toast.show({
          type: 'info',
          text1: 'Callscreen',
          text2: message,
        });
        const protocol = message.split('|')[2];
        const args = message.replace(`|callsession|${protocol}|`,'').split('|')
        switch (protocol) {
          case 'error': {
            console.log(`[WS CALLSESSION ERROR]: ${args[0]}`)
          }
          break;
          case 'requestcancel': {
            const data = JSON.parse(args.join('|'));
            console.log('Session request cancelled by user');
            handleRequestCancel(data);
          }
          break;
          case 'sessionstart': {
            const data = JSON.parse(args.join('|'));
            console.log('Session started');
            console.log(args.join('|'));
            console.log('\n\n SESSION STARTED RECEIVED CALLSCREEN \n')

          }
          break;
          case 'agoratoken': {
            const data = JSON.parse(args.join('|'));
            console.log('My agora token details');
            console.log(args.join('|'));
            setAgoraTokenObj(data);
              console.log('\n\n AGORA TOKEN OBJJJ RECEIVED CALLSCREEN \n')
            console.log(agoraTokenObj);
          }
          break;
          default: {
            console.log(`[WS CALLSCREEN] Invalid protocol received: ${protocol}`)
          }
        }
        })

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

  const handleRequestCancel = (data) => {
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

  useEffect(() => {
    if (_sessionId?.length > 0) {
      const unsub = onSnapshot(doc(db, 'calls', _sessionId), doc => {
          updateUserStatus();
        if (
        props.agoraTokenObj
        ) {
          updateListenerStatus();
        }

      });
    }
  }, [_sessionId]);

  const updateUserStatus = () => {
     /*
     updateDoc(doc(db, 'calls', _sessionId), {
      userJoinStatus: 'online',
    });
    */
    updateSessionStatus(props?.sessionId);
  };
  const updateListenerStatus = () => {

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
  console.log('AGORA TOKEN OBJJJ 23 \n')
  console.log(agoraTokenObj);

  return (
    <>
      {props.sessionId && (
        <LiveCall
          backgroundMode={backgroundMode}
          displayStatus={displayStatus}
          updateDisplayStatus={status => setDisplayStatus(status)}
          listenerDetails={props.listenerDetails}
          agoraTokenObj={agoraTokenObj}
          data={{
            profilePhoto: props.listenerDetails?.profilePhoto,
            listenerName: props.listenerDetails?.fullName,
            topupBalanceAvailable: 123,
            sessionId: props.sessionId,
          }}
          closeCall={() => _setJoinCall('closed')}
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
