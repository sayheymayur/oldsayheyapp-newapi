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
  Alert,
  ScrollView,
  BackHandler,
  KeyboardAvoidingView,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import ScreenAnalytics from '../../data/ScreenAnalytics';
import common from '../../data/common';
import ProgressDialog from '../../component/progress_dialog';
import SuccessErrorDailog from '../../component/success_error_dailog';
import styles from './style';
import Header from '../../component/header';
const { width, height } = Dimensions.get('window');

export default class ChangePassword extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      mobileNumber: '',
      sessionId: '',
      data: 0,
      oldPassword: '',
      password: '',
      showOldPassword: true,
      showPassword: true,
      confirmPassword: '',
      showConfirmPassword: true,
      showAlert: false,
      isErrorPassword: false,
      isErrorOldPassword: false,
      isErrorConfirmPassword: false,
      errorConfirmPasswordText: 'Enter confirm password',
      userId: 0,
      showMessageDialog: false,
      responseMessage: '',
      responseStatus: false,
    };
    this.back_Button_Press = this.back_Button_Press.bind(this);
  }

  componentDidMount() {
    ScreenAnalytics('ChangePassword');

    BackHandler.addEventListener('hardwareBackPress', this.back_Button_Press);
    AsyncStorage.getItem('accessToken').then(session => {
      this.setState({
        sessionId: session,
      });
    });
  }

  componentWillUnmount() {
    BackHandler.removeEventListener(
      'hardwareBackPress',
      this.back_Button_Press,
    );
  }

  back_Button_Press = () => {
    this.props.navigation.goBack(null);
    return true;
  };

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

  handlePassword = password => {
    let newState = {
      showPassword: this.state.showPassword,
      password: password,
    };
    this.setState(newState);
    // this.props.callback(password); // used to return the value of the password to the caller class, skip this if you are creating this view in the caller class itself
  };

  handleOldPassword = password => {
    let newState = {
      showOldPassword: this.state.showOldPassword,
      oldPassword: password,
    };
    this.setState(newState);
    // this.props.callback(password); // used to return the value of the password to the caller class, skip this if you are creating this view in the caller class itself
  };

  handleConfirmPassword = password => {
    let newState = {
      showConfirmPassword: this.state.showConfirmPassword,
      confirmPassword: password,
    };
    this.setState(newState);
    // this.props.callback(password); // used to return the value of the password to the caller class, skip this if you are creating this view in the caller class itself
  };

  _changeIcon = () => {
    let newState;
    if (this.state.showPassword) {
      newState = {
        showPassword: false,
        password: this.state.password,
      };
    } else {
      newState = {
        showPassword: true,
        password: this.state.password,
      };
    }
    // set new state value
    this.setState(newState);
  };

  _changeOldPasswordIcon = () => {
    let newState;
    if (this.state.showOldPassword) {
      newState = {
        showOldPassword: false,
        oldPassword: this.state.oldPassword,
      };
    } else {
      newState = {
        showOldPassword: true,
        oldPassword: this.state.oldPassword,
      };
    }
    // set new state value
    this.setState(newState);
  };

  _changeConfirmPasswordIcon = () => {
    let newState;
    if (this.state.showConfirmPassword) {
      newState = {
        showConfirmPassword: false,
        confirmPassword: this.state.confirmPassword,
      };
    } else {
      newState = {
        showConfirmPassword: true,
        password: this.state.confirmPassword,
      };
    }
    // set new state value
    this.setState(newState);
  };

  getResetPassword() {
    let newState;
    if (this.state.oldPassword === '') {
      newState = {
        isErrorOldPassword: true,
      };
    } else if (this.state.oldPassword.length < 6) {
      newState = {
        isErrorOldPassword: true,
      };
    } else if (this.state.password === '') {
      newState = {
        isErrorPassword: true,
        isErrorOldPassword: false,
      };
    } else if (this.state.password.length < 6) {
      newState = {
        isErrorPassword: true,
        isErrorOldPassword: false,
      };
    } else if (this.state.confirmPassword === '') {
      newState = {
        isErrorPassword: false,
        isErrorConfirmPassword: true,
        isErrorOldPassword: false,
        errorConfirmPasswordText: 'Enter minimum 6 character confirm password',
      };
    } else if (this.state.confirmPassword.length < 6) {
      newState = {
        isErrorPassword: false,
        isErrorConfirmPassword: true,
        isErrorOldPassword: false,
        errorConfirmPasswordText: 'Enter minimum 6 character confirm password',
      };
    } else if (this.state.password !== this.state.confirmPassword) {
      newState = {
        isErrorOldPassword: false,
        isErrorPassword: false,
        isErrorConfirmPassword: true,
        errorConfirmPasswordText: 'Password do not match!',
      };
    } else {
      newState = {
        isErrorOldPassword: false,
        isErrorPassword: false,
        isErrorConfirmPassword: false,
      };
      this.showAlert();
      const params = JSON.stringify({
        oldPassword: this.state.oldPassword,
        newPassword: this.state.password,
      });
      axios
        .post(`${common.getURL()}sayhey/changePassword`, params, {
          headers: {
            'content-type': 'application/json',
            Authorization: `Bearer ${this.state.sessionId}`,
          },
        })
        .then(res => {
          if (res.data.success === true) {
            newState = {
              responseMessage: res.data.message,
              responseStatus: res.data.success,
              showMessageDialog: true,
              showAlert: false,
            };
          } else {
            newState = {
              responseStatus: res.data.success,
              responseMessage: 'Please try again later!',
              showMessageDialog: true,
              showAlert: false,
            };
          }
          setTimeout(() => {
            this.setState(newState);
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
    this.setState(newState);
  }

  userLogout() {
    axios
      .get(`${common.getURL()}sayhey/logoutUser`, {
        headers: {
          'content-type': 'application/json',
          Authorization: `Bearer ${this.state.sessionId}`,
        },
      })
      .then(res => {
        if (res.data.success === true) {
          AsyncStorage.clear();
          AsyncStorage.removeItem('userName');
          AsyncStorage.removeItem('sessionId');
          AsyncStorage.removeItem('profilePhoto');
          this.setState({
            userName: '',
            profilePhoto: '',
            sessionId: '',
          });
          this.props.navigation.replace('UserLogin');
        }
        //   setTimeout(() => { this.hideAlert(); }, 1000);
      })
      .catch(err => {
        //   setTimeout(() => { this.hideAlert(); }, 1000);
        Alert.alert(
          'Error',
          err.response.data.message,
          [{ text: 'OK', onPress: () => null }],
          { cancelable: false },
        );
      });
    setTimeout(() => {
      this.hideAlert();
    }, 1000);
  }

  render() {
    const {
      showAlert,
      oldPassword,
      password,
      showPassword,
      showOldPassword,
      isErrorPassword,
      isErrorOldPassword,
      confirmPassword,
      showConfirmPassword,
      isErrorConfirmPassword,
      errorConfirmPasswordText,
      showMessageDialog,
      responseMessage,
      responseStatus,
    } = this.state;
    return (
      <SafeAreaView style={styles.safeAreaViewConainer}>
        <StatusBar backgroundColor={'#2E1730'} />
        <Image
          style={styles.logoImage}
          resizeMode="contain"
          source={require('../../../assets/icons/splash_logo.png')}
        />
        <View style={styles.viewHeaderContainerChange}>
          <TouchableOpacity
            onPress={() => {
              this.props.navigation.goBack(null);
            }}>
            <Image
              style={styles.backImageTag}
              source={require('../../../assets/icons/ic_arrow_left.png')}
              resizeMode={'contain'}
            />
          </TouchableOpacity>
          <Text
            style={styles.changeHeaderTitleTextTag}
            numberOfLines={1}
            ellipsizeMode="tail"
            allowFontScaling={false}>
            Change Password
          </Text>
        </View>
        <ScrollView showsVerticalScrollIndicator={false}>
          <Text style={styles.forgotTextTitle} allowFontScaling={false}>
            Your new password must be different form previously used passwords.
          </Text>
          <View style={styles.userNameViewErrorReset}>
            <View style={styles.userPassword}>
              <TextInput
                placeholder="Old password"
                inlineImagePadding={100}
                keyboardType="default"
                value={oldPassword}
                keyboardAppearance="default"
                fontFamily="Nunito-Regular"
                underlineColorAndroid="transparent"
                activeUnderlineColor="#0000000"
                placeholderTextColor="#8A8A8A"
                secureTextEntry={showOldPassword}
                onChangeText={this.handleOldPassword}
                password={true}
                style={styles.userMobileRegisterTextInput}
                allowFontScaling={false}></TextInput>
              <TouchableOpacity
                onPress={() => {
                  this._changeOldPasswordIcon();
                }}>
                <Image
                  style={{ width: 20, height: 20, marginRight: 10 }}
                  source={
                    showOldPassword === true
                      ? require('../../../assets/icons/ic_pwd_hidden.png')
                      : require('../../../assets/icons/ic_pwd_show.png')
                  } // onPress={() => this._changeIcon()}
                />
              </TouchableOpacity>
            </View>
            {isErrorOldPassword === true ? (
              <Text style={styles.validPostcode} allowFontScaling={false}>
                Enter minimum 6 character old password
              </Text>
            ) : null}
          </View>
          <View style={styles.userNameViewError}>
            <View style={styles.userPassword}>
              <TextInput
                placeholder="New password"
                inlineImagePadding={100}
                keyboardType="default"
                value={password}
                keyboardAppearance="default"
                fontFamily="Nunito-Regular"
                underlineColorAndroid="transparent"
                activeUnderlineColor="#0000000"
                placeholderTextColor="#8A8A8A"
                secureTextEntry={showPassword}
                onChangeText={this.handlePassword}
                password={true}
                style={styles.userMobileRegisterTextInput}
                allowFontScaling={false}></TextInput>
              <TouchableOpacity
                onPress={() => {
                  this._changeIcon();
                }}>
                <Image
                  style={{ width: 20, height: 20, marginRight: 10 }}
                  source={
                    showPassword === true
                      ? require('../../../assets/icons/ic_pwd_hidden.png')
                      : require('../../../assets/icons/ic_pwd_show.png')
                  } // onPress={() => this._changeIcon()}
                />
              </TouchableOpacity>
            </View>
            {isErrorPassword === true ? (
              <Text style={styles.validPostcode} allowFontScaling={false}>
                Enter minimum 6 character new password
              </Text>
            ) : null}
          </View>
          <View style={styles.userPasswordViewError}>
            <View style={styles.userPassword}>
              <TextInput
                placeholder="Confirm password"
                inlineImagePadding={100}
                keyboardType="default"
                value={confirmPassword}
                keyboardAppearance="default"
                fontFamily="Nunito-Regular"
                underlineColorAndroid="transparent"
                activeUnderlineColor="#0000000"
                placeholderTextColor="#8A8A8A"
                secureTextEntry={showConfirmPassword}
                onChangeText={this.handleConfirmPassword}
                password={true}
                style={styles.userMobileRegisterTextInput}
                allowFontScaling={false}></TextInput>
              <TouchableOpacity
                onPress={() => {
                  this._changeConfirmPasswordIcon();
                }}>
                <Image
                  style={{ width: 20, height: 20, marginRight: 10 }}
                  source={
                    showConfirmPassword === true
                      ? require('../../../assets/icons/ic_pwd_hidden.png')
                      : require('../../../assets/icons/ic_pwd_show.png')
                  } // onPress={() => this._changeIcon()}
                />
              </TouchableOpacity>
            </View>
            {isErrorConfirmPassword === true ? (
              <Text style={styles.validPostcode} allowFontScaling={false}>
                {errorConfirmPasswordText}
              </Text>
            ) : null}
          </View>
          <TouchableOpacity
            style={styles.forgotButton}
            onPress={() => {
              this.getResetPassword();
            }}>
            <Text style={styles.loginButtonText} allowFontScaling={false}>
              Change
            </Text>
          </TouchableOpacity>
        </ScrollView>
        {Platform.OS == 'ios' && <KeyboardAvoidingView behavior={'padding'} />}
        {showMessageDialog && (
          <SuccessErrorDailog
            onDismiss={() => {
              this.setState({
                showMessageDialog: true,
              });
            }}
            titleMsg={responseStatus === true ? 'Success' : 'Failed'}
            imagePath={
              responseStatus === true
                ? require('../../../assets/icons/check_circle.gif')
                : require('../../../assets/icons/ic_cancel.gif')
            }
            responseMessage={responseMessage}
            onPress={() => {
              this.userLogout();
            }}
          />
        )}
        {showAlert && (
          <ProgressDialog
            onDismiss={() => {
              this.setState({ showAlert: false });
            }}
            color={'white'}
          />
        )}
      </SafeAreaView>
    );
  }
}
