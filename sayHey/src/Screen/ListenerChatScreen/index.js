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
} from 'react-native';
import axios from 'axios';

import FastImage from 'react-native-fast-image';

import styles from './style';
import LrCommonStyle from '../../style/LrCommonStyle';
import LrChatScreenStyle from '../../style/LrChatScreenStyle';

import { commonText, icons } from '../../theme';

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
  const [show_popup_at, _setShowPopupAt] = useState(
    total_chat_duration * (20 / 100),
  );

  const [_chatStarted, _setChatStarted] = useState(false);
  const [_chatExpired, _setChatExpired] = useState(false);

  const [_chatId, _setChatId] = useState(null);
  const [_userId, _setUserId] = useState(null);
  const [_msgInput, _setMsgInput] = useState('');
  const [_chatInitialized, _setChatInitialized] = useState(false);

  const [_minuteSecond, _setMinuteSecond] = useState(null);

  let isRate1 = 1;
  let isRate2 = 1;
  let isRate3 = 1;
  let isRate4 = 1;
  let isRate5 = true;

  const [_messages, _setMessages] = useState([]);

  /*
  Message {
    sender: string,
    receiver:string,
    time: firestore.Timestamp,
    text: string,
    type: string | Media,
    id: string
   }
  */

  const [_rating, _setRating] = useState(0);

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

  const initializeChat = listenersDetails => {
    if (_chatInitialized || _messages.length) return;
    console.log('Initializing chat');
    getUser().then(async user => {
      let listenerID = listenersDetails.userId;

      let chatId = listenerID + '@' + user.userId;
      _setChatId(chatId);
      _setUserId(user.userId);
      const docRef = doc(db, 'chats', chatId, 'messages', 'init');
      const docSnap = await getDoc(docRef);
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
    if (!_chatStarted) {
      console.log('TIMER STARTED');
      let timePassed = 0; //@TODO - FETCH TIME PASSED FROM DATABASE
      let totalSeconds = total_chat_duration * 60;
      let timer = setInterval(checkTimer, 1000);
      function checkTimer() {
        timePassed += 1;
        if (timePassed == show_popup_at * 60) console.log('POPUP'); //@TODO - ADD POPUP UI
        if (timePassed == total_chat_duration * 60) {
          clearInterval(timer);
          _setChatExpired(true);
        }

        secondsToMinutes(totalSeconds - timePassed);
      }
      _setChatStarted(true);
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
        <Text style={styles.feedbackSubTitleText} allowFontScaling={false}>
          Please give us a feedback
        </Text>
        <View style={{ flexDirection: 'row' }}>
          <View
            style={{
              flexDirection: 'row',
              width: width,
              alignContent: 'center',
              alignItems: 'center',
              alignSelf: 'flex-start',
              justifyContent: 'center',
              marginTop: 10,
            }}>
            <TouchableOpacity
              style={{
                width: width / 8,
                height: width / 8,
                justifyContent: 'center',
              }}
              onPress={() => {
                this.selectRateUs(1);
              }}>
              <Image
                style={{
                  width: width / 8 - 15,
                  height: width / 8 - 15,
                  alignContent: 'center',
                  alignItems: 'center',
                  alignSelf: 'center',
                }}
                resizeMode={'contain'}
                source={
                  isRate1
                    ? require('../../../assets/icons/ic_fill_ratus.png')
                    : require('../../../assets/icons/ic_unfill_rateus.png')
                }
              />
            </TouchableOpacity>
            <TouchableOpacity
              style={{
                width: width / 8,
                height: width / 8,
                justifyContent: 'center',
              }}
              onPress={() => {
                this.selectRateUs(2);
              }}>
              <Image
                style={{
                  width: width / 8 - 15,
                  height: width / 8 - 15,
                  alignContent: 'center',
                  alignItems: 'center',
                  alignSelf: 'center',
                }}
                resizeMode={'contain'}
                source={
                  isRate2
                    ? require('../../../assets/icons/ic_fill_ratus.png')
                    : require('../../../assets/icons/ic_unfill_rateus.png')
                }
              />
            </TouchableOpacity>
            <TouchableOpacity
              style={{
                width: width / 8,
                height: width / 8,
                justifyContent: 'center',
              }}
              onPress={() => {
                this.selectRateUs(3);
              }}>
              <Image
                style={{
                  width: width / 8 - 15,
                  height: width / 8 - 15,
                  alignContent: 'center',
                  alignItems: 'center',
                  alignSelf: 'center',
                }}
                resizeMode={'contain'}
                source={
                  isRate3
                    ? require('../../../assets/icons/ic_fill_ratus.png')
                    : require('../../../assets/icons/ic_unfill_rateus.png')
                }
              />
            </TouchableOpacity>
            <TouchableOpacity
              style={{
                width: width / 8,
                height: width / 8,
                justifyContent: 'center',
              }}
              onPress={() => {
                this.selectRateUs(4);
              }}>
              <Image
                style={{
                  width: width / 8 - 15,
                  height: width / 8 - 15,
                  alignContent: 'center',
                  alignItems: 'center',
                  alignSelf: 'center',
                }}
                resizeMode={'contain'}
                source={
                  isRate4
                    ? require('../../../assets/icons/ic_fill_ratus.png')
                    : require('../../../assets/icons/ic_unfill_rateus.png')
                }
              />
            </TouchableOpacity>
            <TouchableOpacity
              style={{
                width: width / 8,
                height: width / 8,
                justifyContent: 'center',
              }}
              onPress={() => {
                this.selectRateUs(5);
              }}>
              <Image
                style={{
                  width: width / 8 - 15,
                  height: width / 8 - 15,
                  alignContent: 'center',
                  alignItems: 'center',
                  alignSelf: 'center',
                }}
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
              height: _chatExpired ? '80%' : '85%',
              marginTop: 4,
              marginBottom: 5,
            }}>
            <ScrollView
              ref={scrollViewRef}
              onContentSizeChange={() =>
                scrollViewRef.current.scrollToEnd({ animated: true })
              }>
              {_messages.map((item, index) => {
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
                          item.sender == _userId ? LrChatScreenStyle.myMsg : {},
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
        {_chatExpired ? (
          Warning(
            'Your chat ended as you ran out of time. you may recharge and start the chat again. For any issues contact costumer support.',
          )
        ) : (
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
        )}
        {}
      </View>
    </SafeAreaView>
  );
};

export default ListenerChatScreen;
