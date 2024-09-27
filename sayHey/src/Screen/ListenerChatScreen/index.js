import React, { useState, useEffect, useRef } from "react";
import {
  View,
  Image,
  TouchableOpacity,
  Text,
  SafeAreaView,
  Dimensions,
  BackHandler,
  TextInput,
  ScrollView,
  Modal,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from "react-native";
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from "axios";
import ApiUrl from "../../services/ApiUrl";

import BackgroundTimer from "react-native-background-timer";

import FastImage from "react-native-fast-image";

import styles from "./style";
import LrCommonStyle from "../../style/LrCommonStyle";
import LrChatScreenStyle from "../../style/LrChatScreenStyle";

import { commonText, icons, screenName } from "../../theme";

import messaging from "@react-native-firebase/messaging";
import PushNotification from "react-native-push-notification";

import { db } from "../../../firebase";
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
} from "firebase/firestore";

import { getUser } from "../../../utils/user";
import { datifyMessage, parseTimeStamp } from "../../../utils/chat";
import { Chat } from "./chathandler";
import Loader from "../../component/common/Loader";
import { useNavigation } from "@react-navigation/native";
import UserProfileView from "../../component/common/UserProfileView";
import { AsynstorageKey } from "../../services";

const { width, height } = Dimensions.get("window");

const screenWidth = Dimensions.get("screen").width;

const USER_WAITING_TIME = 5 * 60 * 1000;

