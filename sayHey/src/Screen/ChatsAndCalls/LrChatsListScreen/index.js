import React, { useState, useEffect, useCallback, useRef } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  RefreshControl,
  Alert,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useNavigation, useIsFocused } from "@react-navigation/native";
import axios from "axios";

import UserProfileView from "../../../component/common/UserProfileView";
import ChatCallsList from "../ChatCallsList";
import LrCustomButton from "../../../component/Button/LrCustomButton";
import Loader from "../../../component/common/Loader";

import FastImage from "react-native-fast-image";

import ApiUrl from "../../../services/ApiUrl";

import LrFlatlistStyle from "../../../style/LrFlatlistStyle";
import {
  logo,
  commonText,
  screenName,
  colorName,
  icons,
  fontSize,
} from "../../../theme";
import styles from "../style";
import LrChatBookStyle from "./style";

import { db } from "../../../../firebase";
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
import { getUser } from "../../../../utils/user";
import { Chat } from "../../ListenerChatScreen/chathandler";
import { getTargetFcmToken } from "../../../../utils/firestore";
import LrChatScreenStyle from "../../../style/LrChatScreenStyle";
import CustomBanner from "../../../component/CustomBanner";
import appsFlyer from "react-native-appsflyer";
import { appsFlyerLogEvent } from "../../../services/AppsFlyerConfig";

