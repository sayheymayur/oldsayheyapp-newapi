import {
  ActivityIndicator,
  AppState,
  Dimensions,
  Image,
  PermissionsAndroid,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  Touchable,
  TouchableOpacity,
  View,
} from 'react-native';
import BackgroundBlue from '../../Components/Background/BackgroundBlue';
import Colors from '../../Styles/Colors';
import GlobalStyle from '../../Styles/GlobalStyle';
import { useEffect, useState } from 'react';
import ListenerPreview from '../../Components/ListenerPreview/ListenerPreview';
import AvatarGroup from '../../Components/AvatarGroup/AvatarGroup';
import { useIsFocused, useNavigation } from '@react-navigation/native';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { BaseUrl } from '../../Api/Url';
import ListenerDetailsPopup from '../../Components/ListenerDetailsPopup/ListenerDetailsPopup';

import { doc, onSnapshot, updateDoc } from 'firebase/firestore';
import { db } from '../../../../firebase';
import ListenerCallback from '../../Components/ListenerCallback/ListenerCallback';
import { request, requestNotifications } from 'react-native-permissions';
import PushNotificationIOS from '@react-native-community/push-notification-ios';
import RNCallKeep from 'react-native-callkeep';
// import { cancelCallNotification } from '../../../../utils/call';
import Header from '../../Components/Header/Header';
import CompleteProfileBanner from '../../Components/CompleteProfileBanner/CompleteProfileBanner';
import CallWindow from '../../Components/CallWindow/CallWindow';
const { width, height } = Dimensions.get('window');

