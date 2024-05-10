import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
  View,
  TouchableOpacity,
  FlatList,
  AsyncStorage,
  RefreshControl,
} from 'react-native';

import axios from 'axios';

import UserProfileView from '../../../component/common/UserProfileView';
import ChatCallsList from '../ChatCallsList';

import ApiUrl from '../../../services/ApiUrl';

import LrFlatlistStyle from '../../../style/LrFlatlistStyle';

import { commonText } from '../../../theme';

const LrChatsListScreen = props => {
  const [_activeChatList, _setActiveChatList] = useState([]);
  const [_userProfiledata, _setUserProfiledata] = useState(null);
  const [_userProfileVisibile, _setUserProfileVisibile] = useState(false);
  const [_loadingVisible, _setLoadingVisible] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const isMounted = useRef(true);

  useEffect(() => {
    GetLocalData();

    return () => {
      isMounted.current = false;
    };
  }, []);

  // ================================== GetLocalData Function ==================================
  // get user Local Data function

  const GetLocalData = async _rechargeAmount => {
    try {
      const _userToken = await AsyncStorage.getItem('accessToken');

      GetActiveListenerListApiCall(await AsyncStorage.getItem('accessToken'));
    } catch (e) {
      // error reading value
    }
  };

  // ================================== Get Active ListenerList Function ==================================

  //  Get Active Listner List Api call Function
  const GetActiveListenerListApiCall = _userToken => {
    _setLoadingVisible(true);

    axios
      .get(ApiUrl.GetActiveListenerList, {
        headers: {
          'content-type': 'application/json',
          Authorization: `Bearer ${_userToken}`,
        },
      })
      .then(async response => {
        if (response.data.success == true) {
          if (isMounted.current) {
            // _setActiveChatList(response.data.data);

            const chatList = [];
            response.data.data.map(listener => {
              console.log(response.data.data);
              if (listener.availStatus === 1 || listener.availStatus === 2) {
                chatList.push(listener);
              }
            });

            _setActiveChatList(chatList);
          }
        }
      })
      .catch(error => {
        _setLoadingVisible(false);
      });
  };

  // ================================== OnClick View Profile Function ==================================

  const OnClickViewProfile = item => {
    _setUserProfileVisibile(true);
    _setUserProfiledata(item);
  };
  const OnclickClose = () => {
    _setUserProfileVisibile(false);
  };

  const OnClickChatStart = () => {
    // navigation.navigate(screenName.PaymentScreen);
  };

  // ================================== onRefresh Function ==================================

  const OnRefresh = () => {
    GetLocalData();
  };

  return (
    <View style={LrFlatlistStyle.mainViewStyle}>
      {/* FlatList UI View */}
      <View style={LrFlatlistStyle.flViewStyle}>
        <FlatList
          data={_activeChatList}
          renderItem={({ item }) => (
            <ChatCallsList
              listenerData={item}
              onPress={() => OnClickViewProfile(item)}
              onClickChatStart={() => OnClickChatStart(item)}
              invitees={_activeChatList}
              btnVisible={0}
            />
          )}
          keyExtractor={item => item.userId}
          showsVerticalScrollIndicator={false}
          style={{ paddingHorizontal: '3%' }}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={OnRefresh} />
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

export default LrChatsListScreen;