const LrChatsListScreen = props => {
  const { lowPrice, highPrice, selectLanguage } = props;

  const navigation = useNavigation();
  const isFocused = useIsFocused();
  const [_userToken, _setUserToken] = useState("");
  const [_activeCallsList, _setActiveCallsList] = useState([]);
  const [_userProfiledata, _setUserProfiledata] = useState(null);
  const [_userProfileVisibile, _setUserProfileVisibile] = useState(false);
  const [_loadingVisible, _setLoadingVisible] = useState(false);
  const [_userId, _setUserId] = useState();

  const [_walletModelVisibile, _setWalletModelVisibile] = useState(null);

  const [_listnerDetails, _setListnerDetails] = useState(null);

  const [_sessionId, _setSessionId] = useState(null);
  const [_viewListener, _setViewListener] = useState(null);

  const [_remoteConfig, _setRemoteConfig] = useState(null);

  const [refreshing, setRefreshing] = useState(false);
  const isMounted = useRef(true);

  const [_lowPrice, _setLowPrice] = useState(lowPrice);
  const [_onGoing, _setOnGoing] = useState(null);
  const [_declined, _setDeclined] = useState(false);

  const [_highPrice, _setHighPrice] = useState(highPrice);
  const [_selectLanguage, _setSelectLanguage] = useState(selectLanguage);

  const [_chat, _setChat] = useState(null);

  const [_isChatSession, _setIsChatSession] = useState(false);

  useEffect(() => {
    if (_chat) return;
    _setLoadingVisible(true);
    if (_onGoing) _setViewListener(null);
    AsyncStorage.getItem("currentchat").then(val => {
      console.log("MY VAL 1 : " + val);

      val = JSON.parse(val);
      if (val == null) {
        _setOnGoing(null);
        _setChat(null);
        return _setLoadingVisible(false);
      }
      if (!val.user || !val.listener || !val.id)
        return _setLoadingVisible(false);
      if (_chat && _chat.ended) {
        _setOnGoing(false);
        _setLoadingVisible(false);
        return _setChat(null);
      }
      if (val.ended) {
        _setOnGoing(false);
        _setLoadingVisible(false);
        AsyncStorage.setItem("currentchat", "null");
        return _setChat(null);
      }
      //  if (_chat) _setOnGoing(_chat.listener);
      let chat = new Chat(val, false);
      if (!val.id) AsyncStorage.setItem("currentchat", "null");
      if (chat.hasExpired()) {
        console.log("106 ENDING THE CHAT");
        chat.end().catch(e => {
          Alert.alert(
            "Error",
            e.message + ", please retry again.",
            [{ text: "OK", onPress: () => null }],
            { cancelable: false }
          );
        });
        //delete chat;
        chat = null;
        console.log("After");
        console.log(val);
        _setLoadingVisible(false);
        return;
      }
      _setChat(chat);
      _setOnGoing(chat.listener);

      // _chat.__load__();
      _setLoadingVisible(false);
    });
    getUser();
  }, [_chat, _onGoing]);

  useEffect(() => {
    if (isFocused) {
      GetLocalData();
    }

    //console.log(_chat);
    return () => {
      isMounted.current = false;
    };
  }, [isFocused, lowPrice, highPrice, selectLanguage]);

  const initChat = async () => {
    _setLoadingVisible(true);

    let user = JSON.parse(await AsyncStorage.getItem("userdetails"));
    if (_chat) {
      if (!_chat.ended) _chat.update();
      _chat.destroyTimers();
      console.log(
        "[LrChatsListScreen] Attempted to re-create chat while already having one"
      );

      console.log(user);

      navigation.navigate(screenName.ListenerChatScreen, {
        listenerDetails: _chat.listener ? _chat.listener : _viewListener,
        sessionId: _sessionId,
        userToken: _userToken,
        user: user,
      });
      _setLoadingVisible(false);

      return;
    }
    navigation.navigate(screenName.ListenerChatScreen, {
      listenerDetails: _viewListener,
      sessionId: _sessionId,
      userToken: _userToken,
      user: user,
    });
    _setLoadingVisible(false);
    _setOnGoing(_viewListener);
  };

  const listenRequestUpdate = chat => {
    // if (!_userId) return console.log(' USER ID NOT FOUND');
    if (chat == null) return console.log(" _CHAT NOT FOUND");
    // if (_onGoing == null) return console.log('CHAT NOT GOING ON');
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

            if (
              msg.status == "expired" ||
              msg.status == "ended" ||
              msg.status == "canceled"
            ) {
              console.log("CHAT EXPIRED 299");

              if (!chat.expired && _onGoing) {
                console.log("CHAT EXPIRED 302");
                console.log(chat.key);

                if (chat && !chat.ended) _setChat(null);
                _setOnGoing(null);
              }
            }

            if (msg.status == "declined") {
              console.log("CHAT DECLINED ");

              if (!chat.expired || !chat.started) {
                console.log("CHAT DECLINED 321");

                if (chat && !chat.started) {
                  chat.destroy();
                  _setDeclined(true);
                  AsyncStorage.setItem("sessionId", "null");
                  _setSessionId(null);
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

  // Temporary Fix
  const resolvePreviousRequestIssue = async () => {
    if (_sessionId) return;
    let response = {};
    try {
      response = await axios.get(
        ApiUrl.BaseUrl + `sayhey/GetActiveUserSession`,
        {
          headers: {
            "content-type": "application/json",
            Authorization: `Bearer ${_userToken}`,
          },
        }
      );
    } catch (e) {
      console.log("GetActiveSession Request failed");
      console.log(e);
      return;
    }
    console.log("testt");
    console.log(response.data);

    if (response.data.success == true) {
      let sessionId = response.data.data.sessionId;
      console.log(sessionId);
      if (_sessionId == sessionId) return;
      if (response.data.data.startDateTime == null) {
        let response2 = {};
        try {
          response2 = await axios.post(
            `${ApiUrl.BaseUrl}sayhey/RequestListenerSessionCancel?sessionId=${sessionId}`,
            {},
            {
              headers: {
                "content-type": "application/json",
                Authorization: `Bearer ${_userToken}`,
              },
            }
          );
        } catch (e) {
          console.log("CancelSession Request failed");

          console.log(e);
          return;
        }
        console.log(response2);
        if (response2.success == true) {
          _setSessionId(null);
          AsyncStorage.setItem("sessionId", response2.data.data);
          console.log("RESOLVED PREVIOUS REQUEST");
          return true;
        } else if (response2.success == false) {
          // alert('Listener is not available at the Moment');
          console.log("Could not cancel invalid chat session id");
        }
      } else {
        console.log("Corrupted Session Started");
        let response3 = {};
        try {
          console.log(response.data.data.startDateTime);
          response3 = await axios.post(
            `${ApiUrl.BaseUrl}sayhey/UserChatSession`,
            {
              SessionId: sessionId,
              SessionTime: response.data.data.startDateTime,
              SessionType: 2,
              EndSession: true,
            },
            {
              headers: {
                "content-type": "application/json",
                Authorization: `Bearer ${_userToken}`,
              },
            }
          );
        } catch (e) {
          console.log("EndSession Request failed");

          console.log(e);
          return;
        }

        if (response3.data.success == true) {
          console.log("Session Ended : " + JSON.stringify(response3.data));
          // AppsFlyerTracking
          appsFlyerLogEvent({ eventName: "ChatSessionEnded" });
          return true;
        } else {
          console.log(
            "Session failed to end  :\n" + JSON.stringify(response3.data)
          );
        }
      }
    }
  };
  // ================================== GetLocalData Function ==================================
  // get user Local Data function

  const GetLocalData = async _rechargeAmount => {
    try {
      GetActiveListenerListApiCall(await AsyncStorage.getItem("accessToken"));
      let config = await AsyncStorage.getItem("remoteconfig");
      _setRemoteConfig(JSON.parse(config));

      _setUserToken(await AsyncStorage.getItem("accessToken"));
      _setUserId(parseInt(await AsyncStorage.getItem("mobileNumber"), 10));
      console.log(`[SESSION ID LS] : ${_sessionId}`);
      AsyncStorage.getItem("currentchat").then(val => {
        console.log("MY VAL 2 : " + val);

        val = JSON.parse(val);
        if (!val || val == null) {
          console.log("CONDITION TRUEWE");
          _setOnGoing(false);
          _setChat(null);
          AsyncStorage.setItem("currentchat", "null");
          resolvePreviousRequestIssue();

          return;
        }
        console.log("PARR");
        if (!val.user || !val.listener || !val.id)
          return _setLoadingVisible(false);
        if (val.timer) clearInterval(val.timer);
        if (val.waitingTimer) clearInterval(val.waitingTimer);

        let chat = new Chat(val, false);
        chat.update();
        if (chat.hasExpired() || chat.ended) {
          //  chat.end();
          _setOnGoing(false);
          _setChat(null);
          //delete chat;
          console.log("After");
          console.log(val);
          _setLoadingVisible(false);
          resolvePreviousRequestIssue();

          return;
        }
        _setChat(chat);
        _setOnGoing(chat.listener);

        chat.__load__();
        _setLoadingVisible(false);

        listenRequestUpdate(chat);
      });

      resolvePreviousRequestIssue();
    } catch (e) {
      // error reading value
    }
  };

  // ================================== Get Active ListenerList Function ==================================

  //  Get Active Listner List Api call Function
  const GetActiveListenerListApiCall = _userToken => {
    _setLoadingVisible(true);

    _setIsChatSession(false);
    axios
      .get(
        ApiUrl.GetActiveListenerList +
          `?lanId=${selectLanguage}&minValue=${lowPrice}&maxValue=${highPrice}`,
        {
          headers: {
            "content-type": "application/json",
            Authorization: `Bearer ${_userToken}`,
          },
        }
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

          if (response.data.message != "success") {
            console.log(
              "IMPORTANT SESSION ID : " + JSON.stringify(response.data.message)
            );
            _setSessionId(response.data.message);

            let chat = await AsyncStorage.getItem("currentchat");

            let chatObj = JSON.parse(chat);

            console.log("CHAT OBJJJ \n" + chatObj);
            if (chatObj != null) _setIsChatSession(true);
            //if (!_chat && _sessionId) _setSessionId(null);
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

  let closeOnGoing = () => {
    _setOnGoing(null);
    _setDeclined(false);
    _setChat(false);
  };
  // ================================== OnClick View Profile Function ==================================

  const OnClickViewProfile = item => {
    // _setUserProfileVisibile(true);
    // _setUserProfiledata(item);

    console.log("TEST");
    navigation.navigate(screenName.ListenerBookScreen, {
      listenerDetails: item,
      sessionId: _sessionId,
      userToken: _userToken,
      OnClickChatStart: OnClickChatStart,
    });
  };
  const OnClickClose = () => {
    _setUserProfileVisibile(false);
    _setWalletModelVisibile(null);
    // console.log(
    //   'VIEW LISTENER AFTER POPUP CLOSE ' + Object.keys(_viewListener),
    // );
    //_setViewListener(null);
  };

  const GetUserWalletApiCall = (item, userId) => {
    // _setLoadingVisible(true);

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
          console.log(_viewListener);
          if (_viewListener.userRate * 10 <= response.data.data.amount) {
            initChat().then(() => {
              _setLoadingVisible(false);
            });
          } else {
            _setLoadingVisible(false);
            // if (_walletModelVisibile) _setWalletModelVisibile(false);
            _setWalletModelVisibile(_viewListener);
            console.log(_walletModelVisibile);
            console.log(_viewListener);
            _;
            //   OnClickCloseCallRequest();
          }
        }
      })
      .catch(error => {
        _setLoadingVisible(false);
      });
  };

  //console.log(_walletModelVisibile);
  // ================================== Listener Session Book Function ==================================
  // Listener Session Book Api call Function

  // ================================== OnClick Call Start Function ==================================

  const OnClickCallStart = item => {
    // AppsFlyerTracking
    appsFlyerLogEvent({ eventName: "ListenerProfileClickedAtChatPage" });

    /*
    navigation.navigate(screenName.ListenerBookScreen, {
      listenerDetails: item,
      sessionId: _sessionId,
    });
    */
    _setViewListener(item);
    // GetUserWalletApiCall(item.userRate * 10, item.userId);
  };

  const OnClickStart = () => {
    console.log("test");
  };

  const OnClickChatStart = async item => {
    // _setListnerDetails(item);
    //  _setViewListener(item);
    _setViewListener(item);
    GetUserWalletApiCall(item ? item : _viewListener);
    // GetUserWalletApiCall(item.userRate * 10, item.userId);
  };

  // ================================== OnClick Cancel Call Request Function ==================================

  const OnClickCancelCallRequest = () => {
    _setLoadingVisible(true);
    if (!_sessionId) return;
    axios
      .post(
        `${ApiUrl.BaseUrl}sayhey/RequestListenerSessionCancel?sessionId=${_sessionId}`,
        {},
        {
          headers: {
            "content-type": "application/json",
            Authorization: `Bearer ${_userToken}`,
          },
        }
      )
      .then(response => {
        if (response.data.success == true) {
          AsyncStorage.setItem("sessionId", "null");
          console.log("TESTt");
          console.log("CHAT " + _chat);
          try {
            _setOnGoing(null);

            if (_chat) _chat.cancel();
            AsyncStorage.setItem("currentchat", "null");
            _setChat(null);
          } catch (e) {
            console.log(e);
          }
          _setLoadingVisible(false);
          _setSessionId(null);
          _setOnGoing(null);
          _setViewListener(null);

          //console.log(response.data);
        } else {
          // alert('Listener is not available at the Moment');
          console.log(response.data);
          _setSessionId(null);
          _setLoadingVisible(false);
          _setOnGoing(null);
        }
      })
      .catch(error => {
        console.log(error);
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

  const bookListenerPopup = (listenerData, sessionId) => {
    console.log("Test : " + JSON.stringify(_onGoing));
    if (_onGoing) return;
    setTimeout(() => {
      _setViewListener(null);
    }, 30 * 1000);
    const userRatingList = [];
    const emptyRatingList = [];
    return (
      <View style={LrChatBookStyle.mainViewStyle}>
        <View
          style={LrChatBookStyle.flMainViewStyle}
          onPress={() => {
            OnClickStart();
          }}>
          {/* <View style={LrChatBookStyle.imgUserStyle} /> */}
          <FastImage
            style={LrChatBookStyle.imgUserStyle}
            source={{
              uri: listenerData?.profilePhoto,
              priority: FastImage.priority.high,
              cache: FastImage.cacheControl.immutable,
            }}
            resizeMode={FastImage.resizeMode.cover}
          />

          <View style={[LrChatBookStyle.userNameViewStyle]}>
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                marginTop: "1%",
              }}>
              <Text
                style={[LrChatBookStyle.userNameTextStyle, { maxWidth: "85%" }]}
                numberOfLines={1}
                ellipsizeMode="tail">
                {listenerData?.fullName}
              </Text>
              <FastImage
                style={LrChatBookStyle.icBlueTickStyle}
                source={icons.icVerifiedTick}
                resizeMode={FastImage.resizeMode.contain}
              />
            </View>

            <View style={{ flexDirection: "row", alignItems: "center" }}>
              <Text
                style={LrChatBookStyle.languageTextStyle}
                numberOfLines={1}
                ellipsizeMode="tail">
                {listenerData.languageKnown}
              </Text>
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
                }}>
                {/* <Text
                style={[
                  LrChatBookStyle.userNameTextStyle,
                  { paddingRight: '3%' },
                ]}
                numberOfLines={1}
                ellipsizeMode="tail">
                {listenerData.userRating}
              </Text> */}

                {userRatingList.map((ratingValue, index) => {
                  return (
                    <FastImage
                      style={LrChatBookStyle.icStarStyle}
                      source={icons.icStarFill}
                      resizeMode={FastImage.resizeMode.contain}
                      key={index}
                    />
                  );
                })}
                {emptyRatingList.map((ratingValue, index) => {
                  return (
                    <FastImage
                      style={LrChatBookStyle.icStarStyle}
                      source={icons.icStarUnFill}
                      resizeMode={FastImage.resizeMode.contain}
                      key={index}
                    />
                  );
                })}
              </View>
              {/* 
          <Text
            style={[
              LrChatBookStyle.languageTextStyle,
              {
                fontWeight: '700',
                textDecorationLine: 'line-through',
              },
            ]}
            numberOfLines={1}
            ellipsizeMode="tail">
            ₹10/min
          </Text>
          <Text
            style={[
              LrChatBookStyle.languageTextStyle,
              {
                marginLeft: '4%',
                color: colorName.perColor,
                fontWeight: '700',
              },
            ]}
            numberOfLines={1}
            ellipsizeMode="tail">
            {listenerData.discount}%
          </Text> */}
            </View>
          </View>

          {/* {listenerData.availStatus == 1 || listenerData.availStatus == 3
          ? ActiveButtonUI()
          : InActiveButtonUI()} */}

          {
            <TouchableOpacity
              style={LrChatBookStyle.payTouchableStyle}
              activeOpacity={0.7}
              onPress={() => {
                OnClickStart;
              }}>
              <Text
                style={LrChatBookStyle.payTextStyle}
                numberOfLines={1}
                ellipsizeMode="tail">
                ₹{" "}
                {listenerData.userChatRate
                  ? listenerData.userChatRate
                  : listenerData.userRate}{" "}
                / min
              </Text>
            </TouchableOpacity>
          }
        </View>
        <View>
          <Text style={[LrChatBookStyle.languageTextStyle, { fontSize: 13 }]}>
            {listenerData.bio}
          </Text>
        </View>
        <View style={LrChatBookStyle.btnGroupStyle}>
          <TouchableOpacity
            onPress={OnClickChatStart}
            style={[LrChatBookStyle.bookBtn, { backgroundColor: "#2E1730" }]}>
            <Text style={{ fontSize: 16, fontWeight: "700", color: "white" }}>
              {" "}
              Send Message{" "}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };
  if (_loadingVisible == true)
    return (
      <View>
        <Loader />
      </View>
    );
  return (
    <View
      style={[
        LrFlatlistStyle.mainViewStyle,
        { marginBottom: 0, height: "100%" },
      ]}>
      {/* FlatList UI View */}
      <View
        style={[
          LrFlatlistStyle.flViewStyle,
          { marginBottom: 0, height: "100%" },
        ]}>
        {_sessionId != null ? (
          _isChatSession ? (
            <View style={styles.btnViewStyle}>
              <LrCustomButton
                title={"Cancel Chat Request"}
                Onclick={OnClickCancelCallRequest}
              />
            </View>
          ) : (
            <View style={[styles.btnViewStyle, { marginTop: 20 }]}>
              <Text style={{ color: "black", fontWeight: "bold" }}>
                Please note : There is a pending call request!
              </Text>
            </View>
          )
        ) : null}

        <CustomBanner></CustomBanner>

        <FlatList
          data={_activeCallsList}
          legacyImplementation={false}
          renderItem={({ item }) => (
            <ChatCallsList
              listenerData={item}
              onPress={() => OnClickViewProfile(item)}
              OnClickProfileView={() => OnClickViewProfile(item)}
              OnClickStart={() => OnClickCallStart(item)}
              invitees={_activeCallsList}
              btnVisible={1}
              sessionId={_sessionId}
              price={item?.userChatRate ? item?.userChatRate : null}
            />
          )}
          keyExtractor={(item, index) => index.toString()}
          showsVerticalScrollIndicator={false}
          style={{ paddingHorizontal: "3%" }}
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
            OnClickChatStart={initChat}
          />
        ) : null}
        {_viewListener?.fullName
          ? bookListenerPopup(_viewListener, _sessionId)
          : false}

        {_onGoing ? (
          <ChatCallsList
            listenerData={_onGoing}
            onPress={() => OnClickViewProfile(_onGoing)}
            OnClickStart={() => initChat(_onGoing)}
            OnClickClose={() => closeOnGoing(_onGoing)}
            invitees={_activeCallsList}
            btnVisible={1}
            sessionId={_sessionId}
            highlight={true}
            highlightMsg={_declined ? "Declined" : false}
            price={_onGoing?.userChatRate ? _onGoing?.userChatRate : null}
          />
        ) : (
          false
        )}
      </View>
      {_walletModelVisibile ? (
        <UserProfileView
          listenerDetails={_walletModelVisibile}
          OnclickClose={OnClickClose}
          viewProfileFlag={2}
        />
      ) : null}
    </View>
  );
};

export default LrChatsListScreen;
