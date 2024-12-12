import React, { useEffect, useRef, useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { Alert, Platform, View } from 'react-native';
import BackgroundTimer from 'react-native-background-timer';
import TopupPopup from './TopupPopup';
import PopupAlert from './PopupAlert';
import { appsFlyerLogEvent } from '../../services/AppsFlyerConfig';
import VIForegroundService from '@voximplant/react-native-foreground-service';
import { doc, onSnapshot, updateDoc } from 'firebase/firestore';
import { db } from '../../../firebase';
import AgoraVoiceCall from '../AgoraVoiceCall/AgoraVoiceCall';

const ActiveCallWindow = props => {
  const navigation = useNavigation();
  const [listenerJoined, setListenerJoined] = useState('no');
  const [timer, setTimer] = useState(600);
  const [showTopup, setShowTopup] = useState(false);
  const [topupBalanceAvailable, setTopupBalanceAvailable] = useState(
    props.data.topupBalanceAvailable,
  );
  const [timerOn, setTimerOn] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(600);
  const [popupAlertMessage, setPopupAlertMessage] = useState(null);

  useEffect(() => {
    console.log('callSessionId', props.data.sessionId);
    let callSessionId = props.data.sessionId;
    if (callSessionId?.length > 0) {
      const unsub = onSnapshot(doc(db, 'calls', callSessionId), doc => {
        console.log('Current data: ', doc.data());

        if (doc.data()?.callEndedByListener == true) {
          endCallByListener();
        }
      });
    }

    return () => {
      BackgroundTimer.stopBackgroundTimer();
      if (Platform.OS === 'android') {
        stopForegroundService();
      }
    };
  }, []);

  useEffect(() => {
    if (timerOn) startTimer();
    else BackgroundTimer.stopBackgroundTimer();
    return () => {
      BackgroundTimer.stopBackgroundTimer();
    };
  }, [timerOn]);

  const differenceInSeconds = start => {
    const end = new Date().getTime();

    const diff = end - start;
    const seconds = Math.floor(diff / 1000);
    console.log('seconds...', seconds);
    return seconds;
  };

  const startTimer = async () => {
    const startTime = new Date().getTime();

    BackgroundTimer.runBackgroundTimer(() => {
      setSecondsLeft(secs => {
        if (secs > 0) return 600 - differenceInSeconds(startTime);
        else return 0;
      });
      console.log('secondsleft', secondsLeft);
    }, 1000);

    // AppsFlyerTracking
    appsFlyerLogEvent({ eventName: 'CallSessionStarted' });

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

  useEffect(() => {
    if (secondsLeft === 0) {
      BackgroundTimer.stopBackgroundTimer();

      endCall();
    }
  }, [secondsLeft]);

  const connectionData = {
    appId: '12d9ef79b2f64664be83b3b86aa884a0',
    channel: props.data.sessionId,
    tokenUrl: 'https://agora-token-service-production-9363b.up.railway.app',
  };

  const stopForegroundService = async () => {
    await VIForegroundService.getInstance().stopService();
  };

  const endCall = () => {
    updateDoc(doc(db, 'calls', props.data.sessionId), {
      callEndedByUser: true,
    });

    if (Platform.OS === 'android') {
      stopForegroundService();
    }

    // AppsFlyerTracking
    appsFlyerLogEvent({ eventName: 'CallSessionEnded' });

    props.closeCall();
    setTimerOn(false);
    navigation.navigate('CallRatingReviewScreen');
  };

  const endCallByListener = () => {
    if (Platform.OS === 'android') {
      stopForegroundService();
    }

    // AppsFlyerTracking
    appsFlyerLogEvent({ eventName: 'CallSessionEnded' });

    setPopupAlertMessage(
      'The Listener has ended the call. Thank You for sharing with us.',
    );
    setTimerOn(false);
    navigation.navigate('CallRatingReviewScreen');
  };

  const rtcCallbacks = {
    EndCall: () => endCall(),
    UserJoined: () => {
      setListenerJoined('yes');
      setTimerOn(true);
    },
  };
  const topupTimer = () => {
    setSecondsLeft(prev => prev + 600);
    setShowTopup(false);
  };
  return (
    <>
      {/* {showTopup&&<TopupPopup topupDuration={()=>topupTimer()} closeTopupPopup={()=>setShowTopup(false)} />} */}
      {popupAlertMessage && (
        <PopupAlert
          message={popupAlertMessage}
          closePopup={() => setPopupAlertMessage(null)}
        />
      )}
      {/* <AgoraUIKit
  timer={secondsLeft}
  data={props.data}
  anotherUserJoined={listenerJoined}
  connectionData={connectionData}
rtcCallbacks={rtcCallbacks} /> */}
      <AgoraVoiceCall
        timerOn={timerOn}
        timer={secondsLeft}
        data={props.data}
        onEndCall={() => endCall()}
        onUserJoined={() => setTimerOn(true)}
      />
    </>
  );
};

export default ActiveCallWindow;
