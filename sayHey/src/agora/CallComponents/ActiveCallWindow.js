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
import { ApiUrl } from '../../services';
import axios from 'axios';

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
  const [userNetworkQualityGood, setUserNetworkQualityGood] = useState(false);
  const [listenerNetworkQualityGood, setListenerNetworkQualityGood] =
    useState(false);
  const [connectingPageTimer, setConnectingPageTimer] = useState(0);
  const [callCancelledByNetworkIssue, setCallCancelledByNetworkIssue] =
    useState(false);
  const [callEndedByListenerManually, setCallEndedByListenerManually] =
    useState(false);

  useEffect(() => {
    let unsub;
    startConnectingPageTimer();
    console.log('callSessionId', props.data.sessionId);
    let callSessionId = props.data.sessionId;
    if (callSessionId?.length > 0) {
      unsub = onSnapshot(doc(db, 'calls', callSessionId), doc => {
        console.log('Current data: ', doc.data());

        if (doc.data()?.callEndedByListener == true) {
          endCallByListener();
        }

        if (doc.data()?.callCancelledByNetworkIssue == true) {
          if (!callCancelledByNetworkIssue) endCallByNetworkIssue();
        }
      });
    }

    return () => {
      BackgroundTimer.stopBackgroundTimer();
      unsub();
      // if (Platform.OS === 'android') {
      //   stopForegroundService();
      // }
    };
  }, []);

  const startConnectingPageTimer = async () => {
    const startTime = new Date().getTime();
    await BackgroundTimer.stopBackgroundTimer();
    BackgroundTimer.runBackgroundTimer(() => {
      console.log('connectingPageTimer Started');
      const endTime = new Date().getTime();
      const diffTime = endTime - startTime;
      const counter = Math.floor(diffTime / 1000);
      setConnectingPageTimer(counter);
    }, 1000);
  };

  useEffect(() => {
    console.log(
      'connectingPageTimer',
      connectingPageTimer,
      userNetworkQualityGood,
      listenerNetworkQualityGood,
    );
    if (connectingPageTimer >= 60)
      if (!userNetworkQualityGood || !listenerNetworkQualityGood) {
        console.log('CallClosedDueToNetworkQuality');
        OnClickCancelSessionRequestApiCall(7);
        endCallByNetworkIssue();
      }
  }, [connectingPageTimer]);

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

    // if (Platform.OS === 'android') {
    //   const channelConfig = {
    //     id: 'channelId',
    //     name: 'Channel name',
    //     description: 'Channel description',
    //     enableVibration: false,
    //   };
    //   await VIForegroundService.getInstance().createNotificationChannel(
    //     channelConfig,
    //   );

    //   const notificationConfig = {
    //     channelId: 'channelId',
    //     id: 3456,
    //     title: 'Sayhey call is going on',
    //     text: 'Microphone actively used by sayhey!',
    //     icon: 'ic_launcher',
    //   };

    //   await VIForegroundService.getInstance().startService(notificationConfig);
    // }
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

  // const stopForegroundService = async () => {
  //   await VIForegroundService.getInstance().stopService();
  // };

  const endCall = () => {
    if (!callEndedByListenerManually) {
      updateDoc(doc(db, 'calls', props.data.sessionId), {
        callEndedByUser: true,
      });

      // if (Platform.OS === 'android') {
      //   stopForegroundService();
      // }

      // AppsFlyerTracking
      appsFlyerLogEvent({ eventName: 'CallSessionEnded' });

      props.closeCall();
      setTimerOn(false);
      navigation.navigate('CallRatingReviewScreen');
    }
  };

  const endCallByListener = () => {
    // if (Platform.OS === 'android') {
    //   stopForegroundService();
    // }
    setCallEndedByListenerManually(true);

    // AppsFlyerTracking
    appsFlyerLogEvent({ eventName: 'CallSessionEnded' });

    alert('The Listener has ended the call. Thank You for sharing with us.');
    setTimerOn(false);
    console.log('redirect due to listener ends call');
    navigation.navigate('CallRatingReviewScreen');
  };

  const endCallByNetworkIssue = async () => {
    setCallCancelledByNetworkIssue(true);
    // setPopupAlertMessage('Call session cancelled due to network issue');
    setTimerOn(false);
    await BackgroundTimer.stopBackgroundTimer();
    // if (Platform.OS === 'android') {
    //   stopForegroundService();
    // }

    alert('Unable to start the call due to network issues');
    navigation.navigate('CallRatingReviewScreen');
  };

  const OnClickCancelSessionRequestApiCall = async cancellationType => {
    console.log('cancelCallInitiated');
    await BackgroundTimer.stopBackgroundTimer();
    const _userToken = await AsyncStorage.getItem('accessToken');

    const params = {};
    await axios
      .post(
        ApiUrl.CancelSessionRequest +
          props.data.sessionId +
          '&cancellationType=' +
          cancellationType,
        params,
        {
          headers: {
            'content-type': 'application/json',
            Authorization: `Bearer ${_userToken}`,
          },
        },
      )
      .then(async response => {
        if (response.data.success == true) {
          console.log('Call cancelled due to network issues');
        }
      })
      .catch(error => {
        console.log('error', error);
        console.log('Unable to start the call due to network issues');
      });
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

  useEffect(() => {
    if (userNetworkQualityGood && listenerNetworkQualityGood) {
      console.log('Sesstion Start Initiated');
      setTimerOn(true);
    }
  }, [userNetworkQualityGood, listenerNetworkQualityGood]);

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
      {!callCancelledByNetworkIssue && !callEndedByListenerManually && (
        <AgoraVoiceCall
          timerOn={timerOn}
          timer={secondsLeft}
          data={props.data}
          onEndCall={() => endCall()}
          userNetworkQualityStatus={() => setUserNetworkQualityGood(true)}
          listenerNetworkQualityStatus={() =>
            setListenerNetworkQualityGood(true)
          }
        />
      )}
    </>
  );
};

export default ActiveCallWindow;
