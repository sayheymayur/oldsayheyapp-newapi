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

export default class ResetPassword extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      mobileNumber: '',
      data: 0,
      password: '',
      showPassword: true,
      confirmPassword: '',
      showConfirmPassword: true,
      showAlert: false,
      isErrorPassword: false,
      isErrorConfirmPassword: false,
      errorConfirmPasswordText: 'Enter confirm password',
      userId: 0,
      showMessageDialog: false,
      responseMessage: '',
      responseStatus: false,
    };
  }

  componentDidMount() {
    ScreenAnalytics('ResetPassword');

    this.setState({
      userId: this.props.route.params.userId,
      // data: this.props.route.params.data,
    });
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

  handlePassword = password => {
    let newState = {
      showPassword: this.state.showPassword,
      password: password,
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
    if (this.state.password === '') {
      newState = {
        isErrorPassword: true,
      };
    } else if (this.state.password.length < 6) {
      newState = {
        isErrorPassword: true,
      };
    } else if (this.state.confirmPassword === '') {
      newState = {
        isErrorPassword: false,
        isErrorConfirmPassword: true,
        errorConfirmPasswordText: 'Enter minimum 6 character confirm password',
      };
    } else if (this.state.confirmPassword.length < 6) {
      newState = {
        isErrorPassword: false,
        isErrorConfirmPassword: true,
        errorConfirmPasswordText: 'Enter minimum 6 character confirm password',
      };
    } else if (this.state.password !== this.state.confirmPassword) {
      newState = {
        isErrorPassword: false,
        isErrorConfirmPassword: true,
        errorConfirmPasswordText: 'Password do not match!',
      };
    } else {
      newState = {
        isErrorPassword: false,
        isErrorConfirmPassword: false,
      };
      this.showAlert();
      const params = JSON.stringify({
        userId: this.state.userId,
        password: this.state.password,
      });
      axios
        .post(`${common.getURL()}sayhey/resetPassword`, params, {
          headers: {
            'content-type': 'application/json',
          },
        })
        .then(res => {
          if (res.data.success === true) {
            // let verificationId = 0, userId = 0;
            // verificationId = res.data.data.verificationId;
            // userId = res.data.data.userId
            // this.props.navigation.navigate('ResetPassword', {
            //     mobileNumber: this.state.emailId,
            //     verificationId: verificationId,
            //     userId: userId,
            // });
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

  render() {
    const {
      showAlert,
      password,
      showPassword,
      isErrorPassword,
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
        <Text style={styles.forgotTextMainTitle} allowFontScaling={false}>
          Reset password
        </Text>
        <ScrollView showsVerticalScrollIndicator={false}>
          <Text style={styles.forgotTextTitle} allowFontScaling={false}>
            Your new password must be different form previously used passwords.
          </Text>
          <View style={styles.userNameViewErrorReset}>
            <View style={styles.userPassword}>
              <TextInput
                placeholder="Password"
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
                Enter minimum 6 character password
              </Text>
            ) : null}
          </View>
          <View style={styles.userPasswordViewError}>
            <View style={styles.userPassword}>
              <TextInput
                placeholder="Confirm Password"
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
              Save Password
            </Text>
          </TouchableOpacity>
        </ScrollView>
        {Platform.OS == 'ios' && <KeyboardAvoidingView behavior={'padding'} />}
        {showMessageDialog && (
          <View style={styles.dailogContainer}>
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
                this.props.navigation.navigate('UserLogin');
              }}
            />
          </View>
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