const ListenersScreen = () => {
  const navigation = useNavigation();
  const isFocused = useIsFocused();
  const [refreshRenderCounter, setRefreshRenderCounter] = useState(0);
  const [appStatus, setAppStatus] = useState(AppState.currentState);
  const [sessionId, setSessionId] = useState(null);
  const [listenerData, setListenerData] = useState([]);
  const [pendingSessionListenerDetails, setPendingSessionListenerDetails] =
    useState(null);
  const [listenerCallbackVisible, setListenerCallbackVisible] = useState(false);
  const [selectedListenerDetails, setSelectedListenerDetails] = useState(null);
  const [microphoneEnabled, setMicrophoneEnabled] = useState(false);
  const [notificationsEnabled, setNotificationsEnabled] = useState(false);
  const [callphoneEnabled, setCallphoneEnabled] = useState(false);
  const [phoneAccountsEnabled, setPhoneAccountsEnabled] = useState(false);

  useEffect(() => {
    AppState.addEventListener('change', _handleAppStateChange);
    if (Platform.OS == 'android') getPermissions();
    if (Platform.OS == 'ios') getPermissionsIos();
  }, []);

  const getPermissions = async () => {
    let message = '';
    try {
      const granted = await PermissionsAndroid.requestMultiple([
        PermissionsAndroid.PERMISSIONS.RECORD_AUDIO,
        PermissionsAndroid.PERMISSIONS.CALL_PHONE,
      ]);
      console.log('permissions', granted);
      if (granted['android.permission.RECORD_AUDIO'] === 'granted') {
        setMicrophoneEnabled(true);
      } else {
        setMicrophoneEnabled(false);
        message = 'Microphone permission is required! ';
      }
      if (granted['android.permission.CALL_PHONE'] === 'granted') {
        setCallphoneEnabled(true);
      } else {
        setCallphoneEnabled(false);
        message = message + 'Phone call permission is required! ';
      }
      await requestNotifications([]).then(({ status }) => {
        console.log('notification status', status);
        if (status === 'granted') {
          setNotificationsEnabled(true);
        } else {
          setNotificationsEnabled(false);
          message = message + 'Notification permission is required! ';
        }
      });

      if (granted['android.permission.CALL_PHONE'] === 'granted')
        RNCallKeep.checkPhoneAccountEnabled().then(enabled => {
          if (enabled) setPhoneAccountsEnabled(true);
          else {
            setPhoneAccountsEnabled(false);
            setupCallNotification();
          }
        });
      console.log('permissionMessage', message);
      if (message.length > 0) {
        alert(message + ' Please enable in app settings.');
      }
    } catch (err) {
      console.warn(err);
    }
  };

  const getPermissionsIos = async () => {
    let message = '';
    await request(PERMISSIONS.IOS.MICROPHONE).then(status => {
      console.log('ios microphone status', status);
      if (status == 'granted') setMicrophoneEnabled(true);
      else {
        setMicrophoneEnabled(false);
        message = 'Microphone permission is required! ';
      }
    });

    await PushNotificationIOS.requestPermissions().then(permissions => {
      console.log('ios notification permission status', permissions);
      if (permissions.alert) {
        setNotificationsEnabled(true);
      } else {
        setNotificationsEnabled(false);
        message = message + 'Notification permission is required! ';
      }
    });
    if (message.length > 0) {
      alert(message + ' Please enable in app settings.');
    }
  };

  _handleAppStateChange = nextAppState => {
    console.log('appstatechanged', nextAppState);
    setAppStatus(nextAppState);
  };

  useEffect(() => {
    if (appStatus == 'active' && isFocused && !selectedListenerDetails)
      setRefreshRenderCounter(refreshRenderCounter + 1);
  }, [appStatus]);

  useEffect(() => {
    getListeners();
  }, [refreshRenderCounter]);

  useEffect(() => {
    if (isFocused) {
      getListeners();
    }
  }, [isFocused]);

  useEffect(() => {
    console.log('sessionId', sessionId);
    if (sessionId?.length > 0) {
      getListenerDetailsFromLocal();
    }
    // if (sessionId?.length > 0) {
    //   const unsub = onSnapshot(doc(db, 'calls', sessionId), doc => {
    //     // console.log('Current data: ', doc.data());

    //     if (doc.data()?.callCancelledBySystem == true) {
    //       cancelCallNotification(sessionId);
    //       setListenerCallbackVisible(false);
    //       alert(`Call request cancelled by system due to inactivity!`);
    //       setSelectedListenerDetails(null);
    //       setSessionId(null);
    //     }

    //     if (doc.data()?.userJoinStatus == 'NoResponseFromUser') {
    //       cancelCallNotification(sessionId);
    //       setListenerCallbackVisible(false);
    //       alert(`You have missed a session. Tap to book again!`);
    //       setSelectedListenerDetails(null);
    //       setSessionId(null);
    //       onRefresh();
    //     }

    //     if (
    //       doc.data()?.listenerJoinStatus == 'waiting' &&
    //       doc.data()?.userJoinStatus != 'declined' &&
    //       doc.data()?.userJoinStatus != 'NoResponseFromUser' &&
    //       doc.data()?.callCancelledBySystem != true
    //     ) {
    //       setListenerCallbackVisible(true);
    //       setSelectedListenerDetails(null);
    //     } else setListenerCallbackVisible(false);

    //     if (doc.data()?.userJoinStatus == 'declined') {
    //       setListenerCallbackVisible(false);
    //       setSelectedListenerDetails(null);
    //       setSessionId(null);
    //       onRefresh();
    //     }

    //     if (
    //       doc.data()?.listenerJoinStatus == 'online' &&
    //       doc.data()?.callStatus != 'started' &&
    //       doc.data()?.callEndedByListener != true &&
    //       doc.data()?.callEndedByUser != true
    //     )
    //       goToActiveCallScreen();

    //     if (doc.data()?.listenerJoinStatus == 'declined') {
    //       alert(
    //         `${selectedListenerDetails.fullName} is busy with another user. Try booking a session with other listeners`,
    //       );
    //       setSelectedListenerDetails(null);
    //       setSessionId(null);
    //     }
    //   });
    // }
  }, [sessionId]);

  const goToActiveCallScreen = async () => {
    let listenerData = await AsyncStorage.getItem(sessionId);
    // cancelCallNotification(sessionId);
    updateDoc(doc(db, 'calls', sessionId), {
      callStatus: 'started',
    });
    // console.log('listener details before navigation', JSON.parse(listenerData));
    navigation.navigate('CallScreen', {
      listenerDetails: listenerData,
      sessionId: sessionId,
    });
  };

  const getListenerDetailsFromLocal = async () => {
    let sessionLocalData = await AsyncStorage.getItem(sessionId);
    let pendingSessionDetails = JSON.parse(sessionLocalData);
    console.log('getListenerDetailsFromLocal', pendingSessionDetails);
    if (pendingSessionDetails && pendingSessionDetails.type == 'call')
      setPendingSessionListenerDetails(pendingSessionDetails);
    setSelectedListenerDetails(null);
  };

  const getListeners = async () => {
    if (sessionId == null) {
      let userToken = await AsyncStorage.getItem('accessToken');
      axios
        .get(BaseUrl + 'sayhey/GetActiveListenerList', {
          headers: {
            'content-type': 'application/json',
            Authorization: `Bearer ${userToken}`,
          },
        })
        .then(async response => {
          if (response.data.success == true) {
            // console.log('listenersData', response.data.data);
            let availableListeners = response.data.data.filter(
              i => i.availStatus == 3 || i.availStatus == 1,
            );
            setListenerData(response.data.data);

            if (response.data.message != 'success') {
              setSessionId(response.data.message);
            } else {
              setSessionId(null);
            }
          }
        })
        .catch(error => {
          console.log('getListeners api error', error);
        });
    }
  };

  const OnClickCancelCallRequest = async cancellationType => {
    // cancelCallNotification(sessionId);
    // _setLoadingVisible(true);
    let userToken = await AsyncStorage.getItem('accessToken');
    const params = {};
    axios
      .post(
        BaseUrl +
          'sayhey/RequestListenerSessionCancel?sessionId=' +
          sessionId +
          '&cancellationType=' +
          cancellationType,
        params,
        {
          headers: {
            'content-type': 'application/json',
            Authorization: `Bearer ${userToken}`,
          },
        },
      )
      .then(async response => {
        if (response.data.success == true) {
          setSessionId(null);
          updateDoc(doc(db, 'calls', sessionId), {
            userJoinStatus: 'declined',
          });
          getListeners();
        }
      })
      .catch(error => {
        console.log(
          'cancel call session error',
          error,
          sessionId,
          cancellationType,
          userToken,
        );
        alert('Error in cancelling session. Please try again later.' + error);
      });
  };

  const OnClickCallJoin = () => {
    updateDoc(doc(db, 'calls', sessionId), {
      userJoinStatus: 'online',
    });
    // cancelCallNotification(sessionId);
  };

  const onClickCallBtn = async (item, immediateRequest) => {
    console.log('selected listener', item);
    setSelectedListenerDetails({ ...item, immediateRequest });
  };
  const onRefresh = async () => {
    getListeners();
    console.log('onrefresh called');
  };

  const updateSessionData = data => {
    console.log('newSessionDetails', data);
    setSessionId(data.sessionId);
    // setPendingSessionListenerDetails(data.listenerDetails);
    // setSelectedListenerDetails(null);
  };
  return (
    <ScrollView
      scrollEnabled={true}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.container}>
      <BackgroundBlue
        width={width}
        height={height}
        style={{ zIndex: -1, elevation: -1, position: 'absolute' }}
      />
      <Header />
      <CompleteProfileBanner />

      {sessionId && pendingSessionListenerDetails && (
        <CallScreen
          listenerDetails={pendingSessionListenerDetails}
          sessionId={sessionId}
          cancelSessionRequest={reasonCode =>
            OnClickCancelCallRequest(reasonCode)
          }
        />
      )}

      {selectedListenerDetails && (
        <ListenerDetailsPopup
          updateSessionData={data => updateSessionData(data)}
          OnRefresh={() => onRefresh()}
          listenerData={selectedListenerDetails}
          closePopup={() => setSelectedListenerDetails(null)}
        />
      )}

      {listenerCallbackVisible && pendingSessionListenerDetails && (
        <ListenerCallback
          data={pendingSessionListenerDetails}
          joinCall={() => OnClickCallJoin()}
          declineCall={() => OnClickCancelCallRequest(2)}
        />
      )}

      {/* {sessionId != null &&
        !selectedListenerDetails &&
        pendingSessionListenerDetails &&
        pendingSessionListenerDetails.type == 'call' &&
        !listenerCallbackVisible && (
          <View style={[styles.btnViewStyle, { margin: 20 }]}>
            <TouchableOpacity
              onPress={() => OnClickCancelCallRequest(1)}
              style={[
                GlobalStyle.fullBtn,
                { backgroundColor: '#F5B700', borderColor: '#F5B700' },
              ]}>
              <Text style={{ color: 'white', fontWeight: 'bold' }}>
                Cancel Request
              </Text>
            </TouchableOpacity>
          </View>
        )} */}

      <View
        style={[
          { marginTop: 20, marginBottom: 30 },
          GlobalStyle.paddingHorizontal,
        ]}
        pointerEvents={sessionId ? 'none' : 'auto'}>
        <View style={styles.headingWrapper}>
          <Text style={styles.headingText}>Talk to a real person</Text>
          <AvatarGroup data={listenerData} />
        </View>
        <Text style={styles.paragraphText}>
          Let us match you with someone who cares
        </Text>
        <View style={styles.btnContainer}>
          <TouchableOpacity
            onPress={() => navigation.navigate('MatchListenerScreen')}
            style={[
              GlobalStyle.halfBtn,
              {
                width: 140,
                borderWidth: 0,
                backgroundColor: Colors.primaryGreen400,
                marginRight: 10,
              },
            ]}>
            <Image
              source={require('../../assets/callIcon1.png')}
              style={{ width: 16, height: 16 }}
            />
            <Text style={styles.btnText}>Start a call</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              GlobalStyle.halfBtn,
              {
                width: 140,
                borderWidth: 0,
                backgroundColor: Colors.primaryBlue300,
              },
            ]}>
            <Image
              source={require('../../assets/chatIcon1.png')}
              style={{ width: 16, height: 16 }}
            />
            <Text style={styles.btnText}>Start a chat</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View
        style={[
          { borderTopWidth: 4, borderColor: '#EEEEEE' },
          GlobalStyle.paddingHorizontal,
        ]}>
        <Text
          style={{
            marginTop: 30,
            fontFamily: 'Nunito-Bold',
            fontSize: 18,
            color: Colors.black,
          }}>
          Or, choose a listener at just{' '}
          <Text style={{ color: '#25A4DA' }}>₹1 / min</Text> for calls and{' '}
          <Text style={{ color: '#25A4DA' }}>₹0.5 / min</Text> for chats
        </Text>
      </View>
      <View
        style={GlobalStyle.paddingHorizontal}
        pointerEvents={sessionId ? 'none' : 'auto'}>
        {listenerData?.length == 0 && (
          <ActivityIndicator
            size="large"
            color={Colors.primaryBlue950}
            style={{ margin: 30 }}
          />
        )}
        {listenerData.map((item, index) => {
          return (
            <ListenerPreview
              key={index}
              listenerDetails={item}
              onClickCallBtn={(listenerDetails, immediateRequest) =>
                onClickCallBtn(listenerDetails, immediateRequest)
              }
            />
          );
        })}
      </View>
    </ScrollView>
  );
};

export default ListenersScreen;

const styles = StyleSheet.create({
  container: {
    minHeight: 1200,
    backgroundColor: 'white',
    paddingTop: Platform.OS == 'ios' ? width * 0.08 * 2 : 0,
  },
  headingWrapper: {
    flexDirection: 'column',
    justifyContent: 'flex-start',
  },
  headingText: {
    fontFamily: 'Nunito-Bold',
    lineHeight: 36,
    color: Colors.black,
    fontSize: 28,
  },
  paragraphText: {
    fontWeight: '400',
    color: Colors.black,
    fontSize: 16,
    marginTop: 15,
    marginBottom: 15,
  },
  btnContainer: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'flex-start',
  },
  btnText: {
    marginLeft: 10,
    fontSize: 16,
    fontWeight: '700',
    color: '#1A4733',
  },
});
