import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Image,
  SafeAreaView,
  BackHandler,
  AsyncStorage,
} from 'react-native';
import axios from 'axios';

import ListenerSessionsList from '../ListenerSessionsList';
import Loader from '../../../component/common/Loader';
import styles from '../style';

import { commonText, icons } from '../../../theme';
import ApiUrl from '../../../services/ApiUrl';

const ListenerSessionsScreen = props => {
  const [_userToken, _setUserToken] = useState('');
  const [_listenerSessionsList, _setListenerSessionsList] = useState([]);
  const [_loadingVisible, _setLoadingVisible] = useState(false);

  useEffect(() => {
    BackHandler.addEventListener('hardwareBackPress', OnClickPageBack);

    GetLocalData();

    return () => {
      BackHandler.removeEventListener('hardwareBackPress', OnClickPageBack);
    };
  }, []);

  const OnClickPageBack = () => {
    props.navigation.goBack(null);
    return true;
  };

  // ================================== GetLocalData Function ==================================
  // get user Local Data function

  const GetLocalData = async () => {
    try {
      const _userToken = await AsyncStorage.getItem('accessToken');

      GetSessionDetailsApiCall(await AsyncStorage.getItem('accessToken'));
    } catch (e) {
      // error reading value
    }
  };

  // ================================== Get User Session Details Function ==================================
  // Get User Session  Api call Function
  const GetSessionDetailsApiCall = _userToken => {
    _setLoadingVisible(true);

    axios
      .get(ApiUrl.GetWalletSessionDetails, {
        headers: {
          'content-type': 'application/json',
          Authorization: `Bearer ${_userToken}`,
        },
      })
      .then(async response => {
        if (response.data.success == true) {
          // _setListenerSessionsList(response.data.data);

          const dummyArray = [];
          {
            response.data.data.map(listenerData => {
              if (listenerData.transactionType == 'ListenerSession') {
                dummyArray.push(listenerData);
              }
            });
          }
          _setListenerSessionsList(dummyArray);
          _setLoadingVisible(false);
        }
      })
      .catch(error => {
        _setLoadingVisible(false);
      });
  };

  return (
    <SafeAreaView>
      <View style={styles.mainViewStyle}>
        {/* Header UI View */}
        <View style={styles.headerViewMainStyle}>
          <View style={styles.headerViewStyle}>
            <TouchableOpacity
              style={styles.btnBackTouchableStyle}
              onPress={() => {
                props.navigation.goBack();
              }}>
              <Image
                style={styles.backImgStyle}
                source={icons.ic_arrow_left}
                resizeMode={'contain'}
              />
            </TouchableOpacity>

            <Text
              style={styles.titleTextStyle}
              numberOfLines={1}
              ellipsizeMode="tail"
              allowFontScaling={false}>
              {commonText.listenerSessions}
            </Text>
          </View>
        </View>

        {_loadingVisible == true ? <Loader /> : null}
        {/* UI View */}
        <View style={styles.uiViewStyle}>
          {/* FlatList UI View */}
          <View style={styles.flViewStyle}>
            <FlatList
              data={_listenerSessionsList}
              renderItem={({ item }) => (
                <ListenerSessionsList sessionDetails={item} />
              )}
              keyExtractor={(item, index) => index}
              showsVerticalScrollIndicator={false}
              ListEmptyComponent={
                <View style={styles.emptyViewStyle}>
                  <Text style={styles.noDataTextStyle}>
                    No Session Available
                  </Text>
                </View>
              }
              style={{ paddingHorizontal: '3%' }}
            />
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default ListenerSessionsScreen;
