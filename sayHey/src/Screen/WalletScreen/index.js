import React, { useState, useEffect, useRef, useCallback } from 'react';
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
  Alert,
  TouchableWithoutFeedback,
  Keyboard,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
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

const screenWidth = Dimensions.get('screen').width;

const HeaderComponent = ({ handleInputChange, flatListRef, OnClickAddMoney, _errorFlag, _amount, _setAmount, _applyDiscount = true }) => {
  const AdditionalBonusUI = () => {
    return (
      <View style={styles.additionalViewStyle}>
        <Image
          style={styles.imgCongratulationsStyle}
          source={icons.icCongratulations}
          resizeMode={'contain'}
        />
        <Text style={styles.addiTextStyle}>
          Get Additional 20% Bonus on every{'\n'}recharge of Rs. 100 and above.
        </Text>
      </View>
    );
  };
  return (
    <View style={styles.titleViewStyle}>
      {_applyDiscount == true ? <AdditionalBonusUI /> : null}
      <Text style={styles.addMoneytitleTextStyle}>Add Money to sayHey Wallet</Text>
      <View style={styles.textInputViewStyle}>
        <Text style={styles.rupeeSymbolTextStyle}>₹</Text>
        <TextInput
          placeholder="000"
          value={_amount}
          keyboardType="numeric"
          placeholderTextColor="#616161"
          onChangeText={handleInputChange}
          style={styles.titleTextInputStyle}
          allowFontScaling={false}
          onFocus={() => flatListRef.current?.scrollToOffset({ offset: 0 })}
        />
      </View>
      <View style={styles.errorViewStyle}>
        {_errorFlag ? (
          <Text style={styles.errorTextStyle}>
            {_errorFlag === 'empty' ? 'Please enter an amount' : 'Please add minimum amount 100 rupees'}
          </Text>
        ) : null}
      </View>
      <View style={styles.amountViewStyle}>
        {/* <TouchableOpacity
          style={styles.btnAmountStyle}
          onPress={() => _setAmount('50')}>
          <Text style={styles.amountTextStyle}>+ 50</Text>
        </TouchableOpacity> */}
        <TouchableOpacity
          style={[styles.btnAmountStyle, { marginLeft: '2%' }]}
          onPress={() => _setAmount('100')}>
          <Text style={styles.amountTextStyle}>+ 100</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.btnAmountStyle, { marginLeft: '2%' }]}
          onPress={() => _setAmount('200')}>
          <Text style={styles.amountTextStyle}>+ 200</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.btnAmountStyle, { marginLeft: '2%' }]}
          onPress={() => _setAmount('500')}>
          <Text style={styles.amountTextStyle}>+ 500</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.btnAmountStyle, { marginLeft: '2%' }]}
          onPress={() => _setAmount('1000')}>
          <Text style={styles.amountTextStyle}>+ 1000</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.btnViewStyle}>
        <TouchableOpacity
          style={styles.btnAddStyle}
          onPress={OnClickAddMoney}>
          <Text style={styles.btnAddTextStyle}>Add Money</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const WalletScreen = (props) => {
  const isFocused = useIsFocused();
  const navigation = useNavigation();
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
  const flatListRef = useRef(null);

  const handleInputChange = useCallback((text) => {
    const numericValue = text.replace(/[^0-9]/g, '');
    _setAmount(numericValue);
    if (_errorFlag) _setErrorFlag('');
  }, [_errorFlag]);

  useEffect(() => {
    ScreenAnalytics('WalletScreen');
    BackHandler.addEventListener('hardwareBackPress', OnClickPageBack);

    if (isFocused) {
      GetLocalData();
    }

    return () => {
      BackHandler.removeEventListener('hardwareBackPress', OnClickPageBack);
    };
  }, [isFocused]);

  const OnClickPageBack = () => {
    props.navigation.goBack(null);
    return true;
  };

  const GetLocalData = async () => {
    try {
      const _userToken = await AsyncStorage.getItem('accessToken');
      _setUserToken(_userToken);

      GetUserWalletApiCall(_userToken);
      GetWalletDetailsApiCall(_userToken);
    } catch (e) {
      // error reading value
    }
  };

  const GetUserWalletApiCall = (_userToken) => {
    _setLoadingVisible(true);

    axios
      .get(ApiUrl.GetWalletBalance, {
        headers: {
          'content-type': 'application/json',
          Authorization: `Bearer ${_userToken}`,
        },
      })
      .then(async (response) => {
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
      .catch((error) => {
        _setLoadingVisible(false);
      });
  };

  const GetWalletDetailsApiCall = (_userToken) => {
    _setLoadingVisible(true);

    axios
      .get(ApiUrl.GetWalletSessionDetails, {
        headers: {
          'content-type': 'application/json',
          Authorization: `Bearer ${_userToken}`,
        },
      })
      .then(async (response) => {
        if (response.data.success == true) {
          _setLoadingVisible(false);
          _setWalletDetailsList(response.data.data);
        }
      })
      .catch((error) => {
        _setLoadingVisible(false);
      });
  };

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
      _setErrorFlag('empty');
      return;
    } else if (_amount < 100) {
      _setErrorFlag('minimum');
      return;
    }

    props.navigation.navigate(screenName.PaymentScreen, {
      _rechargeAmount: _amount,
    });
  };

  const OnClickInfo = (item) => {
    _setInfoVisible(true);
    _setPaymentInfo(item);
  };

  const OnClickClose = () => {
    _setInfoVisible(false);
  };

  const OnClickStateUpdate = () => {
    _setStateReqVisibile(false);
    props.navigation.navigate('EditProfile');
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
      <View style={styles.mainViewStyle}>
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

        <View style={styles.uiViewStyle}>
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

          <View style={styles.flViewStyle}>
            <FlatList
              ref={flatListRef}
              data={_walletDetailsList}
              renderItem={({ item }) => (
                <WalletList
                  wallethistory={item}
                  OnClicKInfo={() => OnClickInfo(item)}
                />
              )}
              keyExtractor={(item, index) => index.toString()}
              showsVerticalScrollIndicator={false}
              keyboardShouldPersistTaps="handled"
              ListHeaderComponent={
                <HeaderComponent
                  _amount={_amount}
                  handleInputChange={handleInputChange}
                  flatListRef={flatListRef}
                  OnClickAddMoney={OnClickAddMoney}
                  _setErrorFlag={_setErrorFlag}
                  _setAmount={_setAmount}
                  _errorFlag={_errorFlag}
                  _applyDiscount={_applyDiscount}
                />
              }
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
