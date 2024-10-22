import 'react-native-gesture-handler';
import React from 'react';
import {
  SafeAreaView,
  Platform,
  Text,
  Dimensions,
  StatusBar,
  Image,
  TouchableOpacity,
  ImageBackground,
  View,
  Alert,
  ScrollView,
  KeyboardAvoidingView,
  Keyboard,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { CommonActions } from '@react-navigation/native';
import messaging from '@react-native-firebase/messaging';
import CodeInput from 'react-native-confirmation-code-input';
import Carousel, { Pagination } from 'react-native-snap-carousel';
import axios from 'axios';
import ScreenAnalytics from '../../data/ScreenAnalytics';
import common from '../../data/common';
import styles from './style';
import ProgressDialog from '../../component/progress_dialog';
import { TouchableWithoutFeedback } from 'react-native-gesture-handler';
import appsFlyer from 'react-native-appsflyer';
import { appsFlyerLogEvent } from '../../services/AppsFlyerConfig';
const { width: viewportWidth } = Dimensions.get('window');

export default class VerifyUser extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      data: 0,
      mobileNumber: '',
      timer: 60,
      showAlert: false,
      isVisibleLogin: false,
      otp: '',
      moduleType: '',
      verificationId: '',
      bannerList: [],
      activeSlide: 0,
      fcmToken: '',
      platformName: '',
    };
  }

  componentDidMount() {
    ScreenAnalytics('VerifyUser');

    this.setState({
      mobileNumber: this.props.route.params.mobileNumber,
      data: this.props.route.params.data,
      verificationId: this.props.route.params.verificationId,
      moduleType: this.props.route.params.moduleType,
    });
    this.interval = setInterval(
      () => this.setState(prevState => ({ timer: prevState.timer - 1 })),
      1000,
    );

    this.GetFCMToken();
  }

  // ============ GET FCM Token ============
  GetFCMToken = async () => {
    try {
      const token = await messaging().getToken();
      const platformName = Platform.OS;
      this.setState({
        fcmToken: token,
        platformName: platformName,
      });
    } catch (e) { }
  };

  componentDidUpdate() {
    if (this.state.timer === 0) {
      clearInterval(this.interval);
    }
  }

  componentWillUnmount() {
    clearInterval(this.interval);
  }

  showAlert = () => {
    this.setState({
      showAlert: true,
    });
  };

  hideAlert = () => {
    this.setState({
      showAlert: false,
    });
  };

  inputFromChildComponent = (
    combinedValueArray,
    currentValue,
    refForTheCurrentValue,
  ) => {
    if (combinedValueArray.length === 4) {
      this.state.moduleType === 'login'
        ? this.LoginOTPVerify(combinedValueArray)
        : this.otpVerify(combinedValueArray);
      // this.props.navigation.navigate('multilinkbc');
      this.setState({
        otp: combinedValueArray,
      });
    } else {
      this.setState({
        isVisibleLogin: true,
        otp: '',
      });
    }
    // combinedValueArray.length === 6 ? this.setState({
    //     isVisibleLogin: true
    // }) : this.setState({
    //     isVisibleLogin: false
    // })
  };

  resendOTP() {
    this.showAlert();
    axios
      .get(`${common.getURL()}sayhey/getOTP/${this.state.mobileNumber}`, {
        headers: {
          'content-type': 'application/json',
        },
      })
      .then(res => {
        if (res.data.success === true) {
          // AsyncStorage.setItem('data', JSON.stringify(res.data.data));
          // this.props.navigation.navigate('VerifyUser', {
          //     mobileNumber: this.state.mobileNumber,
          //     data: res.data.data
          // });
          this.setState({
            data: res.data.data,
          });
        }
        setTimeout(() => {
          this.hideAlert();
        }, 1000);
      })
      .catch(err => {
        setTimeout(() => {
          this.hideAlert();
        }, 1000);
      });
  }

  otpVerify(otp) {
    console.log('fcmToken----', this.state.fcmToken);
    if (otp === '' || otp.length !== 4) {
      this.setState({
        isVisibleLogin: true,
      });
    } else {
      this.setState({
        isVisibleLogin: false,
        showAlert: true,
      });
      const params = JSON.stringify({
        // "UserId": 0,
      });
      axios
        .post(
          `${common.getURL()}sayhey/verifyOTP/${otp}?fcmToken=${this.state.fcmToken
          }&platform=${this.state.platformName}`,
          params,
          {
            headers: {
              'content-type': 'application/json',
              verificationId:
                this.state.moduleType === 'forgot'
                  ? this.state.verificationId
                  : this.state.data,
            },
          },
        )
        .then(res => {
          if (res.data.success === true) {
            if (this.state.moduleType === 'forgot') {
              this.props.navigation.replace('ResetPassword', {
                mobileNumber: this.state.mobileNumber,
                verificationId: this.props.route.params.verificationId,
                userId: this.props.route.params.data,
              });
            } else {
            

              this.props.navigation.replace('UserRegistration', {
                mobileNumber: this.state.mobileNumber,
                data: this.props.route.params.data,
              });
              setTimeout(() => {
                this.hideAlert();
              }, 1000);
            }
          }
          setTimeout(() => {
            this.hideAlert();
          }, 1000);
        })
        .catch(err => {
          setTimeout(() => {
            this.hideAlert();
          }, 1000);
          Alert.alert(
            'Error',
            err.response.data.message,
            [{ text: 'OK', onPress: () => null }],
            { cancelable: false },
          );
        });
    }
  }

  LoginOTPVerify(otp) {
    console.log('fcmToken----', this.state.fcmToken);

    if (otp === '' || otp.length !== 4) {
      this.setState({
        isVisibleLogin: true,
      });
    } else {
      this.setState({
        isVisibleLogin: false,
        showAlert: true,
      });
      const params = JSON.stringify({
        // "UserId": 0,
      });
      axios
        .get(
          `${common.getURL()}sayhey/verifyOTPForLogin/${this.state.mobileNumber
          }/${otp}?fcmToken=${this.state.fcmToken}&platform=${this.state.platformName
          }`,
          {
            headers: {
              'content-type': 'application/json',
              verificationId: this.state.data,
            },
          },
        )
        .then(res => {
          if (res.data.success === true) {
            console.log('user data',res.data)
            AsyncStorage.setItem('accessToken', res.data.data);
            AsyncStorage.setItem('mobileNumber', this.state.mobileNumber);
         
            // AppsFlyerTracking
            appsFlyerLogEvent({eventName:'UserLoggedIn'})

            // this.props.navigation.replace('BottomNavigation');

            this.props.navigation.reset({
              index: 0,
              routes: [{ name: 'BottomNavigation' }],
            });

            // this.props.navigation.dispatch(
            //   CommonActions.reset({
            //     index: 0,
            //     routes: [
            //       { name: 'SayHey' }, // Replace 'YourTargetScreen' with the name of the screen you want to navigate to
            //     ],
            //   }),
            // );
          }
        })
        .catch(err => {
          setTimeout(() => {
            this.hideAlert();
          }, 1000);
          Alert.alert(
            'Error',
            err.response.data.message,
            [{ text: 'OK', onPress: () => null }],
            { cancelable: false },
          );
        });
    }
  }

  renderImage = ({ item }) => (
    <View>
      <ImageBackground
        style={styles.userMobileRegisterLogo}
        resizeMode="contain"
        source={{ uri: item.imageName }}
      />
      <Text
        numberOfLines={2}
        ellipsizeMode="tail"
        style={styles.userMobileRegisterTitelText}
        allowFontScaling={false}>
        {item.title}
      </Text>
      <Text
        numberOfLines={2}
        ellipsizeMode="tail"
        style={styles.userMobileRegisterSubTitelText}
        allowFontScaling={false}>
        {item.subTitle}
      </Text>
    </View>
  );

  render() {
    const { showAlert, bannerList, activeSlide } = this.state;
    return (

      <View style={styles.safeAreaViewConainer}>
        <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
          <StatusBar backgroundColor={'#2E1730'} />
          <Image
            style={styles.logoImage}
            resizeMode="contain"
            source={require('../../../assets/icons/splash_logo.png')}
          />
          <Text style={styles.verifyOtpTitle} allowFontScaling={false}>
            Verify Phone
          </Text>
          <View style={{ flexDirection: 'row', marginTop: 15 }}>
            <Text style={styles.numberTitle} allowFontScaling={false}>
              code is sent to +91{' '}
              {this.state.mobileNumber === ''
                ? '0000000000'
                : this.state.mobileNumber}
            </Text>
          </View>
          <View style={styles.enterOTPView}>
            <CodeInput
              // ref="codeInputRef1"
              secureTextEntry={false}
              codeLength={4}
              className={'border'}
              space={5}
              size={60}
              containerStyle={{
                marginTop: 30,
              }}
              codeInputStyle={{
                borderWidth: 1,
                backgroundColor: 'white',
                borderColor: 'white',
                borderRadius: 10,
                elevation: 0,
                margin: 10
              }}
              activeColor="#000"
              inactiveColor="#161d6f"
              autoFocus={true}
              keyboardType={'number-pad'}
              inputPosition="center"
              textContentType="oneTimeCode"
              // onChangeText={(code) => this.inputFromChildComponent(code)}
              onFulfill={code => this.inputFromChildComponent(code)}

            />
          </View>
          {this.state.isVisibleLogin === true ? (
            <Text style={styles.validPostcode1} allowFontScaling={false}>
              Enter OTP
            </Text>
          ) : null}
          <TouchableOpacity
            style={styles.loginButton}
            onPress={() => {
              this.state.moduleType === 'login'
                ? this.LoginOTPVerify(this.state.otp)
                : this.otpVerify(this.state.otp);
            }}>
            <Text style={styles.loginButtonText} allowFontScaling={false}>
              Verify
            </Text>
          </TouchableOpacity>
          <View style={styles.secoundViewContainer}>
            <Text style={styles.resendCodeTextTeg} allowFontScaling={false}>
              didn't receive code?{' '}
            </Text>
            {this.state.timer === 0 ? (
              <TouchableOpacity
                onPress={() => {
                  this.resendOTP();
                }}>
                <Text style={styles.resendTextTeg} allowFontScaling={false}>
                  Request Again
                </Text>
              </TouchableOpacity>
            ) : (
              <Text style={styles.timerTextTeg} allowFontScaling={false}>
                {this.state.timer} second
              </Text>
            )}
          </View>
          {Platform.OS == 'ios' && <KeyboardAvoidingView behavior={'padding'} />}
          {showAlert && (
            <ProgressDialog
              onDismiss={() => {
                this.setState({ showAlert: false });
              }}
              color={'white'}
            />
          )}
        </TouchableWithoutFeedback>
      </View>
    );
  }
}
