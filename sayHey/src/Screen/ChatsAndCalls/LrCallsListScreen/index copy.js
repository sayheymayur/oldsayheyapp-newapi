import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
  View,
  Text,
  FlatList,
  AsyncStorage,
  TouchableOpacity,
  RefreshControl,
} from 'react-native';
import { useNavigation, useIsFocused } from '@react-navigation/native';
import axios from 'axios';

import UserProfileView from '../../../component/common/UserProfileView';
import ChatCallsList from '../ChatCallsList';
import LrCustomButton from '../../../component/Button/LrCustomButton';
import Loader from '../../../component/common/Loader';
import { OnVoiceCall } from '../../../utils/functions';

import FastImage from 'react-native-fast-image';

import ApiUrl from '../../../services/ApiUrl';

import LrFlatlistStyle from '../../../style/LrFlatlistStyle';
import {
  logo,
  commonText,
  screenName,
  colorName,
  icons,
  fontSize,
} from '../../../theme';
import styles from '../style';
import LrChatBookStyle from './style';

import { db } from '../../../../firebase';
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

  const [_walletModelVisibile, _setWalletModelVisibile] = useState(false);

  const [_listnerDetails, _setListnerDetails] = useState(null);

  const [_sessionId, _setSessionId] = useState(null);
  const [_viewListener, _setViewListener] = useState(null);

  const [refreshing, setRefreshing] = useState(false);
  const isMounted = useRef(true);

  const [_lowPrice, _setLowPrice] = useState(lowPrice);
  const [_onGoing, _setOnGoing] = useState(null);

  const [_highPrice, _setHighPrice] = useState(highPrice);
  const [_selectLanguage, _setSelectLanguage] = useState(selectLanguage);

  useEffect(() => {
    if (isFocused) {
      GetLocalData();
    }

    return () => {
      isMounted.current = false;
    };
  }, [isFocused, lowPrice, highPrice, selectLanguage]);

  async function getCurrentChat() {
    let currentChat = await AsyncStorage.getItem('currentChat');
    console.log('CURRENT CHAT 1: ' + JSON.stringify(currentChat));

    if (currentChat == `"null"`) currentChat = null;
    if (currentChat) {
      let chat = JSON.parse(currentChat);
      if (!_onGoing) return _setOnGoing(chat);
      if (_onGoing == null) return;
      if (chat.id != _onGoing.id) _setOnGoing(chat);

      if (chat.startedAt) {
        let expireAt = chat.startedAt + 5 * 60 * 1000;
        let now = Date.now();
        console.log(expireAt < now);
        if (expireAt <= now) {
          _setOnGoing(null);
          _setViewListener(null);
          AsyncStorage.setItem('currentChat', 'null');
          return;
        }
        setTimeout(() => {
          AsyncStorage.setItem('currentChat', 'null');
          _setOnGoing(null);
        }, Date.now() + 1 * 60 * 1000 - chat.startedAt);
      } else {
        _setOnGoing(null);
        AsyncStorage.setItem('currentChat', 'null');
      }
    }
  }
  useEffect(() => {
    try {
      getCurrentChat();
    } catch (e) {
      console.log(e);
    }
    // const intervalId = setInterval(() => {
    //   GetLocalData();
    // }, 30000); // 30 seconds
    // return () => clearInterval(intervalId); // Cleanup the interval on component unmount
  }, [isFocused]);

  // ================================== GetLocalData Function ==================================
  // get user Local Data function

  const GetLocalData = async _rechargeAmount => {
    try {
      GetActiveListenerListApiCall(await AsyncStorage.getItem('accessToken'));

      _setUserToken(await AsyncStorage.getItem('accessToken'));
      _setUserId(parseInt(await AsyncStorage.getItem('mobileNumber'), 10));

      // OnVoiceCall(
      //   await AsyncStorage.getItem('mobileNumber'),
      //   await AsyncStorage.getItem('username'),
      //   props,
      // );
    } catch (e) {
      // error reading value
    }
  };

  // ================================== Get Active ListenerList Function ==================================

  //  Get Active Listner List Api call Function
  const GetActiveListenerListApiCall = _userToken => {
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

    console.log('TEST');
    navigation.navigate(screenName.ListenerBookScreen, {
      listenerDetails: item,
      sessionId: _sessionId,
      userToken: _userToken,
    });
  };
  const OnClickClose = () => {
    _setUserProfileVisibile(false);
    _setWalletModelVisibile(false);
  };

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
        console.log(_viewListener);

        if (response.data.success == true) {
          // console.log(response.data);
          console.log(_viewListener);
          if (_viewListener.userRate * 10 <= response.data.data.amount) {
            BookListernerApiCall(item);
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

  console.log(_walletModelVisibile);
  // ================================== Listener Session Book Function ==================================
  // Listener Session Book Api call Function
  const BookListernerApiCall = item => {
    _setLoadingVisible(true);
    //_setReqUiFlag(2);
    const params = {};
    console.log('ITEM ' + JSON.stringify(item));
    axios
      .post(
        `https://sayhey.co.in/api/sayhey/RequestListenerSession?listenerId=${item.userId}&RequestType=2`,
        params,
        {
          headers: {
            'content-type': 'application/json',
            Authorization: `Bearer ${_userToken}`,
          },
        },
      )
      .then(async response => {
        console.log(response.data);

        if (response.data.success == true) {
          _setSessionId(response.data.data);

          _setLoadingVisible(false);

          AsyncStorage.setItem('sessionId', response.data.data);
          // Save local listener details Object
          AsyncStorage.setItem('listnerDetailsObject', JSON.stringify(item));
          startChat();
        } else if (response.data.success == false) {
          // alert('Listener is not available at the Moment');
          alert(response.data.message);
          _setLoadingVisible(false);
        }
      })
      .catch(error => {
        console.log('Call seassion true----', error);
        // console.log(e);

        //OnClickCloseCallRequest();
        _setLoadingVisible(false);
      });
  };

  // ================================== OnClick Call Start Function ==================================

  const OnClickCallStart = item => {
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
    console.log('test');
  };

  const OnClickChatStart = async item => {
    // _setListnerDetails(item);
    //  _setViewListener(item);
    GetUserWalletApiCall(_viewListener);
    // GetUserWalletApiCall(item.userRate * 10, item.userId);
  };

  const startChat = async () => {
    console.log('TEST');
    try {
      const docRef = doc(db, 'users', _viewListener.userId.toString());
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        console.log('MY DATA : ' + JSON.stringify(docSnap.data()));
        axios
          .post('https://sayhey-api.vercel.app/newchat', {
            headers: {
              'content-type': 'application/json',
              Authorization: `Bearer ${_userToken}`,
            },
            body: JSON.stringify({
              from: '',
              token: docSnap.data().fcmToken,
            }),
          })
          .then(() => {
            console.log('request successful');
          })
          .catch(e => {
            console.log('API ERROR : ' + e);
          });
      }
    } catch (e) {
      console.log(e);
    }

    AsyncStorage.getItem('currentChat').then(chat => {
      chat = JSON.parse(chat);
      if (chat == 'null') chat = false;
      console.log('SEND CHAT : ' + JSON.stringify(chat ? chat : _viewListener));
      AsyncStorage.setItem(
        'currentChat',
        JSON.stringify(chat ? chat : _viewListener),
      );

      navigation.navigate(screenName.ListenerChatScreen, {
        listenerDetails: chat ? chat : _viewListener,
        sessionId: _sessionId,
        userToken: _userToken,
      });
    });
  };

  // ================================== OnClick Cancel Call Request Function ==================================

  const OnClickCancelCallRequest = () => {
    _setLoadingVisible(true);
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
          _setSessionId(null);
          _setOnGoing(null);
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

  const bookListenerPopup = (listenerData, sessionId) => {
    console.log(_onGoing);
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
                flexDirection: 'row',
                alignItems: 'center',
                marginTop: '1%',
              }}>
              <Text
                style={[LrChatBookStyle.userNameTextStyle, { maxWidth: '85%' }]}
                numberOfLines={1}
                ellipsizeMode="tail">
                {listenerData.fullName}
              </Text>
              <FastImage
                style={LrChatBookStyle.icBlueTickStyle}
                source={icons.icVerifiedTick}
                resizeMode={FastImage.resizeMode.contain}
              />
            </View>

            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Text
                style={LrChatBookStyle.languageTextStyle}
                numberOfLines={1}
                ellipsizeMode="tail">
                {listenerData.languageKnown}
              </Text>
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
                ₹ {listenerData.userRate} / min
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
            style={LrChatBookStyle.bookBtn}>
            <Text style={{ fontSize: 16, fontWeight: '700', color: '#2E1730' }}>
              {' '}
              Send Message{' '}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[LrChatBookStyle.bookBtn, { backgroundColor: '#2E1730' }]}>
            <Text style={{ fontSize: 16, fontWeight: '700', color: 'white' }}>
              {' '}
              Start Call{' '}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  return (
    <View style={LrFlatlistStyle.mainViewStyle}>
      {/* FlatList UI View */}
      <View style={[LrFlatlistStyle.flViewStyle, { marginBottom: 0 }]}>
        {_sessionId != null ? (
          <View style={styles.btnViewStyle}>
            <LrCustomButton
              title={'Cancel Chat Request'}
              Onclick={OnClickCancelCallRequest}
            />
          </View>
        ) : null}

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
            />
          )}
          keyExtractor={(item, index) => index.toString()}
          showsVerticalScrollIndicator={false}
          style={{ paddingHorizontal: '3%' }}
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
        {_viewListener ? bookListenerPopup(_viewListener, _sessionId) : false}

        {_onGoing ? (
          <ChatCallsList
            listenerData={_onGoing ? _onGoing : _viewListener}
            onPress={() =>
              OnClickViewProfile(_onGoing ? _onGoing : _viewListener)
            }
            OnClickStart={() => startChat(_onGoing ? _onGoing : _viewListener)}
            invitees={_activeCallsList}
            btnVisible={1}
            sessionId={_sessionId}
            highlight={true}
          />
        ) : (
          false
        )}
      </View>
      {_walletModelVisibile == true ? (
        <UserProfileView
          listenerDetails={_listnerDetails}
          OnclickClose={OnClickClose}
          viewProfileFlag={0}
        />
      ) : null}
    </View>
  );
};

export default LrCallsListScreen;
