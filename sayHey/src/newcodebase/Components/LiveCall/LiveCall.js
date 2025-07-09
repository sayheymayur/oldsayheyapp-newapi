import React, { useEffect, useRef, useState, AsyncStorage } from 'react';
import { useNavigation } from '@react-navigation/native';
import BackgroundTimer from 'react-native-background-timer';
// import { appsFlyerLogEvent } from '../../services/AppsFlyerConfig';
import { doc, onSnapshot, updateDoc } from 'firebase/firestore';
import { db } from '../../../../firebase';
import axios from 'axios';
import PopupMessage from '../PopupMessage/PopupMessage';
import VoiceCall from './VoiceCall';
import { BaseUrl } from '../../Api/Url';
import Toast from 'react-native-toast-message';

export default LiveCall = props => {
  const navigation = useNavigation();
  const [listenerJoined, setListenerJoined] = useState('no');
  const [timer, setTimer] = useState(0);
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
      setTimer(secs => {
        if (secs < 600) return differenceInSeconds(startTime);
        else return 600;
      });
      console.log('timer', timer);
    }, 1000);

    // AppsFlyerTracking
    // appsFlyerLogEvent({ eventName: 'CallSessionStarted' });
  };

  useEffect(() => {
    if (timer >= 600) {
      BackgroundTimer.stopBackgroundTimer();

      endCall();
    }
  }, [timer]);

  const connectionData = {
    appId: '12d9ef79b2f64664be83b3b86aa884a0',
    channel: props.data.sessionId,
    tokenUrl: 'https://tokenserver.sayhey.co.in',
  };

  const endCall = () => {
    if (!callEndedByListenerManually) {
      updateDoc(doc(db, 'calls', props.data.sessionId), {
        callEndedByUser: true,
      });

      // AppsFlyerTracking
      //   appsFlyerLogEvent({ eventName: 'CallSessionEnded' });

      props.closeCall();
      setTimerOn(false);
      navigation.navigate('CallFeedbackScreen', {
        backgroundMode: props.backgroundMode,
      });
    }
  };

  const endCallByListener = () => {
    setCallEndedByListenerManually(true);

    // AppsFlyerTracking
    // appsFlyerLogEvent({ eventName: 'CallSessionEnded' });

    // alert('The Listener has ended the call. Thank You for sharing with us.');
    Toast.show({
      type: 'info',
      text1: 'The Listener has ended the call',
      text2: 'Thank You for sharing with us.',
    });
    setTimerOn(false);
    console.log('redirect due to listener ends call');
    navigation.navigate('CallFeedbackScreen', {
      backgroundMode: props.backgroundMode,
    });
  };

  const endCallByNetworkIssue = async () => {
    setCallCancelledByNetworkIssue(true);

    setTimerOn(false);
    await BackgroundTimer.stopBackgroundTimer();

    // alert('Unable to start the call due to network issues');
    Toast.show({
      type: 'error',
      text1: 'Network connection is poor',
      text2: 'Unable to start the call due to network issues',
    });
    navigation.navigate('CallFeedbackScreen', {
      backgroundMode: props.backgroundMode,
    });
  };

  const OnClickCancelSessionRequestApiCall = async cancellationType => {
    console.log('cancelCallInitiated');
    await BackgroundTimer.stopBackgroundTimer();
    const _userToken = await AsyncStorage.getItem('accessToken');

    const params = {};
    await axios
      .post(
        BaseUrl +
          'sayhey/RequestListenerSessionCancel?sessionId=' +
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

  useEffect(() => {
    if (userNetworkQualityGood && listenerNetworkQualityGood) {
      console.log('Sesstion Start Initiated');
      setTimerOn(true);
    }
  }, [userNetworkQualityGood, listenerNetworkQualityGood]);

  return (
    <>
      {popupAlertMessage && (
        <PopupMessage
          message={popupAlertMessage}
          closePopup={() => setPopupAlertMessage(null)}
        />
      )}

      {!callCancelledByNetworkIssue && !callEndedByListenerManually && (
        <VoiceCall
          backgroundMode={props.backgroundMode}
          displayStatus={props.displayStatus}
          updateDisplayStatus={status => props.updateDisplayStatus(status)}
          listenerDetails={props.listenerDetails}
          timerOn={timerOn}
          timer={timer}
          data={props.data}
          agoraTokenObj={props.agoraTokenObj}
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
