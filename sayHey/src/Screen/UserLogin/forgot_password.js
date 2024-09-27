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
  ScrollView,
  Alert,
  KeyboardAvoidingView,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import ScreenAnalytics from '../../data/ScreenAnalytics';
import SuccessErrorDailog from '../../component/success_error_dailog';
import common from '../../data/common';
import ProgressDialog from '../../component/progress_dialog';
import styles from './style';
import Header from '../../component/header';
const { width, height } = Dimensions.get('window');

export default class ForgotPassword extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      mobileNumber: '',
      data: 0,
      showAlert: false,
      isMobileNumberError: false,
      isSendMailDailog: false,
    };
  }

  componentDidMount() {
    ScreenAnalytics('ForgotPassword');

    this.setState({
      // mobileNumber: this.props.route.params.mobileNumber,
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

  getResetPassword() {
    if (this.state.mobileNumber === '') {
      this.setState({
        isMobileNumberError: true,
      });
    } else {
      this.showAlert();
      axios
        .get(
          `${common.getURL()}sayhey/getOTPResetPassword/${
            this.state.mobileNumber
          }`,
          {
            headers: {
              'content-type': 'application/json',
            },
          },
        )
        .then(res => {
          if (res.data.success === true) {
            let verificationId = 0,
              userId = 0;
            verificationId = res.data.data.verificationId;
            userId = res.data.data.userId;
            this.props.navigation.replace('VerifyUser', {
              mobileNumber: this.state.mobileNumber,
              data: userId,
              verificationId: verificationId,
              moduleType: 'forgot',
            });
            setTimeout(() => {
              this.setState({
                isSendMailDailog: false,
                showAlert: false,
              });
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
  }

  render() {
    const { showAlert, isSendMailDailog, mobileNumber, isMobileNumberError } =
      this.state;
    return (
      <SafeAreaView style={styles.safeAreaViewConainer}>
        <StatusBar backgroundColor={'#2E1730'} />
        <Image
          style={styles.logoImage}
          resizeMode="contain"
          source={require('../../../assets/icons/splash_logo.png')}
        />
        <Text style={styles.forgotTextMainTitle} allowFontScaling={false}>
          Forgot your password
        </Text>
        <ScrollView showsVerticalScrollIndicator={false}>
          <Text style={styles.forgotTextTitle} allowFontScaling={false}>
            Enter your registered mobile number below to receive password reset
            instruction
          </Text>
          <View style={styles.userNameViewError}>
            <View style={styles.userRegisterView}>
              <TextInput
                placeholder="Mobile Number"
                inlineImagePadding={100}
                value={mobileNumber}
                keyboardType="number-pad"
                fontFamily="Nunito-Regular"
                underlineColor="transparent"
                maxLength={10}
                activeUnderlineColor="#0000000"
                placeholderTextColor="#8A8A8A"
                onChangeText={text => this.setState({ mobileNumber: text })}
                style={styles.userMobileRegisterTextInput}
                allowFontScaling={false}
              />
            </View>
            {isMobileNumberError === true ? (
              <Text style={styles.validPostcode} allowFontScaling={false}>
                Enter your register mobile number
              </Text>
            ) : null}
          </View>
          <TouchableOpacity
            style={styles.forgotButton}
            onPress={() => {
              if (mobileNumber === '') {
                this.setState({
                  isMobileNumberError: true,
                });
              } else {
                this.setState({
                  isSendMailDailog: true,
                  isMobileNumberError: false,
                });
              }
            }}>
            <Text style={styles.loginButtonText} allowFontScaling={false}>
              Send
            </Text>
          </TouchableOpacity>
        </ScrollView>
        {Platform.OS == 'ios' && <KeyboardAvoidingView behavior={'padding'} />}
        {isSendMailDailog && (
          <View style={styles.dailogContainer}>
            <SuccessErrorDailog
              onDismiss={() => {
                this.setState({
                  isSendMailDailog: true,
                });
              }}
              titleMsg={'Check your SMS'}
              imagePath={require('../../../assets/icons/ic_check_email_img_logo.png')}
              responseMessage={
                'We have sent a recovery OTP on your mobile number'
              }
              onPress={() => {
                this.getResetPassword();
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
