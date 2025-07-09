import { useEffect, useState } from 'react';
import {
  Dimensions,
  Keyboard,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
  Modal,
  Platform,
  Alert,
  Pressable,
  ScrollView,
  KeyboardAvoidingView,
  StatusBar,
  Image,
  ActivityIndicator,
} from 'react-native';
import axios from 'axios';
import { DotIndicator } from 'react-native-indicators';
import { Portal, Provider } from 'react-native-paper';
import GlobalStyle from '../../Styles/GlobalStyle';
import messaging from '@react-native-firebase/messaging';
import Colors from '../../Styles/Colors';
import { useNavigation } from '@react-navigation/native';
import {
  CodeField,
  Cursor,
  useBlurOnFulfill,
  useClearByFocusCell,
} from 'react-native-confirmation-code-field';
import { BaseUrl } from '../../Api/Url';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { appsFlyerLogEvent } from '../../../services/AppsFlyerConfig';
import BackgroundBlue from '../../Components/Background/BackgroundBlue';
import AgreementInfo from '../../Components/AgreementInfo/AgreementInfo';
import PopupAlert from '../../Components/PopupAlert/PopupAlert';
import { getDeviceId } from '../../Utils/device';

const { width, height } = Dimensions.get('window');
const screenWidth = Dimensions.get('screen').width;
const CELL_COUNT = 4;
let interval;

