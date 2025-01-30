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
  TextInput,
  Modal,
  Alert,
  ScrollView,
  KeyboardAvoidingView,
  BackHandler,
  PermissionsAndroid,
  TouchableWithoutFeedback,
  Keyboard,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { DotIndicator } from 'react-native-indicators';
import { Portal, Provider } from 'react-native-paper';
import Carousel, { Pagination } from 'react-native-snap-carousel';
import ScreenAnalytics from '../../data/ScreenAnalytics';
import common from '../../data/common';
import styles from './style';
import { screenName } from '../../theme';
const { width: viewportWidth } = Dimensions.get('window');

export default class UserMobileRegister extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      mobileNumber: '',
      isMobileNumberError: false,
      showAlert: false,
      bannerList: [],
      activeSlide: 0,
    };
  }

  componentDidMount() {
    // this.getBannerList();

    ScreenAnalytics('UserMobileRegister');

    this.mobileRef.focus();
    BackHandler.addEventListener('hardwareBackPress', this.handleBackButton);
    // this.CheckAppPermission();
  }
  componentWillUnmount() {
    BackHandler.removeEventListener('hardwareBackPress', this.handleBackButton);
  }

  CheckAppPermission = async () => {
    if (Platform.OS === 'android') {
      try {
        const userResponse = await PermissionsAndroid.requestMultiple([
          'android.permission.POST_NOTIFICATIONS',
          'android.permission.RECORD_AUDIO',
        ]);
        return userResponse;
      } catch (error) {}
    }
  };

  handleBackButton = () => {
    BackHandler.exitApp();
    return true;
  };

  getBannerList() {
    this.showAlert();
    axios
      .get(`${common.getURL()}sayhey/getBannerList`, {
        headers: {
          'content-type': 'application/json',
        },
      })
      .then(res => {
        if (res.data.success === true) {
          this.setState({
            bannerList: res.data.data,
          });
          setTimeout(() => {
            this.hideAlert();
          }, 1000);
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

  validUserLogin() {
    const phoneNumberRegex = /^[0-9]{10}$/;
    if (this.state.mobileNumber === '') {
      this.setState({
        isMobileNumberError: true,
      });
    } else if (!phoneNumberRegex.test(this.state.mobileNumber)) {
      this.setState({
        isMobileNumberError: true,
      });
      return;
    } else {
      this.setState({
        isMobileNumberError: false,
      });
      this.showAlert();
      // this.userLogin();
      this.checkExistingUser();
    }
  }

  userLoginWithUserName() {
    this.props.navigation.navigate('UserRegistration', {
      mobileNumber: '1234567890',
      data: '',
    });
    //    this.props.navigation.navigate('UserLogin');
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

  checkExistingUser() {
    axios
      .get(
        `${common.getURL()}sayhey/getOTPForLogin/${this.state.mobileNumber}`,
        {
          headers: {
            'content-type': 'application/json',
          },
        },
      )
      .then(res => {
        if (res.data.success === true) {
          res.data.message !== 'success'
            ? this.checkValidUser()
            : this.props.navigation.navigate('VerifyUser', {
                mobileNumber: this.state.mobileNumber,
                data: res.data.data,
                verificationId: 0,
                moduleType: 'login',
              });
          setTimeout(() => {
            this.hideAlert();
          }, 1000);
        } else {
          res.data.message !== 'success'
            ? this.checkValidUser()
            : this.props.navigation.navigate('VerifyUser', {
                mobileNumber: this.state.mobileNumber,
                data: res.data.data,
                verificationId: 0,
                moduleType: 'login',
              });
          setTimeout(() => {
            this.hideAlert();
          }, 1000);
        }
      })
      .catch(err => {
        err.response.data.message !== 'success'
          ? this.checkValidUser()
          : this.props.navigation.navigate('VerifyUser', {
              mobileNumber: this.state.mobileNumber,
              data: res.data.data,
              verificationId: 0,
              moduleType: 'login',
            });
        setTimeout(() => {
          this.hideAlert();
        }, 1000);
      });
  }

  checkValidUser() {
    axios
      .get(`${common.getURL()}sayhey/getOTP/${this.state.mobileNumber}`, {
        headers: {
          'content-type': 'application/json',
        },
      })
      .then(res => {
        if (res.data.success === true) {
          // AsyncStorage.setItem('data', res.data.data);
          this.props.navigation.navigate('VerifyUser', {
            mobileNumber: this.state.mobileNumber,
            data: res.data.data,
            verificationId: 0,
            moduleType: 'register',
          });
          setTimeout(() => {
            this.hideAlert();
          }, 1000);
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

  // ===============  Only Number Input ===============
  HandleNumericInput = text => {
    // Use a regular expression to allow only numeric input
    const numericOnly = text.replace(/[^0-9]/g, '');

    this.setState({ mobileNumber: numericOnly });
  };

  render() {
    const {
      showAlert,
      mobileNumber,
      isMobileNumberError,
      bannerList,
      activeSlide,
    } = this.state;
    return (
      <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
        <ImageBackground style={styles.safeAreaViewConainer}>
          <StatusBar backgroundColor={'#2E1730'} />
          <Image
            style={styles.logoImage}
            resizeMode="contain"
            source={require('../../../assets/icons/splash_logo.png')}
          />
          <Image
            style={styles.login_logo}
            resizeMode="contain"
            source={require('../../../assets/icons/login_logo.png')}
          />
          {/* <ScrollView showsVerticalScrollIndicator={false}> */}
          {/* <Text style={styles.userMobileRegisterMobileNumberText} allowFontScaling={false}>Let’s get started! Enter your mobile number</Text> */}
          <View style={styles.userNameViewError}>
            <View style={styles.userNameView}>
              <Text
                style={styles.userMobileRegisterMobileNumberText}
                allowFontScaling={false}>
                +91
              </Text>
              <TextInput
                ref={ref => (this.mobileRef = ref)}
                placeholder="Mobile Number"
                value={mobileNumber}
                keyboardType={'phone-pad'}
                fontFamily="Nunito-Regular"
                underlineColor="transparent"
                maxLength={15}
                activeUnderlineColor="#0000000"
                placeholderTextColor="#8A8A8A"
                onChangeText={text => this.HandleNumericInput(text)}
                style={styles.userMobileRegisterTextInput}
                allowFontScaling={false}
              />
            </View>
            {isMobileNumberError === true ? (
              <Text style={styles.validPostcode} allowFontScaling={false}>
                Enter Valid Mobile Number
              </Text>
            ) : null}
          </View>
          <TouchableOpacity
            style={styles.loginButton}
            activeOpacity={0.7}
            onPress={() => {
              this.validUserLogin();
            }}>
            <Text style={styles.loginButtonText} allowFontScaling={false}>
              Continue
            </Text>
          </TouchableOpacity>
          <View
            style={{
              display: 'flex',
              flexDirection: 'row',
              width: '100%',
              marginTop: 5,
              justifyContent: 'flex-start',
              alignItems: 'flex-start',
            }}
            activeOpacity={0.7}
            onPress={() => {
              this.props.navigation.navigate('GlobleWebView', {
                callToAction: 'https://sayhey.co.in/privacy',
              });
            }}>
            <Text
              style={[
                styles.loginWithUserNameText,
                { color: '#CACACA', fontSize: 12 },
              ]}
              allowFontScaling={false}>
              by continuing, you agree to our
            </Text>

            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() => {
                this.props.navigation.navigate('GlobleWebView', {
                  callToAction: 'https://sayhey.co.in/terms/',
                });
              }}>
              <Text
                style={[
                  styles.loginWithUserNameText,
                  {
                    marginLeft: 5,
                    fontSize: 12,
                    color: '#3185FC',
                  },
                ]}
                allowFontScaling={false}>
                terms
              </Text>
            </TouchableOpacity>
            <Text
              style={[
                styles.loginWithUserNameText,
                {
                  marginBottom: 0,
                  marginLeft: 5,
                  marginRight: 5,
                  color: '#CACACA',
                  fontSize: 12,
                },
              ]}
              allowFontScaling={false}>
              and
            </Text>
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() => {
                this.props.navigation.navigate('GlobleWebView', {
                  callToAction: 'https://sayhey.co.in/privacy/',
                });
              }}>
              <Text
                style={[
                  styles.loginWithUserNameText,
                  {
                    marginLeft: 0,
                    marginBottom: 0,
                    color: '#3185FC',
                    fontSize: 12,
                  },
                ]}
                allowFontScaling={false}>
                privacy policy
              </Text>
            </TouchableOpacity>
          </View>

          {/* <TouchableOpacity style={[styles.loginWithUserNameButton1,{alignItems:"flex-end",paddingRight:"5%"}]} activeOpacity={.7} onPress={() => {
                        this.userLoginWithUserName();
                    }}>
                        <Text style={styles.loginWithUserNameText} allowFontScaling={false}>Login using user name?</Text>
                    </TouchableOpacity> */}

          {/* <TouchableOpacity
            style={styles.loginButton}
            activeOpacity={0.7}
            onPress={() => {
              this.props.navigation.navigate(screenName.BottomNavigation);
              // this.props.navigation.navigate(screenName.BottomNavigation, {
              //   screen: 'SayHey',
              // });
              // this.props.navigation.replace('WelcomeTo');
            }}>
            <Text style={styles.loginButtonText} allowFontScaling={false}>
              Login as Guest
            </Text>
          </TouchableOpacity> */}
          {/* </ScrollView> */}
          {Platform.OS == 'ios' && (
            <KeyboardAvoidingView behavior={'padding'} />
          )}
          {showAlert && (
            // <ProgressDialog
            //     onDismiss={() => {
            //         this.setState({ showAlert: false, })
            //     }} />
            <Provider>
              <Portal>
                <Modal
                  animationType="slide"
                  visible={true}
                  transparent={true}
                  onDismiss={() => {
                    this.setState({ showAlert: false });
                  }}
                  style={styles.progerssDialogs}>
                  <DotIndicator color="#fff" />
                </Modal>
              </Portal>
            </Provider>
          )}
        </ImageBackground>
      </TouchableWithoutFeedback>
    );
  }
}
