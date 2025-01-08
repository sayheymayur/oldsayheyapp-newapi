import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
  View,
  Text,
  FlatList,
  RefreshControl,
  Alert,
  AppState,
  PermissionsAndroid,
  Platform,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation, useIsFocused } from '@react-navigation/native';
import axios from 'axios';

import UserProfileView from '../../component/common/UserProfileView';
import ChatCallsList from '../ChatCallsList';
import LrCustomButton from '../../component/Button/LrCustomButton';
import Loader from '../../component/common/Loader';

import ApiUrl from '../../services/ApiUrl';

import LrFlatlistStyle from '../../style/LrFlatlistStyle';
import { logo, commonText, screenName, colorName, icons } from '../../theme';
import styles from '../style';
import { doc, onSnapshot, updateDoc } from 'firebase/firestore';
import { db } from '../../../firebase';
import CallbackBanner from './CallbackBanner';
import ListenerBookingPopup from './ListenerBookingPopup';
import PopupAlert from '../CallComponents/PopupAlert';
import CustomBanner from '../../component/CustomBanner';
import { ScrollView } from 'react-native-gesture-handler';
import { appsFlyerLogEvent } from '../../services/AppsFlyerConfig';
import {
  cancelCallNotification,
  setupCallNotification,
} from '../../../utils/call';
import {
  check,
  PERMISSIONS,
  request,
  requestNotifications,
} from 'react-native-permissions';
import PushNotificationIOS from '@react-native-community/push-notification-ios';
import RNCallKeep from 'react-native-callkeep';

