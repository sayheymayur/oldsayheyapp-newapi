import React, { useState, createRef, useEffect, useRef } from 'react';
import {
  TextInput,
  View,
  Text,
  Image,
  TouchableOpacity,
  Dimensions,
  FlatList,
  Animated,
  BackHandler,
  ActivityIndicator,
  AsyncStorage,
  Alert,
  TouchableWithoutFeedback,
  Keyboard,
} from 'react-native';
import { useIsFocused, useNavigation } from '@react-navigation/native';
import axios from 'axios';

import Moment from 'moment';
import WalletList from './WalletList';
import Loader from '../../component/common/Loader';
import Information from '../../component/common/Information';
import UpdateStateModel from '../../component/common/UpdateStateModel';
import ScreenAnalytics from '../../data/ScreenAnalytics';
import styles from './style';
import { icons, colorName, screenName } from '../../theme';
import ApiUrl from '../../services/ApiUrl';
import Test from '../Test/Test';

const screenWidth = Dimensions.get('screen').width;

const WalletScreen = props => {
  const isFocused = useIsFocused();
  const navigation = useNavigation()

  const [_userToken, _setUserToken] = useState('');
  const [_amount, _setAmount] = useState('');
  const [_walletBalance, _setWalletBalance] = useState(0);
  const [_lastUpdateDate, _setLastUpdateDate] = useState('');
  const [_applyDiscount, _setApplyDiscount] = useState(null);
  const [_errorFlag, _setErrorFlag] = useState('');
  const [_loadingVisible, _setLoadingVisible] = useState(false);
  const [_infoVisible, _setInfoVisible] = useState(false);
  const [_walletDetailsList, _setWalletDetailsList] = useState([]);

  const [_paymentInfo, _setPaymentInfo] = useState(null);
  const [_stateReqVisibile, _setStateReqVisibile] = useState(false);
  const [_stateId, _setStateId] = useState(false);

  useEffect(() => {
    ScreenAnalytics('WalletScreen');

    BackHandler.addEventListener('hardwareBackPress', OnClickPageBack);

    if (isFocused) {
      GetLocalData();
    }

    // GetLocalData();

    return () => {
      BackHandler.removeEventListener('hardwareBackPress', OnClickPageBack);
    };
  }, [isFocused]);

  const OnClickPageBack = () => {
    props.navigation.goBack(null);
    return true;
  };

  // ================================== GetLocalData Function ==================================
  // get user Local Data function

  const GetLocalData = async () => {
    try {
      // const _userToken = await AsyncStorage.getItem('accessToken');
      // _setUserToken(_userToken);

      GetUserWalletApiCall(await AsyncStorage.getItem('accessToken'));
      GetWalletDetailsApiCall(await AsyncStorage.getItem('accessToken'));
    } catch (e) {
      // error reading value
    }
  };

  // ================================== Get User Wallet Balance Function ==================================
  // Get User Wallet Balance Api call Function
  const GetUserWalletApiCall = _userToken => {
    _setLoadingVisible(true);

    // console.log('GetUserWalletApiCall 1111----', _userToken);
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
          _setApplyDiscount(response.data.data.applyDiscount);
          _setLoadingVisible(false);

          _setStateId(response.data.data.stateId);
          if (response.data.data.stateId == 0) {
            _setStateReqVisibile(true);
          }
        }
      })
      .catch(error => {
        _setLoadingVisible(false);
      });
  };
  // ================================== Get User Wallet Details Function ==================================
  // Get User Wallet Balance Api call Function
  const GetWalletDetailsApiCall = _userToken => {
    _setLoadingVisible(true);

    // console.log('GetWalletDetailsApiCall----', _userToken);
    axios
      .get(ApiUrl.GetWalletSessionDetails, {
        headers: {
          'content-type': 'application/json',
          Authorization: `Bearer ${_userToken}`,
        },
      })
      .then(async response => {
        if (response.data.success == true) {
          _setLoadingVisible(false);
          _setWalletDetailsList(response.data.data);
        }
      })
      .catch(error => {
        _setLoadingVisible(false);
      });
  };

  // ================================== On Click AddMoney Function ==================================
  const OnClickAddMoney = () => {
    if (_stateId == 0) {
      Alert.alert('Please update your state ' + 'for Invoicing purpose', '', [
        {
          text: 'Cancel',
          onPress: () => console.log('Cancel Pressed'),
          style: 'cancel',
        },
        { text: 'Update', onPress: () => OnClickStateUpdate() },
      ]);
      return;
    }
    if (!_amount) {
      _setErrorFlag(1);
      return;
    } else if (_amount < 50) {
      _setErrorFlag(1);
      return;
    }

    props.navigation.navigate(screenName.PaymentScreen, {
      _rechargeAmount: _amount,
      // token: _userToken
    });
  };

  // ================================== OnClick Payment Info open modal Function ==================================
  const OnClickInfo = item => {
    _setInfoVisible(true);
    _setPaymentInfo(item);
  };

  // ================================== OnClick Close info model Function ==================================
  const OnClickClose = () => {
    _setInfoVisible(false);
  };

  // ================================== OnClick Close State Update model Function ==================================
  const OnClickStateUpdate = () => {
    _setStateReqVisibile(false);
    props.navigation.navigate('EditProfile');
  };

  // ==================================  Add Money to sayHey Wallet ui ==================================

  // console.log("_userToken", _userToken)
  const AddMoneyWalletUI = () => {
    return (
      <View style={styles.titleViewStyle}>
        {_applyDiscount == true ? <AdditionalBonusUI /> : null}
        <Text style={styles.addMoneytitleTextStyle}>
          Add Money to sayHey Wallet
        </Text>
        <View style={styles.textInputViewStyle}>
          <Text style={styles.rupeeSymbolTextStyle}>₹</Text>
          <TextInput
            placeholder="000"
            value={_amount}
            keyboardType="numeric"
            placeholderTextColor="#616161"
            onChangeText={_amount => {
              _setAmount(_amount), _setErrorFlag(0);
            }}
            style={styles.titleTextInputStyle}
            allowFontScaling={false}
          />
        </View>
        <View style={styles.errorViewStyle}>
          {_errorFlag == '1' ? (
            <Text style={styles.errorTextStyle}>
              Please Add amount minimum 50 rupees
            </Text>
          ) : null}
        </View>
        <View style={styles.amountViewStyle}>
          <TouchableOpacity
            style={styles.btnAmountStyle}
            onPress={() => {
              _setAmount('50');
            }}>
            <Text style={styles.amountTextStyle}>+ 50</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.btnAmountStyle, { marginLeft: '2%' }]}
            onPress={() => {
              _setAmount('100');
            }}>
            <Text style={styles.amountTextStyle}>+ 100</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.btnAmountStyle, { marginLeft: '2%' }]}
            onPress={() => {
              _setAmount('200');
            }}>
            <Text style={styles.amountTextStyle}>+ 200</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.btnAmountStyle, { marginLeft: '2%' }]}
            onPress={() => {
              _setAmount('500');
            }}>
            <Text style={styles.amountTextStyle}>+ 500</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.btnViewStyle}>
          <TouchableOpacity
            style={styles.btnAddStyle}
            onPress={() => {
              OnClickAddMoney();
            }}>
            <Text style={styles.btnAddTextStyle}>Add Money</Text>
          </TouchableOpacity>
        </View>

        {/* test */}
        {/* <View style={styles.btnViewStyle}>
          <TouchableOpacity
            style={styles.btnAddStyle}
            onPress={() => {
              navigation.navigate(Test)
            }}>
            <Text style={styles.btnAddTextStyle}>Test Scareen</Text>
          </TouchableOpacity>
        </View> */}
      </View>
    );
  };

  // ==================================  20% extra Additional Bonus ui ==================================
  const AdditionalBonusUI = () => {
    return (
      <View style={styles.additionalViewStyle}>
        <Image
          style={styles.imgCongratulationsStyle}
          source={icons.icCongratulations}
          resizeMode={'contain'}
        />
        <Text style={styles.addiTextStyle}>
          Get Additional 20% Bonus on every{'\n'}recharge above Rs.50
        </Text>
      </View>
    );
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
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
                source={require('../../../assets/icons/ic_arrow_left.png')}
                resizeMode={'contain'}
              />
            </TouchableOpacity>

            <Text
              style={styles.titleTextStyle}
              numberOfLines={1}
              ellipsizeMode="tail"
              allowFontScaling={false}>
              Wallet
            </Text>
          </View>
        </View>

        {/* UI View */}
        <View style={styles.uiViewStyle}>
          {/*  ========== wallet ui ========== */}
          <View style={styles.walletViewStyle}>
            <View style={styles.walletTextViewStyle}>
              <Text style={styles.walletTextStyle}>sayHey Balance</Text>
              <Text
                style={[
                  styles.walletTextStyle,
                  { fontWeight: '700', fontSize: 30 },
                ]}>
                ₹ {_walletBalance}
              </Text>

              <Text
                style={[
                  styles.walletTextStyle,
                  { fontSize: 12, fontWeight: '400' },
                ]}>
                last recharged on{' '}
                {Moment(_lastUpdateDate).format('Do MMMM YYYY')}
              </Text>
            </View>
            <Image
              source={icons.icWallet}
              resizeMode="contain"
              style={styles.icWalletStyle}></Image>
          </View>

          {/*  ========== wallet FlatList UI View ========== */}
          <View style={styles.flViewStyle}>
            <FlatList
              data={_walletDetailsList}
              renderItem={({ item }) => (
                <WalletList
                  wallethistory={item}
                  OnClicKInfo={() => OnClickInfo(item)}
                />
              )}
              keyExtractor={(item, index) => index}
              showsVerticalScrollIndicator={false}
              ListHeaderComponent={AddMoneyWalletUI}
              ListEmptyComponent={
                <View>
                  {_loadingVisible == true ? (
                    <ActivityIndicator
                      size="large"
                      color={colorName.bgPurpleColor}
                    />
                  ) : null}
                </View>
              }
            />
          </View>

          {_infoVisible == true ? (
            <Information
              paymentDetails={_paymentInfo}
              OnClickClose={OnClickClose}
            />
          ) : null}

          {_stateReqVisibile && (
            <UpdateStateModel OnClickStateUpdate={OnClickStateUpdate} />
          )}
        </View>
      </View>
    </TouchableWithoutFeedback>
  );
};
export default WalletScreen;
