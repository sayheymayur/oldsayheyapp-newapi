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

const { width, height } = Dimensions.get('window');
const screenWidth = Dimensions.get('screen').width;
const CELL_COUNT = 4;
let interval;

const VerifyUserScreen = props => {
  const navigation = useNavigation();
  const [timer, setTimer] = useState(60);
  const [moduleType, setModuleType] = useState(props.route.params.moduleType);
  const [mobileNumber, setMobileNumber] = useState(
    props.route.params.mobileNumber,
  );
  const [data, setData] = useState(props.route.params.data);
  const [fcmToken, setFcmToken] = useState('');
  const [platformName, setPlatformName] = useState(Platform.OS);
  const [isMobileNumberError, setIsMobileNumberError] = useState(false);
  const [showLoader, setShowLoader] = useState(false);
  const [_otpCode, _setOtpCode] = useState('');
  const ref = useBlurOnFulfill({ _otpCode, cellCount: CELL_COUNT });
  const [getCellOnLayoutHandler] = useClearByFocusCell({
    _otpCode,
    _setOtpCode,
  });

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

  // ============ GET FCM Token ============
  const getFcmToken = async () => {
    const token = await messaging().getToken();
    console.log('fcmTokenGenerated', token);
    setFcmToken(token);
  };

  const handleSubmitOtp = () => {
    console.log(
      'otpEntered',
      _otpCode,
      mobileNumber,
      moduleType,
      data,
      fcmToken,
    );
    if (_otpCode.length == 4) {
      console.log('checking module');
      moduleType === 'login'
        ? loginOTPVerify(_otpCode)
        : newUserOtpVerify(_otpCode);
    }
  };

  const loginOTPVerify = async otp => {
    console.log('fcmToken----', fcmToken);

    setShowLoader(true);
    const params = JSON.stringify({});
    await axios
      .get(
        `${BaseUrl}sayhey/verifyOTPForLogin/${mobileNumber}/${otp}?fcmToken=${fcmToken}&platform=${platformName}`,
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
          AsyncStorage.setItem('accessToken', res.data.data);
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
        Alert.alert(
          'Error',
          err.response.data.message,
          [{ text: 'OK', onPress: () => null }],
          { cancelable: false },
        );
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
        Alert.alert(
          'Error',
          err.response.data.message,
          [{ text: 'OK', onPress: () => null }],
          { cancelable: false },
        );
      });
  };

  const resendOTP = async () => {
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
      <KeyboardAvoidingView behavior="position">
        <View style={styles.Conainer}>
          <View
            style={{
              height: '35%',
              marginTop: Platform.OS == 'ios' ? 20 : 80,
            }}>
            <View
              style={{
                backgroundColor: '#8DBBCE1A',
                height: 200,
              }}></View>
          </View>
          <View
            style={{
              height: '10%',
            }}>
            <View>
              <Text
                style={{
                  fontSize: 24,
                  fontWeight: 'bold',
                  color: 'black',
                }}>
                Hey there!
              </Text>
              <Text
                style={{
                  fontSize: 16,
                  fontWeight: '400',
                  color: 'black',
                }}>
                It’s okay not to be okay
              </Text>
            </View>
          </View>
          <View
            style={{
              justifyContent: 'center',
              height: '25%',
            }}>
            <View style={styles.userNameViewError}>
              <Text style={{ color: 'black' }}>
                SayHey to an app that gets it. Enter your number to get started
                on your journey of wellbeing with our listeners, helpful
                community, and lots more.
              </Text>
              <View style={styles.otpMainViewStyle}>
                <CodeField
                  ref={ref}
                  value={_otpCode}
                  onChangeText={_setOtpCode}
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
              <View
                style={{
                  display: 'flex',
                  width: '100%',
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginTop: 10,
                }}>
                {timer > 0 ? (
                  <Text style={{ color: '#1D1B20', fontWeight: 400 }}>
                    0 : {timer}
                  </Text>
                ) : (
                  <Text style={{ color: '#1D1B20', fontWeight: 400 }}>
                    Timer Expired
                  </Text>
                )}
                {timer == 0 && (
                  <Pressable onPress={() => resendOTP()}>
                    <Text style={{ color: '#0A3047', fontWeight: 600 }}>
                      RESEND OTP
                    </Text>
                  </Pressable>
                )}
              </View>
            </View>
          </View>
          <View
            style={{
              height: '15%',
              display: 'flex',
              justifyContent: 'flex-end',
            }}>
            <View>
              <TouchableOpacity
                style={styles.loginButton}
                activeOpacity={0.7}
                onPress={() => handleSubmitOtp()}>
                <Text style={styles.loginButtonText}>Submit OTP</Text>
              </TouchableOpacity>
              <Text
                style={{
                  marginTop: 10,
                  fontSize: 10,
                  textAlign: 'center',
                }}>
                By proceeding, you agree to our super straightforward terms and
                privacy policy.
              </Text>
            </View>
          </View>
        </View>
        {showLoader && (
          <Provider>
            <Portal>
              <Modal
                animationType="slide"
                visible={true}
                transparent={true}
                onDismiss={() => setShowLoader(false)}
                style={styles.progerssDialogs}>
                <DotIndicator color={Colors.PrimaryBlue} />
              </Modal>
            </Portal>
          </Provider>
        )}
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

    padding: width * 0.08,
    paddingTop: Platform.OS == 'ios' ? width * 0.08 : 0,
    paddingBottom: Platform.OS == 'ios' ? width * 0.08 : 0,
  },
  userNameView: {
    height: 60,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    alignContent: 'center',
    alignSelf: 'center',
    borderRadius: 5,
    borderWidth: 1,
    backgroundColor: '#E8EFF380',
    borderColor: '#E8EFF380',
    marginTop: 20,
  },
  userNameViewError: {
    width: '100%',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  userMobileRegisterMobileNumberText: {
    color: 'black',
    alignContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    fontSize: 16,
    lineHeight: 19,
    textAlign: 'center',
    marginLeft: 20,
  },
  userMobileRegisterTextInput: {
    top: 0,
    color: '#121212',
    height: 58,
    flex: 1,
    borderRadius: 5,
    borderWidth: 0,
    borderColor: 'transparent',
    textAlign: 'left',
    backgroundColor: 'transparent',
    lineHeight: 22,
    fontSize: 16,
    left: 10,
    right: 10,
    marginRight: 20,
  },
  validPostcode: {
    color: '#FF0000',
    justifyContent: 'flex-start',
    alignContent: 'flex-start',
    textAlign: 'left',
    alignItems: 'flex-start',
    marginTop: 5,
  },
  loginButton: {
    width: width - 48,
    height: screenWidth / 8,
    alignContent: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    borderRadius: 5,
    marginTop: 20,
    marginBottom: 0,
    borderWidth: 1,
    borderColor: '#C4C4C4',
  },
  loginButtonText: {
    color: 'black',
    fontSize: 16,
    lineHeight: 22,
    textAlign: 'center',
    alignContent: 'center',
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
  },
  otpFieldViewStyle: {
    width: screenWidth - 48,
  },
  // OTP text field View Style
  otpTextStyle: {
    textAlign: 'center',
    textAlignVertical: 'center',
    width: screenWidth / 6,
    height: screenWidth / 6,
    justifyContent: 'center',
    alignItems: 'center',
    textAlign: 'center',
    textAlignVertical: 'center',
    lineHeight: 50,
    borderRadius: 10,
    backgroundColor: Colors.InputBackground,
    overflow: 'hidden',
    color: '#000',
    fontSize: 34,
  },

  // OTP focus Style
  otpFieldfocusStyle: {
    backgroundColor: Colors.InputBackgroundFocus,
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
