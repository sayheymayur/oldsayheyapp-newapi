import {
  ActivityIndicator,
  AppState,
  Dimensions,
  FlatList,
  Image,
  PermissionsAndroid,
  Platform,
  RefreshControl,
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
import { useEffect, useRef, useState } from 'react';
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
import { request, requestNotifications, PERMISSIONS } from 'react-native-permissions';
import PushNotificationIOS from '@react-native-community/push-notification-ios';
import RNCallKeep from 'react-native-callkeep';
// import { cancelCallNotification } from '../../../../utils/call';
import Header from '../../Components/Header/Header';
import CompleteProfileBanner from '../../Components/CompleteProfileBanner/CompleteProfileBanner';
import CallWindow from '../../Components/CallWindow/CallWindow';
import { useImmer } from 'use-immer';
import PopupAlert from '../../Components/PopupAlert/PopupAlert';
import { set } from '@react-native-firebase/database';
import CallScreen from '../CallScreen/CallScreen';
import { sendWSMessage, subscribeWs } from '../../Utils/ws';
import Toast from 'react-native-toast-message';
import ConfirmRequestPopup from '../../Components/ConfirmRequestPopup/ConfirmRequestPopup';
import SearchBar from '../../Components/SearchBar/SearchBar';
import FilterButton from '../../Components/FilterButton/FilterButton';
import ChatScreen from '../ChatScreen/ChatScreen';
import ChatScreenPopup from '../../Components/ChatScreenPopup/ChatScreenPopup';
const { width, height } = Dimensions.get('window');

const ListenerChatListScreen = () => {
  const flatListRef = useRef();

  const navigation = useNavigation();
  const isFocused = useIsFocused();
  const [popupMessage, setPopupMessage] = useState(null);
  const [pageIndex, setPageIndex] = useImmer(1);
  const [refreshing, setRefreshing] = useImmer(false);
  const [
    onEndReachedCalledDuringMomentum,
    setOnEndReachedCalledDuringMomentum,
  ] = useImmer(false);
  const [refreshRenderCounter, setRefreshRenderCounter] = useState(0);
  const [appStatus, setAppStatus] = useState(AppState.currentState);
  const [sessionId, setSessionId] = useState(null);
    const [sessionData, setSessionData] = useState(null);

  const [listenerData, setListenerData] = useImmer([]);
  const [pendingSessionListenerDetails, setPendingSessionListenerDetails] =
    useState(null);
  const [listenerCallbackVisible, setListenerCallbackVisible] = useState(false);
  const [selectedListenerDetails, setSelectedListenerDetails] = useState(null);
  const [microphoneEnabled, setMicrophoneEnabled] = useState(false);
  const [notificationsEnabled, setNotificationsEnabled] = useState(false);
  const [callphoneEnabled, setCallphoneEnabled] = useState(false);
  const [phoneAccountsEnabled, setPhoneAccountsEnabled] = useState(false);

  const [confirming, setConfirming] = useState(false);

  const [agoraTokenObj, setAgoraTokenObj] = useState(null);

  useEffect( async () => {
    AppState.addEventListener('change', _handleAppStateChange);
    if (Platform.OS == 'android') getPermissions();
    if (Platform.OS == 'ios') getPermissionsIos();


      console.log('ON GOING SESSION FROM STORAGE');
  subscribeWs('chatsession', 'listenerchatlistscreen', (message) => {

    const protocol = message.split('|')[2];
    const args = message.replace(`|chatsession|${protocol}|`,'').split('|')
    console.log(args);
    switch (protocol) {
      case 'error': {
        console.log(`[WS CALLSESSION ERROR]: ${args[0]}`)
      }
      break;
      case 'request': {
        console.log('New session request');
        console.log(args.join('|'));
        _setPendingRequestList([JSON.parse(args.join('|'))]);
      }
      break;
      case 'requestcancel': {
        const data = JSON.parse(args.join('|'));
        console.log('Session request cancelled by user');
        console.log(args.join('|'));
        _setPendingRequestList([]);
        setConfirming(false);
        setSessionId(null);
        if (data.remark.includes('user')) {
                  Toast.show({
                    type: 'info',
                    text1: 'You cancelled the request',
                  });
        }
          getListeners(1);
          navigation.reset({
            index: 0,
            routes: [{ name: 'BottomNavigation' }],
          });
      }
      break;
      case 'listenerslist': {
        const data = JSON.parse(args.join('|'));
        console.log('LLLLLLLListener list fetched');
        console.log(args.join('|'));
        setListenerData(data.length ? data : [0]);
      }
      break;
      case 'activesession': {
        const data = JSON.parse(args.join('|'));
        console.log('ON GOING SESSION');
        console.log(args.join('|'));
        
        if(data.length) {
          const session = data.sessions[0];
          setSessionData(session);
          setSessionId(session.sessionId);
        setListenerData(session.toUser);
        }
      }
      break;
      case 'init': {
        const data = JSON.parse(args.join('|'));
        console.log(args.join('|'));
        setSessionId(data.session_id);
        setSessionData(data);
        setPendingSessionListenerDetails(data.toUser)
        setConfirming(false);
        setSelectedListenerDetails(false);

        AsyncStorage.setItem('wssessiondata', JSON.stringify(data));

        console.log('\n\n\n INITIATED \n\n\n');
        console.log(data);
                setTimeout(() => {
          setSessionId(null);
          setPendingSessionListenerDetails([]);
        }, 2 * 50 * 1000)
        redirectToChat(data);
      }
      break;
 default: {
        console.log(`[WS CALLSESSION 2] Invalid protocol received: ${protocol}`)
      }
    }
    })
        sendWSMessage('>wallet\n/getwallet');
        sendWSMessage('>chat\n/getactivesession');


  }, []);

  useEffect(() => {
    if (pageIndex > 1) {
      getListeners(pageIndex);
    }
  }, [pageIndex]);

  const redirectToChat = (data) => {
    navigation.navigate('ChatScreen', {
                          userId: 'test',
                          data,
                          sessionData,
                          endCall: OnClickCancelCallRequest,
                          endChat: onEndChat
                        })
  }

const hasCallPermissions = async () => {
  if (Platform.OS === 'ios') return true; // Skip if iOS
  const basePermissions = [
    PermissionsAndroid.PERMISSIONS.RECORD_AUDIO,
    PermissionsAndroid.PERMISSIONS.CALL_PHONE,
  ];

  // Android 14+ needs this additional permission
  if (Platform.Version >= 34) {
    basePermissions.push('android.permission.FOREGROUND_SERVICE_MICROPHONE');
  }

  const granted = await PermissionsAndroid.requestMultiple(basePermissions);

  console.log('permissions', granted);

  const hasMic = granted['android.permission.RECORD_AUDIO'] === 'granted';
  const hasCall = granted['android.permission.CALL_PHONE'] === 'granted';
  const hasFGS =
    Platform.Version < 34 ||
    granted['android.permission.FOREGROUND_SERVICE_MICROPHONE'] === 'granted';

    return (hasMic && hasCall && hasFGS);
};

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
          }
        });
      console.log('permissionMessage', message);
      if (message.length > 0) {
        setPopupMessage(message + ' Please enable in app settings.');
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
      setPopupMessage(message + ' Please enable in app settings.');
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
    onRefresh();
  }, [refreshRenderCounter]);

  useEffect(() => {
    if (isFocused) {
      onRefresh();
    }
 


  }, [isFocused]);

  useEffect(() => {
    console.log('sessionId', sessionId);
    if (sessionId?.length > 0) {
      getListenerDetailsFromLocal();
    }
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
        const onGoingSession = await AsyncStorage.getItem('wssessiondata');
    let sessionData = JSON.parse(onGoingSession);

    if ( !sessionData || sessionData.end_date_time || sessionData.cancelled_date_time || sessionData.canceled) {
     // setSessionId(null);
    //  setPendingSessionListenerDetails([]);
    }
    let sessionLocalData = await AsyncStorage.getItem(sessionId);
    let pendingSessionDetails = JSON.parse(sessionLocalData);
    console.log('getListenerDetailsFromLocal', pendingSessionDetails);
    if (pendingSessionDetails && pendingSessionDetails.type == 'call')
      setPendingSessionListenerDetails(pendingSessionDetails);
   // setSelectedListenerDetails(null);
  };

  const getListeners = async index => {
    // if (sessionId == null) {
    let userToken = await AsyncStorage.getItem('accessToken');
    sendWSMessage('>listener\n/getlistenerlist ak');
setRefreshing(false)
return;
    const BaseUrl = "https://paapi.sayhey.co.in/api/"
    axios
      .get(
        BaseUrl +
          `listener/getActiveListenerList?pageIndex=${index}&pageSize=${10}`,
        {
          headers: {
            'content-type': 'application/json',
            Authorization: `Bearer ${userToken}`,
          },
        },
      )
      .then(async response => {
        if (response.data.success == true) {
          // console.log(
          //   'listenersData',
          //   response.data.data.length,
          //   listenerData.length,
          //   index,
          //   response.data.data[0],
          // );
          // let availableListeners = response.data.data.filter(
          //   i => i.availStatus == 3 || i.availStatus == 1,
          // );
          const newData = response.data.data;
          if (index == 1) {
            setListenerData(draft => {
              draft = newData;
              console.log('listenerData after refresh', draft.length);
              return draft;
            });
          } else {
            setListenerData(draft => {
              draft.push(...newData);
              console.log('listenerData after handlemore', draft.length);
              return draft;
            });
          }
          console.log('listener list response message', response.data.message);
          if (response.data.message == 'success') {
            if (sessionId == null) setSessionId(response.data.message);
          }
        }
      })
      .catch(error => {
        console.log('getListeners api error', error);
      });
    // }
    setRefreshing(false);
  };

  const OnClickCancelCallRequest = async cancellationType => {
    console.log('ON END CALLED CANCEL')
    sendWSMessage(`>chat\n/cancelsession ${sessionId}, user cancelled`);
          setSessionId(null);
          navigation.reset({
            index: 0,
            routes: [{ name: 'BottomNavigation' }],
          });
        }


  const OnClickCallJoin = () => {
    updateDoc(doc(db, 'calls', sessionId), {
      userJoinStatus: 'online',
    });
    // cancelCallNotification(sessionId);
  };

  const onClickCallBtn = async (item, immediateRequest, confirm) => {
    console.log('selected listener', item);
 //   const hasPerms = await hasCallPermissions();
 //   if (!hasPerms) return setPopupMessage('Please enable call & microphone permissions first!');
    if (confirm) sendWSMessage(`>chat\n/requestsession ${item.userId},2`);
    if (immediateRequest) setConfirming(true);
    if (!immediateRequest) setConfirming(false);
    setSelectedListenerDetails({ ...item, confirm });
    console.log(item);
    console.log(selectedListenerDetails);
    console.log('onClickChatButton flivked and reached')
  };
  // const onRefresh = async () => {
  //   getListeners(1);
  //   console.log('onrefresh called');
  // };

  const onRefresh = async () => {
    flatListRef.current.scrollToOffset({ animated: true, offset: 0 });
    console.log('onRefresh called');
    setListenerData([]); // Clear the current list
    setPageIndex(draft => {
      draft = 1; // Reset the page index to 1
      return draft;
    }); // Reset to the first page
    getListeners(1);
  };

  const updateSessionData = data => {
    console.log('newSessionDetails', data);
    setSessionId(data.sessionId);
    // setPendingSessionListenerDetails(data.listenerDetails);
    // setSelectedListenerDetails(null);
  };

  const handleMore = async () => {
    console.log('handleMore called');
    if (!onEndReachedCalledDuringMomentum) {
      setOnEndReachedCalledDuringMomentum(true); // Set the flag to true
      setPageIndex(draft => draft + 1);
    }
  };

  const onEndChat = () => {
    setSessionId(null);
    _setPendingRequestList([]);
  }
  return (
    <View
      scrollEnabled={true}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.container}>
      <BackgroundBlue
        width={width}
        height={height}
        style={{ zIndex: -1, elevation: -1, position: 'absolute' }}
      />
      {isFocused && <Header />}
      {isFocused && <CompleteProfileBanner />}
      {popupMessage && (
        <PopupAlert
          message={popupMessage}
          closePopup={() => setPopupMessage(null)}
        />
      )}
      {sessionId && pendingSessionListenerDetails && (
        <ChatScreenPopup
          listenerDetails={pendingSessionListenerDetails}
          sessionId={sessionId}
          agoraTokenObj={agoraTokenObj}
          cancelSessionRequest={reasonCode =>
            OnClickCancelCallRequest(reasonCode)
          }
          data={sessionData}
          backToChat={redirectToChat}
        />
      )}

      {selectedListenerDetails && !confirming && (
        <ListenerDetailsPopup
          updateSessionData={data => updateSessionData(data)}
          placeCall={() => {
            onClickCallBtn(selectedListenerDetails, true, true)
          }}
          OnRefresh={() => onRefresh()}
          listenerData={selectedListenerDetails}
          closePopup={() => setSelectedListenerDetails(null)}
        />
      )}

            { confirming && selectedListenerDetails && (
        <ConfirmRequestPopup
          updateSessionData={data => updateSessionData(data)}
            placeCall={() => {
            onClickCallBtn(selectedListenerDetails, true, true);
          }}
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

      {listenerData?.length == 0 && (
        <ActivityIndicator
          size="large"
          color={Colors.primaryBlue950}
          style={{ margin: 30 }}
        />
      )}
      {/* {listenerData.map((item, index) => {
          return (
            <ListenerPreview
              key={index}
              listenerDetails={item}
              onClickCallBtn={(listenerDetails, immediateRequest) =>
                onClickCallBtn(listenerDetails, immediateRequest)
              }
            />
          );
        })} */}

      {listenerData && (
        <FlatList
          ref={flatListRef}
          data={listenerData}
          renderItem={({ item, index }) => (
            // console.log('item', item);
            // console.log('index', index);

            <View
              style={[
                GlobalStyle.paddingHorizontal,
                { marginBottom: index == listenerData.length - 1 ? 200 : 0 },
              ]}
              pointerEvents={sessionId ? 'none' : 'auto'}>
              {/* {index == 0 && (
                <View
                  style={[{ marginTop: 20, marginBottom: 30 }]}
                  pointerEvents={sessionId ? 'none' : 'auto'}>
                  <View style={styles.headingWrapper}>
                    <Text style={styles.headingText}>
                      Talk to a real person
                    </Text>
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
                          width: 150,
                          borderWidth: 0,
                          backgroundColor: Colors.primaryGreen400,
                          marginRight: 10,
                          borderRadius: Platform.OS == 'ios' ? 70 : 12,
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
                          width: 150,
                          borderWidth: 0,
                          backgroundColor: Colors.primaryBlue300,
                          borderRadius: Platform.OS == 'ios' ? 70 : 12,
                          opacity: 0.5,
                        },
                      ]}
                      disabled={true}
                    >
                      <Image
                        source={require('../../assets/chatIcon1.png')}
                        style={{ width: 16, height: 16 }}
                      />
                      <Text style={styles.btnText}>Start a chat</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              )} */}
              {/* {index == 0 && (
                <View
                  style={[
                    {
                      width: width,
                      marginLeft: -width * 0.08,
                      borderTopWidth: Platform.OS == 'android' ? 8 : 1,
                      borderColor: '#EEEEEE',
                    },
                  ]}></View>
              )} */}
              {index == 0 && (
                <View>
                  <Text
                    style={{
                      marginTop: 30,
                      fontFamily: 'Nunito-Bold',
                      fontSize: 18,
                      color: Colors.black,
                    }}>
                    Choose a listener at just{' '}
                    <Text style={{ color: '#25A4DA' }}>₹10 / min</Text>
                  </Text>
  <View style={{ flexDirection: 'row', alignItems: 'center'}}>
  <View style={{ flex: 1, marginRight: 2 }}>
    <SearchBar
      onChange={(text) => {
        console.log(text);
        sendWSMessage(`>listener\n/getlistenerlist ${text}`);
      }}
    />
  </View>

  <FilterButton />
</View>
                </View>
              )}
              <ListenerPreview
                key={index}
                listenerDetails={item}
                sessionType='chat'
                onClickCallBtn={(listenerDetails, immediateRequest) =>
                  onClickCallBtn(listenerDetails, immediateRequest)
                }
                
              />
            </View>
          )}
          keyExtractor={(item, index) => index.toString()} // Use a unique key for each item
          onEndReached={handleMore} // Load more data when the end is reached
          onEndReachedThreshold={1} // Trigger `handleMore` when 50% of the list is scrolled
          onMomentumScrollBegin={() =>
            setOnEndReachedCalledDuringMomentum(false)
          } // Reset the flag
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
        />
      )}
    </View>
  );
};

export default ListenerChatListScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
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
