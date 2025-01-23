import { useState } from 'react';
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
  ScrollView,
  KeyboardAvoidingView,
} from 'react-native';
import axios from 'axios';
import { DotIndicator } from 'react-native-indicators';
import { Portal, Provider } from 'react-native-paper';
import GlobalStyle from '../../Styles/GlobalStyle';
import Colors from '../../Styles/Colors';
import { useNavigation } from '@react-navigation/native';
import { BaseUrl } from '../../Api/Url';
import BackgroundBlue from '../../Components/Background/BackgroundBlue';

const { width, height } = Dimensions.get('window');
const screenWidth = Dimensions.get('screen').width;

const LoginScreen = () => {
  const navigation = useNavigation();
  const [mobileNumber, setMobileNumber] = useState('');
  const [isMobileNumberError, setIsMobileNumberError] = useState(false);
  const [showLoader, setShowLoader] = useState(false);

  // ===============  Only Number Input ===============
  const handleNumericInput = text => {
    // Use a regular expression to allow only numeric input
    const numericOnly = text.replace(/[^0-9]/g, '');

    setMobileNumber(numericOnly);
  };

  const validUserLogin = () => {
    const phoneNumberRegex = /^[0-9]{10}$/;
    if (mobileNumber === '') {
      setIsMobileNumberError(true);
    } else if (!phoneNumberRegex.test(mobileNumber)) {
      setIsMobileNumberError(true);
      return;
    } else {
      setIsMobileNumberError(false);
      setShowLoader(true);
      checkExistingUser();
    }
  };

  const checkExistingUser = async () => {
    await axios
      .get(`${BaseUrl}sayhey/getOTPForLogin/${mobileNumber}`, {
        headers: {
          'content-type': 'application/json',
        },
      })
      .then(res => {
        if (res.data.success === true) {
          res.data.message !== 'success'
            ? checkValidUser()
            : navigation.navigate('VerifyUser', {
                mobileNumber: mobileNumber,
                data: res.data.data,
                moduleType: 'login',
              });
          setShowLoader(false);
        }
      })
      .catch(err => {
        if (err.response.data.message === 'Mobile No. does not exists') {
          checkValidUser();
        }
      });
  };

  const checkValidUser = async () => {
    console.log('checkValidUser');
    await axios
      .get(`${BaseUrl}sayhey/getOTP/${mobileNumber}`, {
        headers: {
          'content-type': 'application/json',
        },
      })
      .then(res => {
        if (res.data.success === true) {
          navigation.navigate('VerifyUser', {
            mobileNumber: mobileNumber,
            data: res.data.data,
            moduleType: 'register',
          });
          setShowLoader(false);
        }
      })
      .catch(err => {
        console.log('checkExistingUser error', err);
      });
  };

  return (
    <ScrollView
      contentContainerStyle={styles.scrollView}
      scrollEnabled={false}
      onPress={Keyboard.dismiss}
      keyboardShouldPersistTaps="handled">
      <BackgroundBlue
        width={width}
        height={height}
        style={{ zIndex: -1, elevation: -1, position: 'absolute' }}
      />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'position'}
        style={styles.keyboardAvoidingView}
        keyboardVerticalOffset={0}>
        <View style={styles.container}>
          <View style={styles.view1}>
            <View
              style={{
                backgroundColor: '#8DBBCE1A',
                height: height * 0.25,
              }}></View>
          </View>
          <View style={styles.view2}>
            <View>
              <Text
                style={{
                  marginBottom: 8,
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
          <View style={styles.view3}>
            <View>
              <Text style={{ color: 'black' }}>
                SayHey to an app that gets it. Enter your number to get started
                on your journey of wellbeing with our listeners, helpful
                community, and lots more.
              </Text>
              <View style={styles.userNameView}>
                <Text
                  style={styles.userMobileRegisterMobileNumberText}
                  allowFontScaling={false}>
                  +91
                </Text>
                <TextInput
                  placeholder="Mobile Number"
                  value={mobileNumber}
                  keyboardType={'phone-pad'}
                  fontFamily="Nunito-Regular"
                  underlineColor="transparent"
                  maxLength={15}
                  activeUnderlineColor="#0000000"
                  placeholderTextColor="#8A8A8A"
                  onChangeText={text => handleNumericInput(text)}
                  style={styles.userMobileRegisterTextInput}
                  allowFontScaling={false}
                />
              </View>
              {isMobileNumberError === true && (
                <Text style={GlobalStyle.ErrorText}>
                  That phone number looks invalid
                </Text>
              )}
            </View>
          </View>
          <View style={styles.view4}>
            <TouchableOpacity
              style={[styles.loginButton]}
              activeOpacity={0.7}
              onPress={() => {
                validUserLogin();
              }}>
              <Text style={styles.loginButtonText}>Send me an OTP</Text>
            </TouchableOpacity>
            <Text
              style={{
                fontSize: 10,
                width: '100%',
                textAlign: 'center',
              }}>
              By proceeding, you agree to our super straightforward terms and
              privacy policy.
            </Text>
          </View>
        </View>
      </KeyboardAvoidingView>
    </ScrollView>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  scrollView: {
    flexGrow: 1,
  },
  keyboardAvoidingView: {
    flex: 1,
  },
  container: {
    flex: 1,
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: width * 0.1,
  },
  view1: {
    width: width * 0.9,
    height: height * 0.3,
  },
  view2: {
    display: 'flex',

    justifyContent: 'center',
    width: width * 0.9,
    height: height * 0.15,
  },
  view3: {
    display: 'flex',
    alignItems: 'flex-end',
    justifyContent: 'center',
    width: width * 0.9,
    height: height * 0.25,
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
    height: screenWidth / 8,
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
  view4: {
    display: 'flex',
    alignItems: 'flex-end',
    justifyContent: 'flex-end',
    width: width * 0.9,
    height: height * 0.15,
  },
  loginButton: {
    height: screenWidth / 8,
    width: '100%',
    alignContent: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    borderRadius: 5,
    marginBottom: 10,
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
});