const LrCallsListScreen = props => {
  const { lowPrice, highPrice, selectLanguage } = props;

  const navigation = useNavigation();
  const isFocused = useIsFocused();
  const [_userToken, _setUserToken] = useState('');
  const [_activeCallsList, _setActiveCallsList] = useState([]);
  const [_userProfiledata, _setUserProfiledata] = useState(null);
  const [_userProfileVisibile, _setUserProfileVisibile] = useState(false);
  const [_loadingVisible, _setLoadingVisible] = useState(false);
  const [_userId, _setUserId] = useState();

  const [_sessionId, _setSessionId] = useState(null);

  const [refreshing, setRefreshing] = useState(false);
  const isMounted = useRef(true);

  const [_lowPrice, _setLowPrice] = useState(lowPrice);
  const [_highPrice, _setHighPrice] = useState(highPrice);
  const [_selectLanguage, _setSelectLanguage] = useState(selectLanguage);

  const [listenerDetails, setListenerDetails] = useState(null);
  const [listenerCallbackVisible, setListenerCallbackVisible] = useState(false);
  const [joinCall, setJoinCall] = useState(false);

  const [listenerBookingDetails, setListenerBookingDetails] = useState(null);
  const [popupAlertMessage, setPopupAlertMessage] = useState(null);
  const [freeSessionAvailable, setFreeSessionAvailable] = useState(0);
  const [refreshRenderCounter, setRefreshRenderCounter] = useState(0);
  const [appStatus, setAppStatus] = useState(AppState.currentState);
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
    GetActiveListenerListApiCall(_userToken);
  }, [refreshRenderCounter]);

  useEffect(() => {
    if (
      appStatus == 'active' &&
      isFocused &&
      !_loadingVisible &&
      !listenerBookingDetails
    )
      setRefreshRenderCounter(refreshRenderCounter + 1);
  }, [appStatus]);

  useEffect(() => {
    console.log('sessionId', _sessionId);
    if (_sessionId?.length > 0) {
      getListenerDetailsFromLocal();
    }
    if (_sessionId?.length > 0) {
      const unsub = onSnapshot(doc(db, 'calls', _sessionId), doc => {
        console.log('Current data: ', doc.data());

        if (doc.data()?.callCancelledBySystem == true) {
          cancelCallNotification(_sessionId);
          setListenerCallbackVisible(false);
          setPopupAlertMessage(
            `Call request cancelled by system due to inactivity!`,
          );
          setListenerBookingDetails(null);
          _setSessionId(null);
        }

        if (doc.data()?.userJoinStatus == 'NoResponseFromUser') {
          cancelCallNotification(_sessionId);
          setListenerCallbackVisible(false);
          setPopupAlertMessage(`You have missed a session. Tap to book again!`);
          setListenerBookingDetails(null);
          _setSessionId(null);
          OnRefresh();
        }

        if (
          doc.data()?.listenerJoinStatus == 'waiting' &&
          doc.data()?.userJoinStatus != 'declined' &&
          doc.data()?.userJoinStatus != 'NoResponseFromUser' &&
          doc.data()?.callCancelledBySystem != true
        ) {
          setListenerCallbackVisible(true);
          setListenerBookingDetails(null);
        } else setListenerCallbackVisible(false);

        if (doc.data()?.userJoinStatus == 'declined') {
          setListenerCallbackVisible(false);
          setListenerBookingDetails(null);
          _setSessionId(null);
          OnRefresh();
        }

        if (
          doc.data()?.listenerJoinStatus == 'online' &&
          doc.data()?.callStatus != 'started' &&
          doc.data()?.callEndedByListener != true &&
          doc.data()?.callEndedByUser != true
        )
          goToActiveCallScreen();

        if (doc.data()?.listenerJoinStatus == 'declined') {
          setPopupAlertMessage(
            `${listenerBookingDetails.fullName} is busy with another user. Try booking a session with other listeners`,
          );
          setListenerBookingDetails(null);
          _setSessionId(null);
        }
      });
    }
  }, [_sessionId]);

  const goToActiveCallScreen = async () => {
    let listenerData = await AsyncStorage.getItem(_sessionId);
    cancelCallNotification(_sessionId);
    updateDoc(doc(db, 'calls', _sessionId), {
      callStatus: 'started',
    });
    console.log('listener details before navigation', JSON.parse(listenerData));
    navigation.navigate('ActiveCallScreen', {
      listenerDetails: listenerData,
      sessionId: _sessionId,
    });
  };

  const getListenerDetailsFromLocal = async () => {
    let listenerData = await AsyncStorage.getItem(_sessionId);
    let listenerDetails1 = JSON.parse(listenerData);
    console.log('listener details1', listenerDetails1);
    console.log('listener fullname', listenerDetails1.fullName);
    if (listenerDetails1 && listenerDetails1.type == 'call')
      setListenerDetails(listenerDetails1);
  };

  useEffect(() => {
    if (isFocused) {
      GetLocalData();
    }

    return () => {
      isMounted.current = false;
    };
  }, [isFocused, lowPrice, highPrice, selectLanguage]);

  // useEffect(() => {
  //   if(isFocused)
  //     _setSessionId(null)
  //   setListenerDetails(null)
  //   // const intervalId = setInterval(() => {
  //   //   GetLocalData();
  //   // }, 30000); // 30 seconds
  //   // return () => clearInterval(intervalId); // Cleanup the interval on component unmount
  // }, [isFocused]);

  // ================================== Get User Wallet Balance Function ==================================
  // Get User Wallet Balance Api call Function
  const GetUserWalletApiCall = async _userToken => {
    await axios
      .get(ApiUrl.GetWalletBalance, {
        headers: {
          'content-type': 'application/json',
          Authorization: `Bearer ${_userToken}`,
        },
      })
      .then(async response => {
        if (response.data.success == true) {
          console.log('wallet balance', response.data.data);
          setFreeSessionAvailable(response.data.data.freeSessionAvailable);
        }
      })
      .catch(error => {
        // _setLoadingVisible(false);
      });
  };

  // ================================== GetLocalData Function ==================================
  // get user Local Data function

  const GetLocalData = async _rechargeAmount => {
    try {
      GetActiveListenerListApiCall(await AsyncStorage.getItem('accessToken'));
      GetUserWalletApiCall(await AsyncStorage.getItem('accessToken'));

      _setUserToken(await AsyncStorage.getItem('accessToken'));
      _setUserId(parseInt(await AsyncStorage.getItem('mobileNumber'), 10));
    } catch (e) {
      // error reading value
    }
  };

  // ================================== Get Active ListenerList Function ==================================

  //  Get Active Listner List Api call Function
  const GetActiveListenerListApiCall = _userToken => {
    if (_loadingVisible) return;
    console.log('FetchingListenerList');

    _setLoadingVisible(true);

    axios
      .get(
        ApiUrl.GetActiveListenerList +
          `?lanId=${selectLanguage}&minValue=${lowPrice}&maxValue=${highPrice}`,
        {
          headers: {
            'content-type': 'application/json',
            Authorization: `Bearer ${_userToken}`,
          },
        },
      )
      .then(async response => {
        if (response.data.success == true) {
          // if (isMounted.current) {
          const callsList = [];

          _setActiveCallsList(response.data.data);
          setRefreshing(false);

          // console.log('response-----', response.data.data);

          // response.data.data.map(listener => {
          //   // if (listener.availStatus === 1 || listener.availStatus === 3) {
          //   //   callsList.push(listener);
          //   // }
          //   callsList.push(listener);
          // });
          // _setActiveCallsList(callsList);

          if (response.data.message != 'success') {
            _setSessionId(response.data.message);
          } else {
            _setSessionId(null);
          }
          _setLoadingVisible(false);
        }
        // }
      })
      .catch(error => {
        _setLoadingVisible(false);
        setRefreshing(false);
      });
  };

  // ================================== OnClick View Profile Function ==================================

  const OnClickViewProfile = item => {
    // _setUserProfileVisibile(true);
    // _setUserProfiledata(item);
  };
  const OnclickClose = () => {
    _setUserProfileVisibile(false);
  };

  // ================================== OnClick Call Start Function ==================================

  const OnClickCallStart = async item => {
    if (Platform.OS == 'android') getPermissions();
    else if (Platform.OS == 'ios') getPermissionsIos();

    console.log(
      'permissoin status',
      microphoneEnabled,
      notificationsEnabled,
      callphoneEnabled,
      phoneAccountsEnabled,
    );

    if (Platform.OS == 'ios' && microphoneEnabled && notificationsEnabled) {
      setListenerBookingDetails(item);

      // AppsFlyerTracking
      appsFlyerLogEvent({ eventName: 'ListenerProfileClickedAtCallPage' });
    } else if (
      Platform.OS == 'android' &&
      microphoneEnabled &&
      notificationsEnabled &&
      callphoneEnabled &&
      phoneAccountsEnabled
    ) {
      setListenerBookingDetails(item);

      // AppsFlyerTracking
      appsFlyerLogEvent({ eventName: 'ListenerProfileClickedAtCallPage' });
    }
  };

  const OnClickCallJoin = () => {
    updateDoc(doc(db, 'calls', _sessionId), {
      userJoinStatus: 'online',
    });
    cancelCallNotification(_sessionId);
  };

  // ================================== OnClick Cancel Call Request Function ==================================

  const OnClickCancelCallRequest = cancellationType => {
    cancelCallNotification(_sessionId);
    _setLoadingVisible(true);
    const params = {};
    axios
      .post(
        ApiUrl.CancelSessionRequest +
          _sessionId +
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
          updateDoc(doc(db, 'calls', _sessionId), {
            userJoinStatus: 'declined',
          });
          GetActiveListenerListApiCall(_userToken);
          _setLoadingVisible(false);
        }
      })
      .catch(error => {
        _setLoadingVisible(false);
      });
  };

  // ================================== onRefresh Function ==================================

  const OnRefresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      GetActiveListenerListApiCall(_userToken);
      setRefreshing(false);
    }, 1500);
  };

  return (
    <View key={refreshRenderCounter} style={{ width: '100%', height: '100%' }}>
      {/* FlatList UI View */}
      <View>
        {_sessionId != null &&
          !listenerBookingDetails &&
          listenerDetails &&
          listenerDetails.type == 'call' &&
          !listenerCallbackVisible && (
            <View style={[styles.btnViewStyle, { marginTop: 20 }]}>
              <LrCustomButton
                title={'Cancel Request'}
                Onclick={() => OnClickCancelCallRequest(1)}
              />
            </View>
          )}

        {/* {_sessionId != null && !listenerDetails &&(
          <View style={[styles.btnViewStyle,{marginTop:20}]}>
            <Text style={{color:'black',fontWeight:'bold'}}>Please note : There is a pending chat request!</Text>
          </View>
        ) } */}
        {listenerBookingDetails && (
          <ListenerBookingPopup
            OnRefresh={() => OnRefresh()}
            listenerData={listenerBookingDetails}
            closePopup={() => setListenerBookingDetails(null)}
          />
        )}
        {listenerCallbackVisible && listenerDetails && (
          <CallbackBanner
            data={listenerDetails}
            joinCall={() => OnClickCallJoin()}
            declineCall={() => OnClickCancelCallRequest(2)}
          />
        )}
        {popupAlertMessage && (
          <PopupAlert
            message={popupAlertMessage}
            closePopup={() => setPopupAlertMessage(null)}
          />
        )}

        <CustomBanner />
        <FlatList
          data={_activeCallsList}
          legacyImplementation={false}
          renderItem={({ item }) => (
            <ChatCallsList
              listenerData={item}
              freeSessionAvailable={freeSessionAvailable}
              OnClickStart={() => OnClickCallStart(item)}
              invitees={_activeCallsList}
              btnVisible={1}
              sessionId={_sessionId}
            />
          )}
          keyExtractor={(item, index) => index.toString()}
          showsVerticalScrollIndicator={false}
          style={{ paddingHorizontal: '3%', marginTop: 20 }}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={OnRefresh} />
          }
          ListEmptyComponent={
            <View>{_loadingVisible == true ? <Loader /> : null}</View>
          }
        />

        {_userProfileVisibile == true ? (
          <UserProfileView
            listenerDetails={_userProfiledata}
            OnclickClose={OnclickClose}
            viewProfileFlag={1}
          />
        ) : null}
      </View>
    </View>
  );
};

export default LrCallsListScreen;
