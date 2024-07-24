import React, { useState, useEffect } from 'react';
import {
  View,
  Image,
  TouchableOpacity,
  Text,
  SafeAreaView,
  Dimensions,
  BackHandler,
  AsyncStorage,
} from 'react-native';
import axios from 'axios';

import FastImage from 'react-native-fast-image';
import Pinchable from 'react-native-pinchable';
import BackgroundTimer from 'react-native-background-timer';

import { ApiUrl, AsynstorageKey } from '../../services';
import styles from './style';
import LrCommonStyle from '../../style/LrCommonStyle';
import LrCustomButton from '../../component/Button/LrCustomButton';

import { useNavigation, useIsFocused } from '@react-navigation/native';

import UserProfileView from '../../component/common/UserProfileView';
import CallRequestModel from '../../component/common/CallRequestModel';
import {
  logo,
  commonText,
  screenName,
  colorName,
  icons,
  fontSize,
} from '../../theme';

import LrChatBookStyle from '../ChatsAndCalls/LrCallsListScreen/style';
import { Chat } from '../ListenerChatScreen/chathandler';

const screenWidth = Dimensions.get('screen').width;

const SECONDS_COUNT = 300;

const ListenerBookScreen = props => {
  const [_userToken, _setUserToken] = useState('');
  const [_loadingVisible, _setLoadingVisible] = useState(false);
  const [_listnerDetails, _setListnerDetails] = useState(null);
  const [_toListenerId, _setToListenerId] = useState('');

  const [_walletModelVisibile, _setWalletModelVisibile] = useState(false);
  const [_callReqVisibile, _setCallReqVisibile] = useState(false);
  const [_reqUiFlag, _setReqUiFlag] = useState(0);
  const [_sessionId, _setSessionId] = useState('');
  const [_alreadyReq, _setAlreadyReq] = useState(false);

  const [_seconds, _setSeconds] = useState(null);
  const [_isRunning, _setIsRunning] = useState(false);
  const [_minuteSecond, _setMinuteSecond] = useState(null);

  const [_chat, _setChat] = useState(null);

  const [_rating, _setRating] = useState(0);

  const navigation = useNavigation();
  const isFocused = useIsFocused();

  const { OnClickChatStart } = props;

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

  useEffect(() => {
    // if (_seconds) {
    //   BackgroundTimer.start();
    // } else {
    //   BackgroundTimer.stop();
    // }

    let interval;

    if (_isRunning && _seconds > 0) {
      interval = BackgroundTimer.setInterval(() => {
        _setSeconds(prevSeconds => prevSeconds - 1);
        secondsToMinutes(_seconds);
      }, 1000);
    }
    if (_seconds === 0) {
      OnClickCancelCallRequest();
    }

    return () => {
      BackgroundTimer.clearInterval(interval);
      // BackgroundTimer.stop();
    };
  }, [_isRunning, _seconds]);

  const startTimer = () => {
    setTimer(
      setInterval(() => {
        // Your code to update the timer
      }, 1000),
    );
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
      _setUserToken(await AsyncStorage.getItem('accessToken'));
      _setListnerDetails(listenerDetails);
      console.log('BOOK SCREEN : ' + listenerDetails);

      if (sessionId == null) {
        _setAlreadyReq(true);
      } else {
        _setAlreadyReq(false);
      }
      _setCallReqVisibile(false);
      _setToListenerId(listenerDetails.userId);
    } catch (e) {
      // error reading value
    }
  };

  // ================================== OnClick Call Start Function ==================================

  const OnClickCallStart = () => {
    _setCallReqVisibile(true);
  };

  // ================================== OnClick Wallet Model close Function ==================================

  const OnClickClose = () => {
    _setWalletModelVisibile(false);
  };

  // ================================== OnClick Send Call Request Function ==================================

  const OnClickSendCallRequest = () => {
    _setReqUiFlag(0);
    GetUserWalletApiCall(
      _listnerDetails?.userRate * 10,
      _listnerDetails?.userId,
    );
  };

  // ================================== Get User Wallet Balance Function ==================================
  // Get User Wallet Balance Api call Function
  const GetUserWalletApiCall = (walletBalance, userId) => {
    console.log('GetUserWalletApiCall');
    _setLoadingVisible(true);

    axios
      .get(ApiUrl.GetWalletBalance, {
        headers: {
          'content-type': 'application/json',
          Authorization: `Bearer ${_userToken}`,
        },
      })
      .then(async response => {
        if (response.data.success == true) {
          if (walletBalance <= response.data.data.amount) {
            BookListernerApiCall(userId);
          } else {
            _setWalletModelVisibile(true);
            OnClickCloseCallRequest();
          }

          _setLoadingVisible(false);
        }
      })
      .catch(error => {
        _setLoadingVisible(false);
      });
  };

  // ================================== Listener Session Book Function ==================================
  // Listener Session Book Api call Function
  const BookListernerApiCall = userId => {
    _setLoadingVisible(true);
    _setReqUiFlag(2);
    const params = {};

    axios
      .post(ApiUrl.BookListenerSession + userId, params, {
        headers: {
          'content-type': 'application/json',
          Authorization: `Bearer ${_userToken}`,
        },
      })
      .then(async response => {
        console.log('BookListernerApiCall', response?.data);

        if (response.data.success == true) {
          console.log('BookListernerApiCall True');

          _setSessionId(response.data.data);
          _setReqUiFlag(1);
          _setSeconds(SECONDS_COUNT);
          _setIsRunning(true);
          _setLoadingVisible(false);

          // OnClickCancelCallRequest()
          AsyncStorage.setItem(AsynstorageKey.sessionId, response.data.data);
          // Save local listener details Object
          AsyncStorage.setItem(
            AsynstorageKey.listnerDetailsObject,
            JSON.stringify(_listnerDetails),
          );
          // _setCallReqVisibile(false);
          // OnClickCloseCallRequest();
        } else if (response.data.success == false) {
          // alert('Listener is not available at the Moment');
          console.log('BookListernerApiCall_Response_Fail');

          alert(response.data.message);
          _setLoadingVisible(false);
        }
      })
      .catch(error => {
        console.log('Call seassion true----', error);

        OnClickCloseCallRequest();
        _setLoadingVisible(false);
      });
  };

  // ================================== OnClick Cancel Call Request Function ==================================

  const OnClickCancelCallRequest = () => {
    const params = {};
    axios
      .post(ApiUrl.CancelSessionRequest + _sessionId, params, {
        headers: {
          'content-type': 'application/json',
          Authorization: `Bearer ${_userToken}`,
        },
      })
      .then(async response => {
        if (response.data.success == true) {
          OnClickCloseCallRequest();
          _setReqUiFlag(0);
          _setSeconds(0);
          _setLoadingVisible(false);
        }
      })
      .catch(error => {
        // console.log('Call seassion true----', error);
        _setLoadingVisible(false);
      });
  };

  // ================================== OnClick Request Model close Function ==================================
  const OnClickCloseCallRequest = () => {
    _setCallReqVisibile(false);
  };

  const initChat = async () => {
    _setLoadingVisible(true);

    let user = JSON.parse(await AsyncStorage.getItem('userdetails'));
    if (_chat) {
      if (!_chat.ended) _chat.update();
      console.log(
        '[LrCallsListScreen] Attempted to re-create chat while already having one',
      );
      navigation.navigate(screenName.ListenerChatScreen, {
        listenerDetails: _chat.listener ? _chat.listener : _listnerDetails,
        sessionId: _sessionId,
        userToken: _userToken,
        user: user,
      });
    }

    let chat = new Chat(user, _userToken, _listnerDetails);
    chat
      .__init__()
      .then(a => {
        _setLoadingVisible(false);
        navigation.navigate(screenName.ListenerChatScreen, {
          listenerDetails: _listnerDetails,
          sessionId: _sessionId,
          userToken: _userToken,
        });
      })
      .catch(e => {
        console.log(e);
        _setLoadingVisible(false);
      });
  };

  // ================================== OnClick StartChat  ==================================
  const GetUserWalletApiCall = (item, userId) => {
    _setLoadingVisible(true);

    axios
      .get(ApiUrl.GetWalletBalance, {
        headers: {
          'content-type': 'application/json',
          Authorization: `Bearer ${_userToken}`,
        },
      })
      .then(async response => {
        //    console.log(_listnerDetails);

        if (response.data.success == true) {
          // console.log(response.data);
          console.log();
          if (_listnerDetails.userRate * 10 <= response.data.data.amount) {
            initChat();
          } else {
            if (_walletModelVisibile) _setWalletModelVisibile(false);
            _setWalletModelVisibile(true);
            console.log(_walletModelVisibile);
            //   OnClickCloseCallRequest();
          }

          _setLoadingVisible(false);
        }
      })
      .catch(error => {
        _setLoadingVisible(false);
      });
  };
  /*
  const OnClickChatStart = async item => {
    // _setListnerDetails(item);
    //  _setViewListener(item);
    GetUserWalletApiCall(_listnerDetails);
    // GetUserWalletApiCall(item.userRate * 10, item.userId);
  };
  */
  return (
    <SafeAreaView>
      <View style={[LrCommonStyle.mainViewStyle, LrCommonStyle.uIViewStyle]}>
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

          <Text style={styles.headerTextStyle}>
            {commonText.bookingListener}
          </Text>
        </View>

        <View
          style={[
            LrCommonStyle.roundUIViewStyle,
            { height: '90%', paddingHorizontal: '3%' },
          ]}>
          <View style={styles.imgViewStyle}>
            <Pinchable>
              <FastImage
                source={{
                  uri: _listnerDetails?.profilePhoto,
                  priority: FastImage.priority.high,
                }}
                style={styles.imgStyle}
                resizeMode={FastImage.resizeMode.cover}></FastImage>
            </Pinchable>
          </View>

          <View style={styles.starViewStyle}>
            {/* {_userRatingList.length > 0 &&
              _userRatingList.map((__ratingValue, index) => {
                return (
                  <TouchableOpacity
                    onPress={() => {
                      {
                        adduserRate(index + 1),
                          console.log('filll----', index + 1);
                      }
                    }}>
                    <FastImage
                      style={styles.icStarStyle}
                      source={icons.icStarFill}
                      resizeMode={FastImage.resizeMode.contain}
                    />
                  </TouchableOpacity>
                );
              })} */}

            {/* {_emptyRatingList.length > 0 &&
              _emptyRatingList.map((__ratingValue, index) => {
                return (
                  <TouchableOpacity
                    onPress={() => {
                      {
                        adduserRate(index + 1),
                          console.log('unfillll----', index + 1);
                      }
                    }}>
                    <FastImage
                      style={styles.icStarStyle}
                      source={icons.icStarUnFill}
                      resizeMode={FastImage.resizeMode.contain}
                    />
                  </TouchableOpacity>
                );
              })} */}
          </View>

          <View style={styles.detailsViewStyle}>
            <Text
              style={styles.nameTextStyle}
              numberOfLines={1}
              ellipsizeMode="tail">
              {_listnerDetails?.fullName}
            </Text>
            <Text
              style={styles.langTextStyle}
              numberOfLines={2}
              ellipsizeMode="tail">
              {_listnerDetails?.languageKnown}
            </Text>
            <Text
              style={[styles.langTextStyle, { marginTop: '3%' }]}
              numberOfLines={10}
              ellipsizeMode="tail">
              {_listnerDetails?.bio}
            </Text>
          </View>

          {_listnerDetails?.availStatus != 0 && _alreadyReq == true ? (
            _callReqVisibile == false ? (
              <View
                style={[
                  LrChatBookStyle.btnGroupStyle,
                  { position: 'absolute', bottom: 0 },
                ]}>
                <TouchableOpacity
                  onPress={OnClickChatStart}
                  style={[
                    LrChatBookStyle.bookBtn,
                    { backgroundColor: '#2E1730' },
                  ]}>
                  <Text
                    style={{ fontSize: 16, fontWeight: '700', color: 'white' }}>
                    {' '}
                    Send Message{' '}
                  </Text>
                </TouchableOpacity>
              </View>
            ) : null
          ) : null}

          {_walletModelVisibile == true ? (
            <UserProfileView
              listenerDetails={_listnerDetails}
              OnclickClose={OnClickClose}
              viewProfileFlag={0}
            />
          ) : null}

          {_callReqVisibile == true ? (
            <CallRequestModel
              listenerDetails={_listnerDetails}
              OnclickClose={OnClickCloseCallRequest}
              OnClickSendReq={OnClickSendCallRequest}
              OnClickCancelReq={OnClickCancelCallRequest}
              uiFlag={_reqUiFlag}
              timerSecond={_minuteSecond}
            />
          ) : null}
        </View>
      </View>
    </SafeAreaView>
  );
};

export default ListenerBookScreen;