const VerifyUserScreen = props => {
  const navigation = useNavigation();
  const [timer, setTimer] = useState(60);
  const [message, setMessage] = useState(null);
  const [moduleType, setModuleType] = useState(props.route.params.moduleType);
  const [mobileNumber, setMobileNumber] = useState(
    props.route.params.mobileNumber,
  );
  const [data, setData] = useState(props.route.params.data);
  const [fcmToken, setFcmToken] = useState('');
  const [platformName, setPlatformName] = useState(Platform.OS);
  const [isOtpError, setIsOtpError] = useState(false);
  const [showLoader, setShowLoader] = useState(false);
  const [_otpCode, _setOtpCode] = useState('');
  const [isKeyboardVisible, setIsKeyboardVisible] = useState(false);
  const ref = useBlurOnFulfill({ _otpCode, cellCount: CELL_COUNT });
  const [getCellOnLayoutHandler] = useClearByFocusCell({
    _otpCode,
    _setOtpCode,
  });

  useEffect(() => {
    // Add keyboard event listeners
    const keyboardDidShowListener = Keyboard.addListener(
      'keyboardDidShow',
      () => {
        setIsKeyboardVisible(true); // Set keyboard visible
      },
    );
    const keyboardDidHideListener = Keyboard.addListener(
      'keyboardDidHide',
      () => {
        setIsKeyboardVisible(false); // Set keyboard hidden
      },
    );

    // Cleanup listeners on unmount
    return () => {
      keyboardDidShowListener.remove();
      keyboardDidHideListener.remove();
    };
  }, []);

  useEffect(() => {
    console.log('verify user props', props);
    getFcmToken();
    startTimer();

    return () => clearInterval(interval);
  }, []);

  const startTimer = () => {
    interval = setInterval(() => {
      setTimer(prev => prev - 1);
    }, 1000);
  };

  useEffect(() => {
    console.log('timer', timer);
    if (timer == 0) {
      clearInterval(interval);
    }
  }, [timer]);

  useEffect(() => {
    if (isOtpError) setIsOtpError(false);
  }, [_otpCode]);

  // ============ GET FCM Token ============
  const getFcmToken = async () => {
    const token = await messaging().getToken();
    console.log('fcmTokenGenerated', token);
    setFcmToken(token);
  };

  const handleSubmitOtp = otp => {
    console.log('otpEntered', otp, mobileNumber, moduleType, data, fcmToken);
    if (otp.length == 4) {
      console.log('checking module');
      moduleType === 'login' ? loginOTPVerify(otp) : newUserOtpVerify(otp);
    } else {
      setIsOtpError(true);
    }
  };

  const loginOTPVerify = async otp => {
    console.log('fcmToken----', fcmToken, otp);
    const BaseUrl = 'https://paapi.sayhey.co.in/api/'

    setShowLoader(true);
    const params = JSON.stringify({
      "phone": mobileNumber,
      "otp": otp,
      "deviceType": platformName,
      "fcmToken": fcmToken,
      "deviceId": await getDeviceId(),
      "platformName": "android"
    });
    await axios
      .post(
        `${BaseUrl}auth/verify-otp`,
        params,
        {
          headers: {
            'content-type': 'application/json',
            verificationId: data,
          },
        },
      )
      .then(res => {
        if (res.data.success === true) {
          console.log('user data', res.data);
          AsyncStorage.setItem('accessToken', res.data.accessToken);
          AsyncStorage.setItem('mobileNumber', mobileNumber);

          // AppsFlyerTracking
          appsFlyerLogEvent({ eventName: 'UserLoggedIn' });

          // this.props.navigation.replace('BottomNavigation');

          navigation.reset({
            index: 0,
            routes: [{ name: 'BottomNavigation' }],
          });
          setShowLoader(false);
        }
      })
      .catch(err => {
        setShowLoader(false);
        setIsOtpError(true);
      });
  };

  const newUserOtpVerify = async otp => {
    console.log('fcmTokenRegister----', fcmToken);
    setShowLoader(true);
    const params = JSON.stringify({
      // "UserId": 0,
    });
    axios
      .post(
        `${BaseUrl}sayhey/verifyOTP/${otp}?fcmToken=${fcmToken}&platform=${platformName}`,
        params,
        {
          headers: {
            'content-type': 'application/json',
            verificationId: data,
          },
        },
      )
      .then(res => {
        if (res.data.success === true) {
          navigation.replace('UserRegistration', {
            mobileNumber: mobileNumber,
            data: data,
          });
        }
        setShowLoader(false);
      })
      .catch(err => {
        console.log('register otp verify error', err);
        setShowLoader(false);
        // Alert.alert(
        //   'Error',
        //   err.response.data.message,
        //   [{ text: 'OK', onPress: () => null }],
        //   { cancelable: false },
        // );
        setMessage('Error: ' + err.response.data.message);
      });
  };

  const resendOTP = async () => {
    _setOtpCode('');
    setShowLoader(true);
    await axios
      .get(`${BaseUrl}sayhey/getOTP/${mobileNumber}`, {
        headers: {
          'content-type': 'application/json',
        },
      })
      .then(res => {
        if (res.data.success === true) {
          setData(res.data.data);
        }
        setShowLoader(false);
        setTimer(60);
        startTimer();
      })
      .catch(err => {
        setShowLoader(false);
      });
  };

  return (
    <ScrollView
      scrollEnabled={false}
      onPress={Keyboard.dismiss}
      keyboardShouldPersistTaps="handled">
      <BackgroundBlue
        width={width}
        height={height}
        style={{ zIndex: -1, elevation: -1, position: 'absolute' }}
      />
      {message && (
        <PopupAlert message={message} closePopup={() => setMessage(null)} />
      )}
      <KeyboardAvoidingView keyboardVerticalOffset={0} behavior="position">
        <View
          style={[
            styles.Conainer,
            {
              paddingTop:
                Platform.OS == 'android' && _otpCode.length > 0
                  ? width * 0.08 + StatusBar.currentHeight * 2
                  : Platform.OS == 'ios'
                  ? width * 0.08 * 2
                  : width * 0.08,
              paddingBottom: width * 0.08,
            },
          ]}>
          <View style={styles.section1}>
            {!isKeyboardVisible && (
              <View
                style={{
                  height: 280,
                  justifyContent: 'center',
                  alignItems: 'center',
                  marginTop: 40,
                }}>
                {/* <View style={{ flexDirection: 'row' }}>
                  <Image
                    style={{
                      width: 49,
                      height: 49,
                      margin: 30,
                    }}
                    source={require('../../assets/eclipseArt1.png')}
                  />
                  <Image
                    style={{
                      width: 80,
                      height: 80,
                      marginTop: 50,
                      marginLeft: 30,
                    }}
                    source={require('../../assets/eclipseArt2.png')}
                  />
                </View>
                <View
                  style={{
                    flexDirection: 'row',
                    justifyContent: 'space-around',
                    alignItems: 'center',
                  }}>
                  <Image
                    style={{
                      width: 73,
                      height: 73,
                      marginLeft: 30,
                    }}
                    source={require('../../assets/eclipseArt3.png')}
                  />
                  <Image
                    style={{
                      width: 55,
                      height: 72,
                      marginLeft: 80,
                    }}
                    source={require('../../assets/eclipseArt4.png')}
                  />
                </View> */}
                <Image
                  style={{
                    width: 240,
                    height: 211,
                  }}
                  source={require('../../assets/landing_illustration.png')}
                />
              </View>
            )}
          </View>
          <View style={styles.section2}>
            <View>
              <Text style={styles.heading1}>Hey there!</Text>
              <Text style={styles.subHeading}>It’s okay not to be okay</Text>
            </View>
          </View>
          <View style={styles.section3}>
            <View style={styles.section3Container}>
              <Text style={styles.infoText}>
                SayHey to an app that gets it. Enter your number to get started
                on your journey of wellbeing with our listeners, helpful
                community, and lots more.
              </Text>
              <View style={styles.otpMainViewStyle}>
                <CodeField
                  ref={ref}
                  value={_otpCode}
                  onChangeText={value => {
                    console.log(value.length);
                    _setOtpCode(value);
                    if (value.length === CELL_COUNT) {
                      handleSubmitOtp(value);
                    }
                  }}
                  cellCount={CELL_COUNT}
                  rootStyle={styles.otpFieldViewStyle}
                  keyboardType="number-pad"
                  textContentType="oneTimeCode"
                  renderCell={({ index, symbol, isFocused }) => (
                    <Text
                      key={index}
                      style={[
                        styles.otpTextStyle,
                        isFocused && styles.otpFieldfocusStyle,
                      ]}
                      // onLayout={getCellOnLayoutHandler(index)}
                    >
                      {symbol || (isFocused ? <Cursor /> : null)}
                    </Text>
                  )}
                />
              </View>
              {isOtpError === true && (
                <Text
                  style={[
                    GlobalStyle.ErrorText,
                    { width: '100%', textAlign: 'left', marginTop: 10 },
                  ]}>
                  That’s not quite right
                </Text>
              )}
              <View style={styles.timerResendContainer}>
                {timer > 0 ? (
                  <Text style={styles.timerText}>0 : {timer}</Text>
                ) : (
                  <Text style={styles.timerText}>Timer Expired</Text>
                )}
                {timer == 0 && (
                  <Pressable onPress={() => resendOTP()}>
                    <Text style={styles.resendText}>RESEND OTP</Text>
                  </Pressable>
                )}
              </View>
            </View>
          </View>
          <View style={styles.section4}>
            {showLoader ? (
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'center',
                  alignItems: 'center',
                  paddingVertical: 12,
                  paddingHorizontal: 16,
                  borderRadius: 12,
                }}>
                <ActivityIndicator color={Colors.primaryBlue950} size="small" />
              </View>
            ) : (
              <TouchableOpacity
                style={GlobalStyle.fullBtn}
                onPress={() => {
                  handleSubmitOtp(_otpCode);
                }}>
                <Text style={GlobalStyle.fullBtnText}>Submit OTP</Text>
              </TouchableOpacity>
            )}
            <AgreementInfo />
          </View>
        </View>
        {/* {showLoader && (
          <Provider>
            <Portal>
              <Modal
                animationType="slide"
                visible={true}
                transparent={true}
                onDismiss={() => setShowLoader(false)}
                style={styles.progerssDialogs}>
                <DotIndicator color={Colors.primaryBlue950} />
              </Modal>
            </Portal>
          </Provider>
        )} */}
      </KeyboardAvoidingView>
    </ScrollView>
  );
};

