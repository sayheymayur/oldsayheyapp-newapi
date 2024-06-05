import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Image,
  TouchableOpacity,
  Text,
  SafeAreaView,
  Dimensions,
  BackHandler,
  AsyncStorage,
  TextInput,
  ScrollView,
  Modal,
} from 'react-native';
import axios from 'axios';

import FastImage from 'react-native-fast-image';

import styles from './style';
import LrCommonStyle from '../../style/LrCommonStyle';
import LrChatScreenStyle from '../../style/LrChatScreenStyle';

import { commonText, icons } from '../../theme';

import messaging from '@react-native-firebase/messaging';
import PushNotification from 'react-native-push-notification';

import { db } from '../../../firebase';
import {
  collection,
  addDoc,
  setDoc,
  getDoc,
  getDocs,
  doc,
  query,
  orderBy,
  onSnapshot,
  Timestamp,
} from 'firebase/firestore';

import { getUser } from '../../../utils/user';
import { parseTimeStamp } from '../../../utils/chat';

const { width, height } = Dimensions.get('window');

const screenWidth = Dimensions.get('screen').width;

const ListenerChatScreen = props => {
  const [_listnerDetails, _setListnerDetails] = useState(null);

  const [total_chat_duration, _setTotalChatDuration] = useState(5);
  const [show_popup_after, _setShowPopupAfter] = useState(
    Math.floor(total_chat_duration - total_chat_duration * (20 / 100)),
  );
  const [expiresSoonPopup, _setExpireSoonPopup] = useState(false);

  const [_chatStarted, _setChatStarted] = useState(false);
  const [_chatExpired, _setChatExpired] = useState(false);

  const [_chatId, _setChatId] = useState(null);
  const [_userId, _setUserId] = useState(null);
  const [_msgInput, _setMsgInput] = useState('');
  const [_chatInitialized, _setChatInitialized] = useState(false);

  const [_targetFcmToken, _setTargetFcmToken] = useState(null);

  const [_minuteSecond, _setMinuteSecond] = useState(null);

  let isRate1 = 1;
  let isRate2 = 1;
  let isRate3 = 1;
  let isRate4 = 1;
  let isRate5 = true;

  const [_messages, _setMessages] = useState([]);

  const [_rating, _setRating] = useState(0);
  messaging().setBackgroundMessageHandler(async remoteMessage => {
    console.log('Message handled in the background!', remoteMessage);
  });
  useEffect(() => {
    const unsubscribe = messaging().onMessage(async remoteMessage => {
      console.log('A new FCM message arrived!' + JSON.stringify(remoteMessage));
    });

    return unsubscribe;
  }, []);

  useEffect(() => {
    BackHandler.addEventListener('hardwareBackPress', OnClickPageBack);
    GetLocalData(
      props.route.params?.listenerDetails,
      props.route.params?.sessionId,
    );
    return () => {
      BackHandler.removeEventListener('hardwareBackPress', OnClickPageBack);
    };
  }, []);

  async function updateFcmToken(user) {
    const userRef = doc(db, 'users', user.userId.toString());
    let token = await messaging().getToken();
    console.log(token);
    try {
      setDoc(userRef, { fcmToken: token });
    } catch (e) {
      console.log(e);
    }
  }

  async function getTargetFcmToken(target) {
    const docRef = doc(db, 'users', target.userId.toString());
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      _setTargetFcmToken(docSnap.data().fcmToken);
    }
    console.log(_targetFcmToken);
  }

  const initializeChat = listenersDetails => {
    if (_chatInitialized || _messages.length) return;
    console.log('Initializing chat');
    getUser().then(async user => {
      //Setup fcmToken of the user in firestore database
      try {
        updateFcmToken(user);
        getTargetFcmToken(listenersDetails);
      } catch (e) {
        console.log(e);
      }

      const payload = {
        notification: {
          title: `Test Title`,
          body: 'testing the test text',
        },
      };
      try {
        const response = await messaging().sendToDevice(
          _targetFcmToken,
          payload,
        );
      } catch (e) {
        console.log(e);
      }

      let listenerID = listenersDetails.userId;

      let chatId = listenerID + '@' + user.userId;
      _setChatId(chatId);
      _setUserId(user.userId);
      const docRef = doc(db, 'chats', chatId, 'messages', 'init');
      const docSnap = await getDoc(docRef);

      const userRef = doc(
        db,
        'users',
        user.userId.toString(),
        'chats',
        listenerID.toString(),
      );
      const userSnap = await getDoc(userRef);

      const targetRef = doc(
        db,
        'users',
        listenerID.toString(),
        'chats',
        user.userId.toString(),
      );
      const targetSnap = await getDoc(targetRef);

      console.log(listenersDetails);
      let data = {
        name: listenersDetails.fullName,
        id: listenerID,
        lastUpdated: new Date(),
        chatId: chatId,
      };
      setDoc(userRef, data)
        .then(a => {})
        .catch(e => {
          throw new Error(e);
        });

      let data2 = {
        name: user.fullName,
        id: user.userId,
        lastUpdated: new Date(),
        chatId: chatId,
      };
      setDoc(targetRef, data2)
        .then(a => {})
        .catch(e => {
          throw new Error(e);
        });

      console.log(docSnap.exists());

      if (!docSnap.exists()) {
        let msg = {
          sender: null,
          receiver: null,
          time: new Date(),
          text: 'This is the start of your conversation',
          type: 'system',
        };
        setDoc(docRef, msg)
          .then(a => {})
          .catch(e => {
            throw new Error(e);
          });
      } else {
        const docs = await getDocs(collection(db, 'chats', chatId, 'messages'));
        let a = [..._messages];
        docs.forEach(doc => {
          let msg = doc.data();
          // msg.id = doc.id;
          console.log('test');
          if (doc.id !== 'init') a.push(msg);
        });
        _setMessages(a);
      }

      // START LISTENING TO REALTIME UPDATES

      const q = query(collection(db, 'chats', chatId, 'messages'));
      const unsubscribe = onSnapshot(q, snapshot => {
        let a = [..._messages];
        snapshot.forEach(doc => {
          let msg = doc.data();
          console.log('test');
          if (doc.id !== 'init') a.push(msg);
        });
        _setMessages(a);

        return;
      });

      return () => unsubscribe;
    });

    // SETUP AND START THE TIMER
    if (_chatStarted) {
      console.log('TIMER STARTED');
      let timePassed = 0; //@TODO - FETCH TIME PASSED FROM DATABASE
      let totalSeconds = total_chat_duration * 60;
      let timer = setInterval(checkTimer, 1000);
      function checkTimer() {
        timePassed += 1;
        if (timePassed == show_popup_after * 60) _setExpireSoonPopup(true);
        if (timePassed == total_chat_duration * 60) {
          clearInterval(timer);
          _setChatExpired(true);
        }

        secondsToMinutes(totalSeconds - timePassed);
      }
      //  _setChatStarted(true);
    }
  };

  const sendMessage = msg => {
    let msgData = {
      sender: _userId,
      receiver: _listnerDetails.userId,
      time: new Date(),
      text: _msgInput,
      type: 'text',
    };
    const docRef = doc(
      db,
      'chats',
      _chatId,
      'messages',
      _chatId + msgData.time.getTime().toString(),
    );
    console.log('send msg');
    setDoc(docRef, msgData);
    _setMsgInput('');
  };

  const secondsToMinutes = timerSecond => {
    const minutes = Math.floor(timerSecond / 60);
    const remainingSeconds = timerSecond % 60;

    _setMinuteSecond(
      minutes.toString().padStart(2, '0') +
        ':' +
        remainingSeconds.toString().padStart(2, '0'),
    );
    return `${minutes
      .toString()
      .padStart(2, '0')} minutes ${remainingSeconds} seconds`;
  };

  const OnClickPageBack = () => {
    props.navigation.goBack(null);

    return true;
  };

  // ================================== GetLocalData Function ==================================
  // get user Local Data function

  const GetLocalData = async (listenerDetails, sessionId) => {
    try {
      _setListnerDetails(listenerDetails);
      console.log('LocalData called');
      try {
        initializeChat(listenerDetails);
      } catch (e) {
        console.log(e);
      }
    } catch (e) {
      // error reading value
    }
  };

  let scrollViewRef = useRef();

  const hideExpireSoonPopup = () => _setExpireSoonPopup(false);

  const expiresSoon = () => {
    return (
      <Modal visible={expiresSoonPopup} transparent>
        <View style={LrChatScreenStyle.hurryUpStyle}>
          <Text
            style={{
              fontSize: 14,
              fontWeight: '500',
              color: '#616161',
              alignSelf: 'center',
              marginBottom: 14,
            }}>
            {' '}
            Hurry Up!
          </Text>
          <Image
            style={LrChatScreenStyle.hurryUpIconStyle}
            source={icons.icExpiring}
            resizeMode={'contain'}
          />
          <Text
            style={{
              fontSize: 16,
              fontWeight: '700',
              color: 'black',
              alignSelf: 'center',
              marginTop: 14,
              marginBottom: 14,
            }}>
            {' '}
            Only {total_chat_duration - show_popup_after} Minute Left!
          </Text>
          <TouchableOpacity style={LrChatScreenStyle.hurryUpButtonStyle}>
            <Text
              style={{
                color: 'white',
                fontSize: 16,
                fontWeight: '700',
                textAlign: 'center',
              }}>
              {' '}
              Top Up{' '}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              LrChatScreenStyle.hurryUpButtonStyle,
              {
                backgroundColor: 'white',
                borderColor: '#2E1730',
                borderWidth: 1,
              },
            ]}
            onPress={() => {
              _setExpireSoonPopup(false);
            }}>
            <Text
              style={{
                color: '#2E1730',
                fontSize: 16,
                fontWeight: '700',
                textAlign: 'center',
              }}>
              {' '}
              No, Thanks
            </Text>
          </TouchableOpacity>
        </View>
      </Modal>
    );
  };

  const startSoon = () => {
    return (
      <View style={LrChatScreenStyle.startSoonStyle}>
        <Text style={LrChatScreenStyle.startSoonTextStyle}>
          Your chat session will start as soon as our professional joins
        </Text>
        <Text style={LrChatScreenStyle.startSoonTimeText}>04:59</Text>
      </View>
    );
  };

  const Warning = msg => {
    return (
      <View>
        <View style={LrChatScreenStyle.msgWarningStyle}>
          <Image
            style={LrChatScreenStyle.msgWarningIconStyle}
            source={icons.icWarning}
            resizeMode={'contain'}
          />
          <Text style={LrChatScreenStyle.msgWarningTextStyle}> {msg}</Text>
        </View>
        {RateUs()}
      </View>
    );
  };

  const RateUs = () => {
    return (
      <View style={LrChatScreenStyle.msgRateUsStyle}>
        <View style={{ flexDirection: 'column', alignItems: 'flex-start' }}>
          <Text
            style={LrChatScreenStyle.msgRateUsTextStyle}
            allowFontScaling={false}>
            Rate your experience with {_listnerDetails?.fullName.split(' ')[0]}!
          </Text>
          <View style={{ flexDirection: 'row' }}>
            <View style={LrChatScreenStyle.msgRateUsStarContainerStyle}>
              <TouchableOpacity
                style={LrChatScreenStyle.msgRateUsStarButtonStyle}
                onPress={() => {
                  this.selectRateUs(1);
                }}>
                <Image
                  style={LrChatScreenStyle.msgRateUsStarStyle}
                  resizeMode={'contain'}
                  source={
                    isRate1
                      ? require('../../../assets/icons/ic_fill_ratus.png')
                      : require('../../../assets/icons/ic_unfill_rateus.png')
                  }
                />
              </TouchableOpacity>
              <TouchableOpacity
                style={LrChatScreenStyle.msgRateUsStarButtonStyle}
                onPress={() => {
                  this.selectRateUs(2);
                }}>
                <Image
                  style={LrChatScreenStyle.msgRateUsStarStyle}
                  resizeMode={'contain'}
                  source={
                    isRate2
                      ? require('../../../assets/icons/ic_fill_ratus.png')
                      : require('../../../assets/icons/ic_unfill_rateus.png')
                  }
                />
              </TouchableOpacity>
              <TouchableOpacity
                style={LrChatScreenStyle.msgRateUsStarButtonStyle}
                onPress={() => {
                  this.selectRateUs(3);
                }}>
                <Image
                  style={LrChatScreenStyle.msgRateUsStarStyle}
                  resizeMode={'contain'}
                  source={
                    isRate3
                      ? require('../../../assets/icons/ic_fill_ratus.png')
                      : require('../../../assets/icons/ic_unfill_rateus.png')
                  }
                />
              </TouchableOpacity>
              <TouchableOpacity
                style={LrChatScreenStyle.msgRateUsStarButtonStyle}
                onPress={() => {
                  this.selectRateUs(4);
                }}>
                <Image
                  style={LrChatScreenStyle.msgRateUsStarStyle}
                  resizeMode={'contain'}
                  source={
                    isRate4
                      ? require('../../../assets/icons/ic_fill_ratus.png')
                      : require('../../../assets/icons/ic_unfill_rateus.png')
                  }
                />
              </TouchableOpacity>
              <TouchableOpacity
                style={LrChatScreenStyle.msgRateUsStarButtonStyle}
                onPress={() => {
                  this.selectRateUs(5);
                }}>
                <Image
                  style={LrChatScreenStyle.msgRateUsStarStyle}
                  resizeMode={'contain'}
                  source={
                    isRate5
                      ? require('../../../assets/icons/ic_fill_ratus.png')
                      : require('../../../assets/icons/ic_unfill_rateus.png')
                  }
                />
              </TouchableOpacity>
            </View>
          </View>
        </View>

        <TouchableOpacity style={{ marginLeft: 60, marginTop: 10 }}>
          <Text
            style={[
              LrChatScreenStyle.startSoonTimeText,
              { fontWeight: '500', borderRadius: 20, paddingHorizontal: 16 },
            ]}>
            Chat Now!
          </Text>
        </TouchableOpacity>
      </View>
    );
  };

  const optionals = () => {
    if (_chatExpired)
      return Warning(
        'Your chat ended as you ran out of time. you may recharge and start the chat again. For any issues contact customer support.',
      );

    if (!_chatStarted && !_chatExpired) return startSoon();
    return (
      <View style={LrChatScreenStyle.msgInputViewStyle}>
        <TextInput
          value={_msgInput}
          onChangeText={newInput => _setMsgInput(newInput)}
          style={LrChatScreenStyle.msgInputStyle}
          placeholder="Type your message here"></TextInput>
        <TouchableOpacity onPress={() => sendMessage()}>
          <Image
            style={[LrChatScreenStyle.msgSendStyle]}
            source={icons.icChatBlack}
            resizeMode={'contain'}
          />
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <SafeAreaView>
      <View
        style={[
          LrCommonStyle.mainViewStyle,
          LrCommonStyle.uIViewStyle,
          { width: '100%', height: '100%' },
        ]}>
        <View style={styles.headerViewStyle}>
          <TouchableOpacity
            style={styles.btnBackTouchableStyle}
            onPress={() => {
              OnClickPageBack();
            }}>
            <Image
              style={styles.backImgStyle}
              source={icons.ic_arrow_left}
              resizeMode={'contain'}
            />
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              LrChatScreenStyle.flMainViewStyle,
              LrChatScreenStyle.listenerHeadingStyle,
              { backgroundColor: '#2E1730' },
            ]}
            onPress={() => {}}>
            {/* <View style={LrChatScreenStyle.imgUserStyle} /> */}
            <FastImage
              style={LrChatScreenStyle.imgUserStyle}
              source={{
                uri: _listnerDetails?.profilePhoto,
                priority: FastImage.priority.high,
                cache: FastImage.cacheControl.immutable,
              }}
              resizeMode={FastImage.resizeMode.cover}
            />

            <View style={[LrChatScreenStyle.userNameViewStyle]}>
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  marginTop: '1%',
                }}>
                <Text
                  style={[
                    LrChatScreenStyle.userNameTextStyle,
                    { maxWidth: '85%', color: 'white' },
                  ]}
                  numberOfLines={1}
                  ellipsizeMode="tail">
                  {_listnerDetails?.fullName}
                </Text>
                <FastImage
                  style={LrChatScreenStyle.icBlueTickStyle}
                  source={icons.icVerifiedTick}
                  resizeMode={FastImage.resizeMode.contain}
                />
              </View>

              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  marginLeft: 1,
                }}>
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    paddingRight: '2%',
                  }}></View>
              </View>
            </View>

            <TouchableOpacity
              style={LrChatScreenStyle.timerStyle}
              activeOpacity={0.7}
              onPress={() => {
                OnClickStart;
              }}>
              <Text
                style={LrChatScreenStyle.timerTextStyle}
                numberOfLines={1}
                ellipsizeMode="tail">
                {_minuteSecond}
              </Text>
            </TouchableOpacity>
          </TouchableOpacity>

          <Text style={styles.headerTextStyle}>
            {commonText.bookingListener}
          </Text>
        </View>
        <View
          style={[
            LrChatScreenStyle.roundUIViewStyle,
            { height: '100%', paddingHorizontal: '3%' },
          ]}>
          <View
            style={{
              width: '100%',
              height: _chatExpired ? '68%' : '85%',
              marginTop: 4,
              marginBottom: 5,
            }}>
            <ScrollView
              ref={scrollViewRef}
              onContentSizeChange={() =>
                scrollViewRef.current.scrollToEnd({ animated: true })
              }>
              <View
                style={[
                  LrChatScreenStyle.msgWarningStyle,
                  { position: 'absolute', top: 0, bottom: '84%' },
                ]}>
                <Image
                  style={LrChatScreenStyle.msgWarningIconStyle}
                  source={icons.icWarning}
                  resizeMode={'contain'}
                />
                <Text style={LrChatScreenStyle.msgWarningTextStyle}>
                  This chat is completely safe & secure to open up
                </Text>
              </View>
              <Image
                style={LrChatScreenStyle.icChatWaitStyle}
                source={icons.icChatWait}
                resizeMode={'contain'}
              />

              {_chatStarted &&
                _messages.map((item, index) => {
                  switch (item.type) {
                    case 'system':
                      return (
                        <View
                          key={index}
                          style={LrChatScreenStyle.chatStartMsgStyle}>
                          <Text style={LrChatScreenStyle.chatStartMsgTextStyle}>
                            {item.text}
                          </Text>
                        </View>
                      );
                      break;
                    default:
                      return (
                        <View
                          key={index}
                          style={[
                            LrChatScreenStyle.msgStyle,
                            item.sender == _userId
                              ? LrChatScreenStyle.myMsg
                              : {},
                          ]}>
                          <Text
                            style={[
                              LrChatScreenStyle.msgTextStyle,
                              item.sender == _userId ? { color: 'white' } : {},
                            ]}>
                            {item.text}
                          </Text>
                          <Text style={LrChatScreenStyle.msgTimeStyle}>
                            {parseTimeStamp(item.time, 'time')}
                          </Text>
                        </View>
                      );
                  }
                })}
            </ScrollView>
          </View>
        </View>
        {optionals()}
        {expiresSoon()}
      </View>
    </SafeAreaView>
  );
};

export default ListenerChatScreen;
