import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
  View,
  Text,
  FlatList,
  AsyncStorage,
  RefreshControl,
} from 'react-native';
import { useNavigation, useIsFocused } from '@react-navigation/native';
import axios from 'axios';

import UserProfileView from '../../../component/common/UserProfileView';
import ChatCallsList from '../ChatCallsList';
import LrCustomButton from '../../../component/Button/LrCustomButton';
import Loader from '../../../component/common/Loader';
import { OnVoiceCall } from '../../../utils/functions';

import ApiUrl from '../../../services/ApiUrl';

import LrFlatlistStyle from '../../../style/LrFlatlistStyle';
import { logo, commonText, screenName, colorName, icons } from '../../../theme';
import styles from '../style';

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

  useEffect(() => {
    if (isFocused) {
      GetLocalData();
    }

    return () => {
      isMounted.current = false;
    };
  }, [isFocused, lowPrice, highPrice, selectLanguage]);

  useEffect(() => {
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
  };
  const OnclickClose = () => {
    _setUserProfileVisibile(false);
  };

  // ================================== OnClick Call Start Function ==================================

  const OnClickCallStart = item => {
    navigation.navigate(screenName.ListenerBookScreen, {
      listenerDetails: item,
      sessionId: _sessionId,
    });

    // GetUserWalletApiCall(item.userRate * 10, item.userId);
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
    <View style={LrFlatlistStyle.mainViewStyle}>
      {/* FlatList UI View */}
      <View style={LrFlatlistStyle.flViewStyle}>
        {_sessionId != null ? (
          <View style={styles.btnViewStyle}>
            <LrCustomButton
              title={'Please Cancel Request'}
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
      </View>
    </View>
  );
};

export default LrCallsListScreen;