export default VerifyUserScreen;

const styles = StyleSheet.create({
  Conainer: {
    width: width,
    height: height,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    paddingLeft: width * 0.08,
    paddingRight: width * 0.08,
  },
  section1: {
    height: '40%',
    justifyContent: 'flex-start',
  },
  section2: {
    height: '15%',
    justifyContent: 'flex-start',
  },
  section3: {
    height: '25%',
    justifyContent: 'flex-start',
  },
  section4: {
    height: '15%',
    justifyContent: 'flex-end',
  },
  heading1: {
    fontSize: 24,
    marginBottom: 8,
    fontWeight: '700',
    color: Colors.heading1text,
  },
  subHeading: {
    fontSize: 16,
    fontWeight: '400',
    color: Colors.black,
  },
  infoText: { color: Colors.black },
  timerResendContainer: {
    display: 'flex',
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
  },
  timerText: { color: Colors.heading1text, fontWeight: '400' },
  resendText: { color: Colors.primaryBlue950, fontWeight: '600' },
  otpFieldViewStyle: {
    width: screenWidth - 48,
  },
  otpTextStyle: {
    width: screenWidth / 6,
    height: screenWidth / 6,
    justifyContent: 'center',
    alignItems: 'center',
    textAlign: 'center',
    textAlignVertical: 'center',
    lineHeight: screenWidth / 6,
    borderRadius: 10,
    backgroundColor: Colors.inputBackground,
    color: Colors.primaryBlue950,
    fontWeight: '600',
    fontSize: 34,
  },

  // OTP focus Style
  otpFieldfocusStyle: {
    backgroundColor: Colors.inputBackgroundFocus,
  },
  // OTP Main View Style
  otpMainViewStyle: {
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: '3%',
    marginTop: '5%',
  },
});
