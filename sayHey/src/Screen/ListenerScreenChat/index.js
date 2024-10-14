import React, { useState, useEffect } from 'react';
import {
  View,
  Image,
  TouchableOpacity,
  Text,
  SafeAreaView,
  Dimensions,
  BackHandler,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
// import crashlytics from '@react-native-firebase/crashlytics';
import { useIsFocused } from '@react-navigation/native';
import axios from 'axios';

import { ApiUrl } from '../../services';

import LrChatsListScreen from '../ChatsAndCalls/LrChatsListScreen';
import LrCallsListScreen from '../ChatsAndCalls/LrCallsListScreen';
import FilterView from '../../component/common/FilterView';
import styles from './style.js';
import LrCommonStyle from '../../style/LrCommonStyle';
import { logo, commonText, screenName, colorName, icons } from '../../theme';

const screenWidth = Dimensions.get('screen').width;

const ListenerScreenChat = props => {
  const isFocused = useIsFocused();

  const [_userToken, _setUserToken] = useState('');
  const [_walletBalance, _setWalletBalance] = useState(0);
  const [_loadingVisible, _setLoadingVisible] = useState(false);
  const [_activeInactiveTab, _setActiveInactiveTab] = useState(1);

  const [_filterVisibile, _setFilterVisibile] = useState(false);
  const [_languageList, _setLanguageList] = useState([]);

  const [_lowPrice, _setLowPrice] = useState(0);
  const [_highPrice, _setHighPrice] = useState(100);
  const [_selectLanguage, _setSelectLanguage] = useState('');

  const [_chatEnabled, _setChatEnabled] = useState(true);

  useEffect(() => {
    // BackHandler.addEventListener('hardwareBackPress', OnClickPageBack);
    // GetLocalData();

    if (isFocused) {
      GetLocalData();
    }

    // return () => {
    //   BackHandler.removeEventListener('hardwareBackPress', OnClickPageBack);
    // };
  }, [isFocused]);
  useEffect(() => {
    BackHandler.addEventListener('hardwareBackPress', OnClickPageBack);
    // GetLocalData();

    return () => {
      BackHandler.removeEventListener('hardwareBackPress', OnClickPageBack);
    };
  }, []);

  const OnClickPageBack = () => {
    props.navigation.goBack(null);
    BackHandler.exitApp();
    return true;
  };

  // ================================== GetLocalData Function ==================================
  // get user Local Data function

  const GetLocalData = async () => {
    try {
      const config = JSON.parse(await AsyncStorage.getItem('remoteconfig'));
      if (!config.chat) {
        console.log('Chat is disabled in remote config');

        _setChatEnabled(config.chat);
      }
    } catch (e) {
      console.log('Erro while reading chat remote config:');
      console.log(e);
    }

    if (!_chatEnabled) {
      console.log('Tried to access the chat page when chat was disabled');
      // OnClickPageBack();
    }
    try {
      const _userToken = await AsyncStorage.getItem('accessToken');
      _setUserToken(_userToken);
      GetUserWalletApiCall(await AsyncStorage.getItem('accessToken'));
      GetLanguageApiCall();
    } catch (e) {
      // error reading value
    }
  };

  // ================================== Get User Wallet Balance Function ==================================
  // Get User Wallet Balance Api call Function
  const GetUserWalletApiCall = _userToken => {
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
          _setWalletBalance(response.data.data.amount);
          _setLastUpdateDate(response.data.data.lastUpdated);
          _setLoadingVisible(false);
        }
      })
      .catch(error => {
        _setLoadingVisible(false);
      });
  };
  // ================================== Get Language List Function ==================================
  // Get Language Api call Function
  const GetLanguageApiCall = () => {
    _setLoadingVisible(true);

    axios
      .get(ApiUrl.GetLanguageList, {})
      .then(async response => {
        if (response.data.success == true) {
          _setLanguageList(response.data.data);

          _setLoadingVisible(false);
        }
      })
      .catch(error => {
        _setLoadingVisible(false);
      });
  };

  const OnClickFilterValue = (lowValue, highValue, selectedLanguage) => {
    _setLowPrice(lowValue);
    _setHighPrice(highValue);
    _setSelectLanguage(selectedLanguage.join(','));
  };
  const OnClickLanguageFilter = selectedLanguage => {
    // console.log('selectedLanguage---', selectedLanguage);
  };
  const OnClickFilterClose = () => {
    _setFilterVisibile(false);
  };

  return (
    <SafeAreaView>
      <View style={[LrCommonStyle.mainViewStyle, LrCommonStyle.uIViewStyle]}>
        <View style={styles.headerViewStyle}>
          {/* <TouchableOpacity
            style={styles.btnBackTouchableStyle}
            onPress={() => {
              props.navigation.goBack();
            }}>
            <Image
              style={styles.backImgStyle}
              source={icons.ic_arrow_left}
              resizeMode={'contain'}
            />
          </TouchableOpacity> */}

          <Text style={styles.headerTextStyle}>{'Chats'}</Text>

          <TouchableOpacity
            style={[styles.walletViewStyle, { marginRight: '4%' }]}
            onPress={() => {
              props.navigation.navigate(screenName.WalletScreen);

              // props.navigation.navigate(screenName.ListenerRatingReviewScreen);
            }}>
            <Image
              style={{
                width: 20,
                height: 20,
                marginRight: 8,
              }}
              resizeMode={'contain'}
              source={icons.icWallet}
            />
            <Text
              style={styles.walletText}
              numberOfLines={1}
              ellipsizeMode={'tail'}>
              {_walletBalance}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.walletViewStyle}
            onPress={() => {
              _setFilterVisibile(true);
            }}>
            <Image
              style={{
                width: 20,
                height: 20,
                marginHorizontal: 4,
              }}
              resizeMode={'contain'}
              source={icons.icFilter}
            />
          </TouchableOpacity>
        </View>

        <View
          style={[
            LrCommonStyle.roundUIViewStyle,
            { backgroundColor: '#F2F2F2' },
          ]}>
          {/* <View style={styles.btnTabMainViewStyle}>
            <View style={styles.btnTabRowViewStyle}>
              {/* comment by rahul patel 2023-11-20 Future ma chat avse manav Sir*/}
          {/*    <TouchableOpacity
                style={
                  _activeInactiveTab == 0
                    ? styles.btnActiveTabStyle
                    : styles.btnInActiveTabStyle
                }
                onPress={() => _setActiveInactiveTab(0)}>
                <Image
                  source={icons.icChat}
                  resizeMode="contain"
                  style={[
                    styles.icTabStyle,
                    {
                      tintColor:
                        _activeInactiveTab == 0
                          ? colorName.whiteColor
                          : colorName.greyColor61,
                    },
                  ]}></Image>
                <Text
                  style={[
                    styles.tabTextStyle,
                    {
                      color:
                        _activeInactiveTab == 0
                          ? colorName.whiteColor
                          : colorName.greyColor61,
                    },
                  ]}>
                  {commonText.chats}
                </Text>
              </TouchableOpacity> }

              <TouchableOpacity
                style={
                  _activeInactiveTab == 1
                    ? [styles.btnActiveTabStyle, { width: '100%' }] // Chat enable kre tyre width remove krvi
                    : styles.btnInActiveTabStyle
                }
                onPress={() => _setActiveInactiveTab(1)}>
                <Image
                  source={icons.icCall}
                  resizeMode="contain"
                  style={[
                    styles.icTabStyle,
                    {
                      tintColor:
                        _activeInactiveTab == 1
                          ? colorName.whiteColor
                          : colorName.greyColor61,
                      padding: 3,
                    },
                  ]}></Image>

                <Text
                  style={[
                    styles.tabTextStyle,
                    {
                      color:
                        _activeInactiveTab == 1
                          ? colorName.whiteColor
                          : colorName.greyColor61,
                    },
                  ]}>
                  {commonText.calls}
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          {_activeInactiveTab === 0 ? (
            <LrChatsListScreen />
          ) : _activeInactiveTab === 1 ? (
            <LrCallsListScreen
              lowPrice={_lowPrice}
              highPrice={_highPrice}
              selectLanguage={_selectLanguage}
            />
          ) : null*/}
          {_chatEnabled ? (
            <LrChatsListScreen
              lowPrice={_lowPrice}
              highPrice={_highPrice}
              selectLanguage={_selectLanguage}
            />
          ) : (
            <Text style={{ margin: 'auto', fontWeight: '700', fontSize: 18 }}>
              {' '}
              This feature is currently disabled
            </Text>
          )}
        </View>

        {_filterVisibile == true ? (
          <FilterView
            OnClickFilterValue={OnClickFilterValue}
            // OnClickLanguageFilter={OnClickLanguageFilter}
            OnClickFilterClose={OnClickFilterClose}
            languageList={_languageList}
          />
        ) : null}
      </View>
    </SafeAreaView>
  );
};

export default ListenerScreenChat;