const ListenerChatScreen = props => {
  let history = props.route.params?.history;
  let sessionDetails = props.route.params?.sessionDetails;

  const [_listnerDetails, _setListnerDetails] = useState(null);
  const [_sessionId, _setSessionId] = useState(null);
  const [_userToken, _setUserToken] = useState(null);

  const [_dataLoaded, _setDataLoaded] = useState(false);

  const navigation = useNavigation();

  const [total_chat_duration, _setTotalChatDuration] = useState(5);
  const [show_popup_after, _setShowPopupAfter] = useState(
    Math.floor(total_chat_duration - total_chat_duration * (20 / 100))
  );
  const [expiresSoonPopup, _setExpireSoonPopup] = useState(false);
  const [declinePopupVisible, _setDeclinePopupVisible] = useState(false);

  const [_chatStarted, _setChatStarted] = useState(false);
  const [_timerStarted, _setTimerStarted] = useState(false);
  const [_timerInstance, _setTimerInstance] = useState(false);

  const [_chatExpired, _setChatExpired] = useState(false);
  console.log("CHAT EXPIRED 81 :: " + _chatExpired);
  const [_user, _setUser] = useState(null);

  const [_chatId, _setChatId] = useState(null);
  const [_userId, _setUserId] = useState(null);
  const [_msgInput, _setMsgInput] = useState("");
  const [_chatInitialized, _setChatInitialized] = useState(false);
  const [_skipInitialization, _setSkipInitialization] = useState(false);

  const [_targetFcmToken, _setTargetFcmToken] = useState(null);

  const [_minuteSecond, _setMinuteSecond] = useState(null);
  const [_waitingTime, _setWaitingTime] = useState(null);

  const [_waitingTimer, _setWaitingTimer] = useState(null);

  const [_chat, _setChat] = useState(null);
  const [_loadingVisible, _setLoadingVisible] = useState(false);
  const [_walletModelVisibile, _setWalletModelVisibile] = useState(false);

  const [_chatListening, _setChatListening] = useState(false);

  let isRate1 = 1;
  let isRate2 = 1;
  let isRate3 = 1;
  let isRate4 = 1;
  let isRate5 = true;

  const [_messages, _setMessages] = useState([]);

  let { user, userToken, listenerDetails, sessionId } = props.route.params;
  const [_rating, _setRating] = useState(0);

  useEffect(() => {
    BackHandler.addEventListener("hardwareBackPress", OnClickPageBack);
    if (history) {
      _setUserId(sessionDetails.userId);
      if (!_listnerDetails) _setListnerDetails(sessionDetails);
      listenChatupdate(history);
      _setLoadingVisible(false);
      return;
    }

    GetLocalData(
      props.route.params?.listenerDetails,
      props.route.params?.sessionId,

      props.route.params?.userToken,
      props.route.params?.user
    );
    return () => {
      BackHandler.removeEventListener("hardwareBackPress", OnClickPageBack);
    };
  }, []);

  const OnClickPageBack = () => {
    props.navigation.goBack(null);

    return true;
  };

  const startWaitingTimer = chat => {
    console.log("WAITING TIMER INITIATED");

    const intervalId = BackgroundTimer.setInterval(() => {
      if (_chatExpired) return BackgroundTimer.clearInterval(intervalId);

      if (_chatStarted) {
        BackgroundTimer.clearInterval(intervalId);

        return;
      }

      let waitExpTime = Math.floor(USER_WAITING_TIME + chat.created.getTime());
      let timePassed =
        (new Date().getTime() - parseInt(chat.created.getTime())) / 1000;

      if (USER_WAITING_TIME <= timePassed * 1000) {
        chat.warn("Cancelling chat session due to waiting time expiry");
        if (chat.started || _chatStarted)
          return BackgroundTimer.clearInterval(intervalId);
        if (!chat.started) chat.cancel();
        if (!chat.started) _setChatExpired(true);
        BackgroundTimer.clearInterval(intervalId);
      }

      let timeRemaining = new Date(timePassed * 1000).getTime();
      let date = new Date(
        chat.created.getTime() + USER_WAITING_TIME - new Date().getTime()
      );
      let timeToDiplay =
        (date.getUTCMinutes().toString().length < 2
          ? "0" + date.getUTCMinutes().toString()
          : date.getUTCMinutes().toString()) +
        ":" +
        (date.getUTCSeconds().toString().length < 2
          ? "0" + date.getUTCSeconds().toString()
          : date.getUTCSeconds().toString());
      _setWaitingTime(timeToDiplay);
    }, 1000);
    _setWaitingTimer(intervalId);
  };

  const listenChatupdate = id => {
    if (_chatListening) return;
    console.log("LISTENING CHAT UPDATE " + id);
    _setChatListening(true);
    const q = query(collection(db, "chats", id ? id : _chat.id, "messages"));
    const unsubscribe = onSnapshot(q, snapshot => {
      let a = [..._messages];
      snapshot.forEach(doc => {
        let msg = doc.data();
        if (doc.id !== "init") a.push(msg);
      });
      _setMessages(a);

      return;
    });

    return () => unsubscribe;
  };

  const sendMessage = (msg, type?, pm?, temp?) => {
    console.log("ADDING MESSAGE : " + msg);
    if (!msg && _msgInput.length < 1) return;
    let blankRegex = /^\s*$/;
    console.log("SEND MSG 1");

    if (!msg && blankRegex.test(_msgInput)) return;

    if (temp) {
      let a = [..._messages];
      let msgData = {
        sender: _chat.user.userId,
        receiver: _chat.user.userId,
        time: new Date(),
        text: msg ? msg : _msgInput,
        type: type ? type : "text",
      };
      a.push(msgData);
      _setMessages(a);
      return console.log("Logged an error");
    }

    console.log("SEND MSG 2");

    let msgData = {
      sender: pm ? pm : _chat.user.userId,
      receiver: pm ? pm : _chat.listener.userId,
      time: new Date(),
      text: msg ? msg : _msgInput,
      type: type ? type : "text",
    };
    const docRef = doc(
      db,
      "chats",
      _chat.id,
      "messages",
      _chat.id + "-" + msgData.time.getTime().toString()
    );

    if (_msgInput.startsWith("/eval")) {
      try {
        let r = eval(_msgInput.replace("/eval", ""));
        console.log(`EVAL : ${JSON.stringify(r)}`);
      } catch (e) {
        console.log(`EVAL ERROR : ${JSON.stringify(e)}`);
      }
    }

    if (_chat) {
      if (!pm)
        _chat.notify(_chat.listener.userId, "msg", _chat.user, _msgInput);
    }
    //console.log('send msg');
    setDoc(docRef, msgData);
    _setMsgInput("");
  };

  const listenRequestUpdate = chat => {
    // if (!_userId) return console.log(' USER ID NOT FOUND');
    if (chat == null) return console.log(" _CHAT NOT FOUND");
    if (history) return;
    const q = query(
      collection(db, "users", chat.user.userId.toString(), "chats")
    );
    console.log("OUTSIDE UNS");

    const unsubscribe = onSnapshot(q, snapshot => {
      console.log("INSIDE UNS");
      snapshot.forEach(doc => {
        let msg = doc.data();
        if (chat.listener.userId == msg.id) {
          if (msg.status) {
            //  console.log(msg);
            if (msg.status == "started") {
              if (!chat.started && !_chatStarted)
                chat
                  .start()
                  .then(a => {
                    _setChatStarted(true);
                    //   sendMessage('Chat Started', 'system', false, true);
                  })
                  .catch(e => {
                    //  sendMessage(e.message, 'system', false, true);
                  });
              if (!_chatStarted) _setChatStarted(true);
              if (!_chatInitialized) {
                listenChatupdate(chat.id);
                _setChatInitialized(true);
              }
            }
            if (
              msg.status == "expired" ||
              msg.status == "ended" ||
              msg.status == "canceled"
            ) {
              console.log("CHAT EXPIRED 299");

              if (!_chatExpired) {
                console.log("CHAT EXPIRED 302");
                if (chat.ended) _setChatExpired(true);

                if (chat && !chat.ended) {
                  console.log("END CHAT OBJ \n " + JSON.stringify(chat));
                  chat
                    .cancel()
                    .then(a => {
                      console.log("CHAT EXPIRED 306");
                      _setChatExpired(true);
                    })
                    .catch(e => {
                      Alert.alert(
                        "Error",
                        e.message,
                        [{ text: "OK", onPress: () => null }],
                        { cancelable: false }
                      );
                    });
                }
              }
            }

            if (msg.status == "declined") {
              console.log("CHAT DECLINED ");

              if (!_chatExpired || !chat.started) {
                console.log("CHAT DECLINED 321");

                if (chat && !chat.started) {
                  chat.destroy();
                  _setDeclinePopupVisible(true);
                }
              }
            }
          }
        }
      });

      return;
    });

    return () => unsubscribe;
  };

  // ================================== GetLocalData Function ==================================
  // get user Local Data function

  const OnTopUp = () => {
    if (!_chat) return;
    GetUserWalletApiCall();
    _setExpireSoonPopup(false);
  };

  const OnClickClose = () => {
    // _setUserProfileVisibile(false);
    _setWalletModelVisibile(false);
  };

  const OnClickChatNow = () => {
    navigation.navigate(screenName.ListenerScreen);
  };

  const OnClickChatEnd = () => {
    console.log("manually ending chat");
    BackgroundTimer.clearInterval(_waitingTimer);

    if (!_chat) return;
    if (!_chatStarted) {
      _chat
        .cancel()
        .then(a => {
          // console.log(a);
          _setChatExpired(true);
        })
        .catch(e => {
          _setChatExpired(true);

          // sendMessage(e.message, 'system', false, true);
        });
      return;
    }
    _chat
      .end()
      .then(a => {
        // console.log(a);
        _setChatExpired(true);
      })
      .catch(e => {
        Alert.alert(
          "Error",
          e.message + ",please refresh and try  again",
          [{ text: "OK", onPress: () => null }],
          { cancelable: false }
        );
        // sendMessage(e.message, 'system', false, true);
      });

    // OnClickPageBack();
  };

  const GetUserWalletApiCall = (item, userId) => {
    axios
      .get(ApiUrl.GetWalletBalance, {
        headers: {
          "content-type": "application/json",
          Authorization: `Bearer ${_userToken}`,
        },
      })
      .then(async response => {
        //    console.log(_viewListener);

        if (response.data.success == true) {
          // console.log(response.data);
          if (_chat.listener.userRate * 10 <= response.data.data.amount) {
            let amt = response.data.data.amount;
            let rate = _chat.listener.userRate;
            let totalTime = (amt / rate) * 60;
            if (_chat.ended || _chatExpired) return;
            _chat.continue(totalTime);
          } else {
            if (_walletModelVisibile) _setWalletModelVisibile(false);
            _setWalletModelVisibile(true);
            if (_chat) {
              _chat.end().catch(e => {
                Alert.alert(
                  "Error",
                  e.message + ", please retry again.",
                  [{ text: "OK", onPress: () => null }],
                  { cancelable: false }
                );
                return;
              });
              _setChatExpired(true);
            }
            //  console.log(_walletModelVisibile);
            //   OnClickCloseCallRequest();
          }

          _setLoadingVisible(false);
        }
      })
      .catch(error => {
        _setLoadingVisible(false);
      });
  };

  const GetLocalData = async (listenerDetails, sessionId, userToken, user) => {
    try {
      _setChatStarted(false);
      //  _setChatExpired(false);
      _setChatInitialized(false);
      _setMinuteSecond("");

      _setListnerDetails(listenerDetails);
      _setSessionId(sessionId);
      _setUserToken(userToken);
      _setUser(user);
      _setUserId(user.userId);

      //_setLoadingVisible(true);

      console.log("LocalData called");
      if (_chat) return _setLoadingVisible(false);
      try {
        let val = await AsyncStorage.getItem("currentchat");
        if (JSON.parse(val)) {
          console.log("CHAT FROM AS : " + val);
          if (_chat) {
            return _setLoadingVisible(false);
          } else {
            let chat = new Chat(
              JSON.parse(val),
              _setMinuteSecond,
              _setExpireSoonPopup,
              _setWaitingTime
            );

            chat.__load__();

            _setChat(chat);
            _setChatExpired(false);
            _setUserId(chat.user.userId);
            _setWaitingTime(null);
            _setWaitingTimer(null);
            console.log("CHAT EXPIRED :: " + _chatExpired);
            if (!_chatStarted) startWaitingTimer(chat);

            listenRequestUpdate(chat);
          }

          // START LISTENING TO REALTIME UPDATES
        } else {
          let chat = new Chat(
            user,
            userToken,
            listenerDetails,
            2,
            _setMinuteSecond,
            _setExpireSoonPopup
          );

          if (!_chatStarted) startWaitingTimer(chat);

          try {
            await chat.__init__().catch(e => {
              Alert.alert(
                "Error",
                e.message,
                [{ text: "OK", onPress: () => null }],
                { cancelable: false }
              );
              return OnClickPageBack();
            });
            _setChat(chat);
            listenRequestUpdate(chat);
          } catch (e) {
            console.log("ERROR WHILE INTIALIZING CHAT : " + e.message);
          }
        }

        _setLoadingVisible(false);
      } catch (e) {
        console.log(e);
      }
    } catch (e) {
      // error reading value
    }
  };

  let scrollViewRef = useRef();

  const dateMsgString = (msg, index) => {
    let text = "";
    if (index != 0) {
      if (datifyMessage(msg) == datifyMessage(_messages[index - 1])) return;
    }
    return (
      <Text
        key={index + "tt"}
        style={{ alignSelf: "center", fontWeight: "600" }}>
        {datifyMessage(msg)}
      </Text>
    );
  };

  const hideExpireSoonPopup = () => _setExpireSoonPopup(false);

  const expiresSoon = msg => {
    if (expiresSoonPopup) {
      _setExpireSoonPopup(false);

      _chat.hasEnoughBalance().then(a => {
        if (a)
          return sendMessage(
            "You currently have a positive balance. Please be aware that this chat will continue and charges will apply accordingly.",
            "system",
            _userId,
            true
          );
      });
    }
    return (
      <Modal visible={expiresSoonPopup} transparent>
        <View style={LrChatScreenStyle.hurryUpStyle}>
          <Text
            style={{
              fontSize: 14,
              fontWeight: "500",
              color: "#616161",
              alignSelf: "center",
              marginBottom: 14,
            }}>
            {" "}
            Hurry Up!
          </Text>
          <Image
            style={LrChatScreenStyle.hurryUpIconStyle}
            source={icons.icExpiring}
            resizeMode={"contain"}
          />
          <Text
            style={{
              fontSize: 16,
              fontWeight: "700",
              color: "black",
              alignSelf: "center",
              marginTop: 14,
              marginBottom: 14,
            }}>
            {" "}
            Only {total_chat_duration - show_popup_after} Minute Left!
          </Text>
          <TouchableOpacity
            onPress={OnTopUp}
            style={LrChatScreenStyle.hurryUpButtonStyle}>
            <Text
              style={{
                color: "white",
                fontSize: 16,
                fontWeight: "700",
                textAlign: "center",
              }}>
              {" "}
              Top Up{" "}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              LrChatScreenStyle.hurryUpButtonStyle,
              {
                backgroundColor: "white",
                borderColor: "#2E1730",
                borderWidth: 1,
              },
            ]}
            onPress={() => {
              _setExpireSoonPopup(false);
            }}>
            <Text
              style={{
                color: "#2E1730",
                fontSize: 16,
                fontWeight: "700",
                textAlign: "center",
              }}>
              {" "}
              No, Thanks
            </Text>
          </TouchableOpacity>
        </View>
      </Modal>
    );
  };

  const popupUI = msg => {
    return (
      <Modal visible={declinePopupVisible} transparent>
        <View style={LrChatScreenStyle.hurryUpStyle}>
          <Text
            style={{
              fontSize: 14,
              fontWeight: "500",
              color: "#616161",
              alignSelf: "center",
              marginBottom: 14,
            }}>
            {" "}
            Oops!
          </Text>
          <Image
            style={LrChatScreenStyle.hurryUpIconStyle}
            source={icons.icExpiring}
            resizeMode={"contain"}
          />
          <Text
            style={{
              fontSize: 14,
              fontWeight: "700",
              color: "black",
              alignSelf: "center",
              marginTop: 14,
              marginBottom: 14,
            }}>
            {`${_chat?.listener.fullName} is busy with another user. Try booking a session with other listeners.`}{" "}
          </Text>
          <TouchableOpacity
            onPress={() => {
              _setDeclinePopupVisible(false);
              props.navigation.goBack(null);
            }}
            style={LrChatScreenStyle.hurryUpButtonStyle}>
            <Text
              style={{
                color: "white",
                fontSize: 16,
                fontWeight: "700",
                textAlign: "center",
              }}>
              {" "}
              Ok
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
        <Text style={LrChatScreenStyle.startSoonTimeText}>{_waitingTime}</Text>
      </View>
    );
  };

  const Warning = (msg, redirect) => {
    return (
      <View>
        <View style={LrChatScreenStyle.msgWarningStyle}>
          <Image
            style={LrChatScreenStyle.msgWarningIconStyle}
            source={icons.icWarning}
            resizeMode={"contain"}
          />
          <Text style={LrChatScreenStyle.msgWarningTextStyle}> {msg}</Text>
        </View>
        {redirect ? RateUs() : false}
      </View>
    );
  };

  const RateUs = msg => {
    AsyncStorage.setItem(
      AsynstorageKey.listnerDetailsObject,
      JSON.stringify(_chat.listener)
    );
    navigation.navigate("ListenerRatingReviewScreen", {
      chat: _chat,
      message: msg ? msg : false,
    });
  };

  const buttonClicked = event => {
    console.log("BUTTON CLICK EVENT : " + JSON.stringify(event));
  };

  const optionals = () => {
    console.log("CHAT EXPIRED 599 :: " + _chatExpired);
    if (history) return;
    if (_chatExpired)
      return Warning(
        "Your chat ended as you ran out of time. you may recharge and start the chat again. For any issues contact customer support.",
        true
      );

    if (!_chatStarted && !_chatExpired && !history) return startSoon();
    return (
      <>
        <View style={LrChatScreenStyle.msgInputViewStyle}>
          <TextInput
            multiline
            value={_msgInput}
            onChangeText={newInput => _setMsgInput(newInput)}
            style={LrChatScreenStyle.msgInputStyle}
            placeholder="Type your message here"></TextInput>
        </View>
        <TouchableOpacity
          style={[LrChatScreenStyle.msgSendStyle]}
          onPress={() => sendMessage(false, false, false, false)}>
          <Image
            source={require("../../../assets/images/chat_send_white.png")}
            style={{ width: 16, height: 16, zIndex: 5, alignSelf: "center" }}
            resizeMode={"contain"}
          />
        </TouchableOpacity>
      </>
    );
  };

  return _loadingVisible == true ? (
    <Loader />
  ) :Platform.OS=='ios'? (
    <KeyboardAvoidingView
      keyboardVerticalOffset={Platform.OS == "android" ? "auto" : null}
      behavior={"height"}
      style={{ flex: 1 }}>
      <View
        style={[
          LrCommonStyle.mainViewStyle,
          LrCommonStyle.uIViewStyle,
          { width: "100%", height: "100%" },
        ]}>
        <View
          style={[
            styles.headerViewStyle,
            Platform.OS == "ios" && { minHeight: 60, marginTop: 30 },
          ]}>
          <TouchableOpacity
            style={styles.btnBackTouchableStyle}
            onPress={() => {
              OnClickPageBack();
            }}>
            <Image
              style={styles.backImgStyle}
              source={icons.ic_arrow_left}
              resizeMode={"contain"}
            />
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              LrChatScreenStyle.flMainViewStyle,
              LrChatScreenStyle.listenerHeadingStyle,
              { backgroundColor: "#2E1730" },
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
                  flexDirection: "row",
                  alignItems: "center",
                  marginTop: "1%",
                }}>
                <Text
                  style={[
                    LrChatScreenStyle.userNameTextStyle,
                    { maxWidth: "85%", color: "white" },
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

                {!history && (
                  <TouchableOpacity
                    style={
                      ([LrChatScreenStyle.timerStyle],
                      {
                        position: "absolute",
                        right: 20,
                        padding: 5,
                        paddingHorizontal: 10,
                        borderWidth: 1,
                        borderRadius: 10,
                        borderColor: "white",
                      })
                    }
                    activeOpacity={0.7}
                    onPress={() => {
                      OnClickChatEnd();
                    }}>
                    <Text
                      style={LrChatScreenStyle.timerTextStyle}
                      numberOfLines={1}
                      ellipsizeMode="tail">
                      End
                    </Text>
                  </TouchableOpacity>
                )}
              </View>

              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  marginLeft: 1,
                }}>
                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    paddingRight: "2%",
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
            { height: "100%", paddingHorizontal: "3%" },
          ]}>
          <View
            style={{
              width: "100%",
              height: _chatExpired ? "68%" : "88%",
              marginTop: 4,
              marginBottom: 5,
            }}>
            <ScrollView
              ref={scrollViewRef}
              onContentSizeChange={() =>
                scrollViewRef.current.scrollToEnd({ animated: true })
              }>
              {!_chatStarted && (
                <Image
                  style={LrChatScreenStyle.icChatWaitStyle}
                  source={icons.icChatWait}
                  resizeMode={"contain"}
                />
              )}

              <View
                key={144}
                style={[
                  LrChatScreenStyle.msgStyle,
                  " item.sender" == _userId
                    ? LrChatScreenStyle.myMsg
                    : {
                        backgroundColor: "#F5B70033",
                        maxWidth: "100%",
                        width: "100%",
                        position: "relative",
                        top: 0,
                      },
                ]}>
                <Text style={LrChatScreenStyle.msgWarningTextStyle}>
                  <Image
                    style={LrChatScreenStyle.msgWarningIconStyle}
                    source={icons.icWarning}
                    resizeMode={"contain"}
                  />
                  This chat is completely safe & secure to open up
                </Text>
              </View>

              {(history || _chatStarted) &&
                _messages.map((item, index) => {
                  switch (item.type) {
                    case "system":
                      if (
                        item.sender == item.receiver &&
                        item.sender == _userId
                      )
                        return (
                          <>
                            {dateMsgString(item, index)}
                            <View
                              key={index}
                              style={[
                                LrChatScreenStyle.msgStyle,
                                " item.sender" == _userId
                                  ? LrChatScreenStyle.myMsg
                                  : {
                                      backgroundColor: "#EF425533",
                                      maxWidth: "100%",
                                      width: "100%",

                                      alignSelf: "center",
                                      borderRadius: 7,
                                      padding: 12,
                                      alignItems: "center",
                                    },
                              ]}>
                              <Text
                                style={LrChatScreenStyle.msgWarningTextStyle}>
                                {item.text}
                              </Text>
                            </View>
                          </>
                        );
                      break;
                    default:
                      return (
                        <>
                          {dateMsgString(item, index)}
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
                                item.sender == _userId
                                  ? { color: "white" }
                                  : {},
                              ]}>
                              {item.text}
                            </Text>
                            <Text style={LrChatScreenStyle.msgTimeStyle}>
                              {parseTimeStamp(item.time, "time")}
                            </Text>
                          </View>
                        </>
                      );
                  }
                })}
            </ScrollView>
          </View>
        </View>
        {optionals()}
        {expiresSoon()}
        {popupUI()}
        {_walletModelVisibile == true && _chat ? (
          <UserProfileView
            listenerDetails={_chat?.listener}
            OnclickClose={OnClickClose}
            viewProfileFlag={0}
          />
        ) : null}
      </View>
    </KeyboardAvoidingView>
  ):(
    <View
    style={[
      LrCommonStyle.mainViewStyle,
      LrCommonStyle.uIViewStyle,
      { width: "100%", height: "100%" },
    ]}>
    <View
      style={[
        styles.headerViewStyle,
        Platform.OS == "ios" && { minHeight: 60, marginTop: 30 },
      ]}>
      <TouchableOpacity
        style={styles.btnBackTouchableStyle}
        onPress={() => {
          OnClickPageBack();
        }}>
        <Image
          style={styles.backImgStyle}
          source={icons.ic_arrow_left}
          resizeMode={"contain"}
        />
      </TouchableOpacity>

      <TouchableOpacity
        style={[
          LrChatScreenStyle.flMainViewStyle,
          LrChatScreenStyle.listenerHeadingStyle,
          { backgroundColor: "#2E1730" },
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
              flexDirection: "row",
              alignItems: "center",
              marginTop: "1%",
            }}>
            <Text
              style={[
                LrChatScreenStyle.userNameTextStyle,
                { maxWidth: "85%", color: "white" },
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

            {!history && (
              <TouchableOpacity
                style={
                  ([LrChatScreenStyle.timerStyle],
                  {
                    position: "absolute",
                    right: 20,
                    padding: 5,
                    paddingHorizontal: 10,
                    borderWidth: 1,
                    borderRadius: 10,
                    borderColor: "white",
                  })
                }
                activeOpacity={0.7}
                onPress={() => {
                  OnClickChatEnd();
                }}>
                <Text
                  style={LrChatScreenStyle.timerTextStyle}
                  numberOfLines={1}
                  ellipsizeMode="tail">
                  End
                </Text>
              </TouchableOpacity>
            )}
          </View>

          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              marginLeft: 1,
            }}>
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                paddingRight: "2%",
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
        { height: "100%", paddingHorizontal: "3%" },
      ]}>
      <View
        style={{
          width: "100%",
          height: _chatExpired ? "68%" : "88%",
          marginTop: 4,
          marginBottom: 5,
        }}>
        <ScrollView
          ref={scrollViewRef}
          onContentSizeChange={() =>
            scrollViewRef.current.scrollToEnd({ animated: true })
          }>
          {!_chatStarted && (
            <Image
              style={LrChatScreenStyle.icChatWaitStyle}
              source={icons.icChatWait}
              resizeMode={"contain"}
            />
          )}

          <View
            key={144}
            style={[
              LrChatScreenStyle.msgStyle,
              " item.sender" == _userId
                ? LrChatScreenStyle.myMsg
                : {
                    backgroundColor: "#F5B70033",
                    maxWidth: "100%",
                    width: "100%",
                    position: "relative",
                    top: 0,
                  },
            ]}>
            <Text style={LrChatScreenStyle.msgWarningTextStyle}>
              <Image
                style={LrChatScreenStyle.msgWarningIconStyle}
                source={icons.icWarning}
                resizeMode={"contain"}
              />
              This chat is completely safe & secure to open up
            </Text>
          </View>

          {(history || _chatStarted) &&
            _messages.map((item, index) => {
              switch (item.type) {
                case "system":
                  if (
                    item.sender == item.receiver &&
                    item.sender == _userId
                  )
                    return (
                      <>
                        {dateMsgString(item, index)}
                        <View
                          key={index}
                          style={[
                            LrChatScreenStyle.msgStyle,
                            " item.sender" == _userId
                              ? LrChatScreenStyle.myMsg
                              : {
                                  backgroundColor: "#EF425533",
                                  maxWidth: "100%",
                                  width: "100%",

                                  alignSelf: "center",
                                  borderRadius: 7,
                                  padding: 12,
                                  alignItems: "center",
                                },
                          ]}>
                          <Text
                            style={LrChatScreenStyle.msgWarningTextStyle}>
                            {item.text}
                          </Text>
                        </View>
                      </>
                    );
                  break;
                default:
                  return (
                    <>
                      {dateMsgString(item, index)}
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
                            item.sender == _userId
                              ? { color: "white" }
                              : {},
                          ]}>
                          {item.text}
                        </Text>
                        <Text style={LrChatScreenStyle.msgTimeStyle}>
                          {parseTimeStamp(item.time, "time")}
                        </Text>
                      </View>
                    </>
                  );
              }
            })}
        </ScrollView>
      </View>
    </View>
    {optionals()}
    {expiresSoon()}
    {popupUI()}
    {_walletModelVisibile == true && _chat ? (
      <UserProfileView
        listenerDetails={_chat?.listener}
        OnclickClose={OnClickClose}
        viewProfileFlag={0}
      />
    ) : null}
  </View>
  )
};

export default ListenerChatScreen;
