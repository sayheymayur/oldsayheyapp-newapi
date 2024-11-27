import React, { useState, useEffect } from 'react';
import {
  View,
  Image,
  TouchableOpacity,
  Text,
  SafeAreaView,
  TextInput,
  ActivityIndicator,
  BackHandler
} from 'react-native';
import axios from 'axios';
import RazorpayCheckout from 'react-native-razorpay';
import FastImage from 'react-native-fast-image';

import LrHeaderSignIn from '../../component/common/LrHeaderSignIn';
import LrCustomButton from '../../component/Button/LrCustomButton';
import styles from './style';

import ApiUrl from '../../services/ApiUrl';
import LrCommonStyle from '../../style/LrCommonStyle';
import LrFlatlistStyle from '../../style/LrFlatlistStyle';
import LrTextInputStyle from '../../style/LrTextInputStyle';

import { commonText, icons, colorName } from '../../theme';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Common from '../../data/common';
import appsFlyer from 'react-native-appsflyer';
import { appsFlyerLogEvent } from '../../services/AppsFlyerConfig';
import { AppEventsLogger } from 'react-native-fbsdk-next';

const PaymentScreen = props => {
  const [_userToken, _setUserToken] = useState('');
  const [_inputCoupon, _setInputCoupon] = useState('');
  const [_errorFlag, _setErrorFlag] = useState('');
  const [_rechargeAmount, _setRechargeAmount] = useState(
    props.route.params?._rechargeAmount,
  );
  const [_gstAmount, _setGstAmount] = useState('');
  const [_payableAmount, _setPayableAmount] = useState('');
  const [_loadingVisible, _setLoadingVisible] = useState(false);
  const [_btnVisible, _setBtnVisible] = useState(false);
  const [_orderId, _setOrderId] = useState('');
  const [_razorPayKey, _setRazorPayKey] = useState('');
  const [moileNumber, _setMobileNumber] = useState('');

  useEffect(() => {
    console.log('payment props', props)
    BackHandler.addEventListener('hardwareBackPress', OnClickBack);

    GetLocalData(props.route.params?._rechargeAmount);
    getUserToken()

    return () => {
      BackHandler.removeEventListener('hardwareBackPress', OnClickBack);
    };
  }, []);

  console.log("moileNumber", moileNumber)

  const getUserToken = () => {
    AsyncStorage.getItem('accessToken').then(session => {
      // console.log("accessTokenP", session)
      getUserProfile(session)

    });
  }
  const getUserProfile = (session) => {
    // console.log("sessionP", session)

    axios
      .get(`${Common.getURL()}sayhey/getUserProfile`, {
        headers: {
          'content-type': 'application/json',
          Authorization: `Bearer ${session}`,
        },
      })
      .then(res => {
        if (res.data.success === true) {
          // console.log("getUserProfile", res.data.data.userData?.mobileNo)
          _setMobileNumber(res.data.data.userData?.mobileNo)
        } else {
          console.log("error")
        }
      })
  }

  // console.log("razorPay", props)

  // On Click Back Function
  const OnClickBack = () => {
    props.navigation.goBack(null);
    return true;
  };

  // ================================== GetLocalData Function ==================================
  // get user Local Data function

  const GetLocalData = async _rechargeAmount => {
    try {
      const _userToken = await AsyncStorage.getItem('accessToken');
      _setUserToken(_userToken);

      CalculateGST(_userToken, _rechargeAmount, 18);

      // GetGenerateRazorPayOrderApiCall(_userToken);
    } catch (e) {
      // error reading value
    }
  };
  // ================================== calculateGST Function ==================================
  const CalculateGST = (_userToken, baseAmount, gstRate) => {
    if (isNaN(baseAmount) || isNaN(gstRate)) {
      // Ensure both baseAmount and gstRate are numbers
      return 'Invalid input';
    }

    // Calculate GST amount
    const gstAmount = (baseAmount * gstRate) / 100;

    _setGstAmount(gstAmount);

    let payableAmount00 = parseInt(baseAmount, 10) + parseInt(gstAmount, 10)
    _setPayableAmount(payableAmount00);
    payableAmount00 = payableAmount00 * 100


    console.log('payableAmount00,baseAmount,gstAmount', payableAmount00, baseAmount, gstAmount)

    GetGenerateRazorPayOrderApiCall(
      _userToken,
      payableAmount00,
      baseAmount,
      gstAmount,
    );

    // return gstAmount;
  };

  // ================================== Generate RazorPay Order Function ==================================
  // Generate Razor PayOrder Api call Function
  const GetGenerateRazorPayOrderApiCall = (
    _userToken,
    payableAmount00,
    baseAmount,
    gstAmount,
  ) => {
    _setLoadingVisible(true);

    axios
      .get(
        ApiUrl.GenerateRazorPayOrder +
        'payableAmount=' +
        payableAmount00 +
        '&amount=' +
        baseAmount +
        '&gstAmount=' +
        gstAmount,
        {
          headers: {
            'content-type': 'application/json',
            Authorization: `Bearer ${_userToken}`,
          },
        },
      )
      .then(async response => {
        if (response.data.success == true) {
          _setOrderId(response.data.data.orderId);
          _setRazorPayKey(response.data.data.razorPay_Key);
          _setLoadingVisible(false);
          _setBtnVisible(true);
        }
      })
      .catch(error => {
        _setLoadingVisible(false);
      });
  };

  // ==================================  Razor Pay Payment Function ==================================
  // On Click Payment Function
  const OnClickPayment = () => {

    // AppsFlyerTracking
    appsFlyerLogEvent({eventName:'PaymentInitiated'})
    AppEventsLogger.logEvent('PaymentInitiated')
    

    let finalAmount = _payableAmount * 100;

    var options = {
      order_id: _orderId,
      description: 'Sayhey',
      image: 'https://sayhey.co.in/img/audio-call-icon.png',
      currency: 'INR',
      key: _razorPayKey, // live rozorpay api key
      // key: 'rzp_test_NdkFXWGM3UeE43', // test rozorpay api key
      amount: finalAmount,
      name: 'Sayhey',
      prefill: {
        email: '',
        contact: moileNumber,
        name: '',
      },
      theme: { color: colorName.bgPurpleColor },
    };

    console.log('order details', options)
    RazorpayCheckout.open(options)
      .then(data => {
        // handle success
        // alert(`Success: ${data.razorpay_payment_id}`);

    // AppsFlyerTracking
    appsFlyerLogEvent({eventName:'PaymentCompleted'})
    AppEventsLogger.logEvent('PaymentCompleted')

        UpdateRazorPayOrderPaymentApiCall(
          data.razorpay_payment_id,
          1,
          'success',
        );
        _setBtnVisible(false);
      })
      .catch(error => {
        // handle failure
        // alert(`Error: ${error.code} | ${error.description}`);

        setTimeout(() => {
          UpdateRazorPayOrderPaymentApiCall(
            '',
            2,
            'Payment processing cancelled by user',
          );
        }, 100);

        _setBtnVisible(false);
      });
  };

  // ================================== Update RazorPay Order Payment Function ==================================

  // Update RazorPay Order Payment Api call Function
  const UpdateRazorPayOrderPaymentApiCall = (
    _paymentId,
    _paymentStatus,
    _paymentMessage,
  ) => {
    _setLoadingVisible(true);

    const dataBody = {
      OrderId: _orderId,
      PaymentId: _paymentId,
      PaymentStatus: _paymentStatus,
      PaymentMessage: _paymentMessage,
    };

    axios
      .post(ApiUrl.UpdateRazorPayOrderPayment, dataBody, {
        headers: {
          'content-type': 'application/json',
          Authorization: `Bearer ${_userToken}`,
        },
      })
      .then(async response => {
        if (response.data.success == true) {
          _setLoadingVisible(false);
          OnClickBack();
        }
      })
      .catch(error => {
        _setLoadingVisible(false);

        console.log(' error---', error);
      });
  };

  return (
    <SafeAreaView>
      <View style={[LrCommonStyle.mainViewStyle, LrCommonStyle.uIViewStyle]}>
        <LrHeaderSignIn
          onClick={OnClickBack}
          icBack={icons.icArrowLeft}
          title={commonText.payment}
        />

        <View style={[LrCommonStyle.roundUIViewStyle, { height: '90%' }]}>
          <View style={styles.profileMainViewStyle}>
            {/* <View style={LrFlatlistStyle.flMainViewStyle}>
              <TouchableOpacity activeOpacity={0.7}>
                <FastImage
                  style={LrFlatlistStyle.imgUserStyle}
                  source={{
                    uri: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1288&q=80',
                    priority: FastImage.priority.high,
                  }}
                />
              </TouchableOpacity>
              <View style={[LrFlatlistStyle.userNameViewStyle]}>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <Text
                    style={LrFlatlistStyle.userNameTextStyle}
                    numberOfLines={1}
                    ellipsizeMode="tail">
                    Manav Matolia
                  </Text>
                  <FastImage
                    style={LrFlatlistStyle.icBlueTickStyle}
                    source={icons.icVerifiedTick}
                    resizeMode={FastImage.resizeMode.contain}
                  />
                </View>

                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <Text
                    style={LrFlatlistStyle.languageTextStyle}
                    numberOfLines={1}
                    ellipsizeMode="tail">
                    Hindi, English, Gujarati
                  </Text>
                </View>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <Text
                    style={LrFlatlistStyle.userNameTextStyle}
                    numberOfLines={1}
                    ellipsizeMode="tail">
                    4.7
                  </Text>
                  <FastImage
                    style={LrFlatlistStyle.icStarStyle}
                    source={icons.icStatFill}
                    resizeMode={FastImage.resizeMode.contain}
                  />
                </View>
              </View>
            </View>

            <View style={styles.desRowViewStyle}>
              <Text
                style={styles.desTextStyle}
                numberOfLines={6}
                ellipsizeMode="tail">
                Anxiety is a natural response to a stressful or dangerous
                situation. The body reacts to a situation with a racing heart,
                sweaty palms and shortness of breath. For those with an anxiety
                disorder, this reaction is more intense, occurs frequently and
                can last hours, even days. Individuals with anxiety disorders
                tend to avoid anxiety-provoking situations, Anxiety is a natural
                response to a stressful or dangerous situation. The body reacts
                to a situation with a racing heart, sweaty palms and shortness
                of breath. For those with an anxiety disorder, this reaction is
                more intense, occurs frequently and can last hours, even days.
                Individuals with anxiety disorders tend to avoid
                anxiety-provoking situations, situations,
              </Text>
            </View> */}
            {/*  ========== coupon ui ========== */}
            {/* <View style={styles.titleViewStyle}>
              <Text
                style={LrFlatlistStyle.userNameTextStyle}
                numberOfLines={1}
                ellipsizeMode="tail">
                {commonText.doAnyCoupon}
              </Text>

              <View style={{ marginTop: '2%' }}>
                <View style={LrTextInputStyle.useNameUIViewStyle}>
                  <TextInput
                    style={LrTextInputStyle.userInputStyle}
                    placeholder={commonText.couponCode}
                    placeholderTextColor={colorName.greyColorBB}
                    onChangeText={_inputCoupon => {
                      _setInputCoupon(_inputCoupon), _setErrorFlag(0);
                    }}
                    value={_inputCoupon}
                  />

                  <TouchableOpacity style={styles.btnApplyTouchableStyle}>
                    <Text style={styles.btnApplyTextStyle}>Apply</Text>
                  </TouchableOpacity>
                </View>

                <View style={LrCommonStyle.errorViewStyle}>
                  {_errorFlag == '1' ? (
                    <Text style={LrCommonStyle.errorTextStyle}>
                      Please enter coupon code
                    </Text>
                  ) : null}
                </View>
              </View>
            </View> */}
            <View style={styles.amountDetailsViewStyle}>
              {/* <View style={styles.amountRowViewStyle}>
                <Text
                  style={styles.subTotalTextStyle}
                  numberOfLines={1}
                  ellipsizeMode="tail">
                  {commonText.subtotal}
                </Text>
                <Text
                  style={styles.subTotalTextStyle}
                  numberOfLines={1}
                  ellipsizeMode="tail">
                  ₹ 99
                </Text>
              </View> */}

              {/* <View style={styles.borderViewStyle}></View> */}
              <View style={styles.amountRowViewStyle}>
                <Text
                  style={styles.gstTextStyle}
                  numberOfLines={1}
                  ellipsizeMode="tail">
                  {commonText.rechargeAmount}
                </Text>
                <Text
                  style={styles.gstTextStyle}
                  numberOfLines={1}
                  ellipsizeMode="tail">
                  ₹ {_rechargeAmount}
                </Text>
              </View>

              <View style={styles.amountRowViewStyle}>
                <Text
                  style={styles.gstTextStyle}
                  numberOfLines={1}
                  ellipsizeMode="tail">
                  {commonText.gst}
                </Text>
                <Text
                  style={styles.gstTextStyle}
                  numberOfLines={1}
                  ellipsizeMode="tail">
                  ₹ {_gstAmount}
                </Text>
              </View>
              {/* <View style={styles.amountRowViewStyle}>
                <Text
                  style={styles.gstTextStyle}
                  numberOfLines={1}
                  ellipsizeMode="tail">
                  {commonText.couponDiscount}
                </Text>
                <Text
                  style={styles.gstTextStyle}
                  numberOfLines={1}
                  ellipsizeMode="tail">
                  ₹ 99
                </Text>
              </View> */}
              <View style={styles.borderViewStyle}></View>

              <View style={styles.amountRowViewStyle}>
                <Text
                  style={styles.subTotalTextStyle}
                  numberOfLines={1}
                  ellipsizeMode="tail">
                  {commonText.payableAmount}
                </Text>
                <Text
                  style={styles.subTotalTextStyle}
                  numberOfLines={1}
                  ellipsizeMode="tail">
                  ₹ {_payableAmount}
                </Text>
              </View>
            </View>

            {_loadingVisible == true && (
              <ActivityIndicator
                size="large"
                style={{ transform: [{ scaleX: 1 }, { scaleY: 1 }] }}
                color={colorName.bgPurpleColor}
              />
            )}

            {/*  ========== btn payment  ui ========== */}
            <View style={styles.btnPayViewStyle}>
              {_btnVisible && (
                <LrCustomButton
                  title={commonText.payment}
                  Onclick={OnClickPayment}
                />
              )}
            </View>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default PaymentScreen;
