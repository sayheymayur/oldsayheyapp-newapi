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
import { Chat } from './chathandler';

const { width, height } = Dimensions.get('window');

const screenWidth = Dimensions.get('screen').width;

const ListenerChatScreen = props => {
  const [_listnerDetails, _setListnerDetails] = useState(null);
  const [_sessionId, _setSessionId] = useState(null);
  const [_userToken, _setUserToken] = useState(null);

  const [total_chat_duration, _setTotalChatDuration] = useState(5);
  const [show_popup_after, _setShowPopupAfter] = useState(
    Math.floor(total_chat_duration - total_chat_duration * (20 / 100)),
  );
  const [expiresSoonPopup, _setExpireSoonPopup] = useState(false);

  const [_chatStarted, _setChatStarted] = useState(false);
  const [_timerStarted, _setTimerStarted] = useState(false);
  const [_timerInstance, _setTimerInstance] = useState(false);

  const [_chatExpired, _setChatExpired] = useState(false);

  const [_user, _setUser] = useState(null);

  const [_chatId, _setChatId] = useState(null);
  const [_userId, _setUserId] = useState(null);
  const [_msgInput, _setMsgInput] = useState('');
  const [_chatInitialized, _setChatInitialized] = useState(false);
  const [_skipInitialization, _setSkipInitialization] = useState(false);

  const [_targetFcmToken, _setTargetFcmToken] = useState(null);

  const [_minuteSecond, _setMinuteSecond] = useState(null);

  const [_chat, _setChat] = useState(null);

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

      props.route.params?.userToken,
    );
    return () => {
      BackHandler.removeEventListener('hardwareBackPress', OnClickPageBack);
    };
  }, []);

  useEffect(() => {
    AsyncStorage.getItem('currentchat').then(val => {
      if (!val) return console.log('No chat is going on!');
      let chat = new Chat(JSON.parse(val), _setMinuteSecond);
      _setChat(chat);
      _setUserId(chat.user.userId);

      // START LISTENING TO REALTIME UPDATES

      const q = query(collection(db, 'chats', _chat.id, 'messages'));
      const unsubscribe = onSnapshot(q, snapshot => {
        let a = [..._messages];
        snapshot.forEach(doc => {
          let msg = doc.data();
          if (doc.id !== 'init') a.push(msg);
        });
        _setMessages(a);

        return;
      });

      return () => unsubscribe;
    });
  }, []);

  const sendMessage = msg => {
    let msgData = {
      sender: _chat.user.userId,
      receiver: _chat.listener.userId,
      time: new Date(),
      text: _msgInput,
      type: 'text',
    };
    const docRef = doc(
      db,
      'chats',
      _chat.id,
      'messages',
      _chat.id + '-' + msgData.time.getTime().toString(),
    );
    //console.log('send msg');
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

  useEffect(() => {
    if (!_userId) return;
    const q = query(collection(db, 'users', _userId.toString(), 'chats'));
    const unsubscribe = onSnapshot(q, snapshot => {
      let a = [..._messages];
      snapshot.forEach(doc => {
        let msg = doc.data();
        if (_listnerDetails.userId == msg.id) {
          if (msg.status) {
            if (msg.status == 'started') {
              //   console.log('START TEST');
              if (!_chat.started) _chat.start();
              if (!_chatStarted) _setChatStarted(_chat.started);
            }
          }
        }
      });

      return;
    });

    return () => unsubscribe;
  }, [_chatStarted]);

  const OnClickPageBack = () => {
    props.navigation.goBack(null);

    return true;
  };

  // ================================== GetLocalData Function ==================================
  // get user Local Data function

  const GetLocalData = async (listenerDetails, sessionId, userToken) => {
    try {
      _setListnerDetails(listenerDetails);
      _setSessionId(sessionId);
      _setUserToken(userToken);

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
        <TouchableOpacity
          style={[LrChatScreenStyle.msgSendStyle]}
          onPress={() => sendMessage()}>
          <Image
            source={icons.icChatBlack}
            style={{ width: 30, height: 30 }}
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
