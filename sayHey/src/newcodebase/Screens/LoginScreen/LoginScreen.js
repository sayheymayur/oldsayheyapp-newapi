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
  Platform,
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
          <View
            style={{
              height: '15%',
              display: 'flex',
              justifyContent: 'flex-end',
            }}>
            <View>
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

export default LoginScreen;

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
  validPostcode: {
    color: '#FF0000',
    justifyContent: 'flex-start',
    alignContent: 'flex-start',
    textAlign: 'left',
    alignItems: 'flex-start',
    marginTop: 5,
  },
  loginButton: {
    width: '100%',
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
});
