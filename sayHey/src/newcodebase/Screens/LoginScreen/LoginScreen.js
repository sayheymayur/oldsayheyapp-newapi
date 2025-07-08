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
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
  Image,
  ActivityIndicator,
} from 'react-native';
import axios from 'axios';
import { DotIndicator } from 'react-native-indicators';
import { Portal, Provider } from 'react-native-paper';
import GlobalStyle from '../../Styles/GlobalStyle';
import Colors from '../../Styles/Colors';
import { useNavigation } from '@react-navigation/native';
import { BaseUrl } from '../../Api/Url';
import BackgroundBlue from '../../Components/Background/BackgroundBlue';
import AgreementInfo from '../../Components/AgreementInfo/AgreementInfo';

const { width, height } = Dimensions.get('window');
const screenWidth = Dimensions.get('screen').width;

const LoginScreen = () => {
  const navigation = useNavigation();
  const [mobileNumber, setMobileNumber] = useState('');
  const [isMobileNumberError, setIsMobileNumberError] = useState(false);
  const [showLoader, setShowLoader] = useState(false);
  const [textInputFocus, setTextInputFocus] = useState(false);
  const [isKeyboardVisible, setIsKeyboardVisible] = useState(false); // State to track keyboard visibility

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

  const checkExistingUser = () => {
    const BaseUrl = 'https://paapi.sayhey.co.in/api/'
console.log('yesttsst')
console.log(mobileNumber);
    const params = JSON.stringify({
      "phone": mobileNumber,
    });
     axios
      .post(
        `${BaseUrl}auth/send-otp`,
        params, {
        headers: {
          'content-type': 'application/json',
        },
      })
      .then(res => {
        console.log('testttt')
        console.log(res.data);
        if (res.data.message === "OTP sent") {
          res.data.message === 'success'
            ? checkValidUser()
            : navigation.navigate('VerifyUser', {
                mobileNumber: mobileNumber,
                data: res.data.otp,
                moduleType: 'login',
              });
          setShowLoader(false);
        }
      })
      .catch(err => {
        console.log(`EERROORR: ${err.message}`);
        console.log(err);
        if (err.response.data.message === 'Mobile No. does not exists') {
          checkValidUser();
        }
      });
  };

  const checkValidUser = async () => {
    const BaseUrl = 'https://paapi.sayhey.co.in/api/'

    const params = JSON.stringify({
      "phone": mobileNumber,
    });
    await axios
      .post(
        `${BaseUrl}auth/send-otp`,
        params, {
        headers: {
          'content-type': 'application/json',
        },
      })
      .then(res => {
        if (res.data.message === 'OTP sent') {
          navigation.navigate('VerifyUser', {
            mobileNumber: mobileNumber,
            data: res.data.otp,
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
      keyboardShouldPersistTaps="handled"
      contentContainerStyle={{
        backgroundColor: 'white',
      }}>
      <BackgroundBlue
        width={width}
        height={height}
        style={{ zIndex: -1, elevation: -1, position: 'absolute' }}
      />
      <KeyboardAvoidingView keyboardVerticalOffset={0} behavior="position">
        <View
          style={[
            styles.Conainer,
            {
              paddingTop:
                Platform.OS == 'android' && textInputFocus
                  ? width * 0.08 + StatusBar.currentHeight * 2
                  : Platform.OS == 'ios'
                  ? width * 0.08 * 2
                  : width * 0.08,
              paddingBottom: textInputFocus ? 0 : width * 0.08 * 2,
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
              <View style={styles.mobileInputContainer}>
                <Text style={styles.mobileCountryCode} allowFontScaling={false}>
                  +91
                </Text>
                <TextInput
                  onFocus={() => setTextInputFocus(true)}
                  placeholder="Mobile Number"
                  value={mobileNumber}
                  keyboardType={'phone-pad'}
                  fontFamily="Nunito-Regular"
                  underlineColor="transparent"
                  maxLength={15}
                  activeUnderlineColor="#0000000"
                  placeholderTextColor="#8A8A8A"
                  onChangeText={text => handleNumericInput(text)}
                  style={styles.mobileInput}
                  allowFontScaling={false}
                  onSubmitEditing={() => {
                    validUserLogin();
                  }}
                />
              </View>
              {isMobileNumberError === true && (
                <Text style={GlobalStyle.ErrorText}>
                  Phone number looks invalid
                </Text>
              )}
            </View>
          </View>
          <View
            pointerEvents={showLoader ? 'none' : 'auto'}
            style={styles.section4}>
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
                  validUserLogin();
                }}>
                <Text style={GlobalStyle.fullBtnText}>Send me an OTP</Text>
              </TouchableOpacity>
            )}
            {/* <Text style={GlobalStyle.agreementText}>
              By proceeding, you agree to our super straightforward terms and
              privacy policy.
            </Text> */}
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
                onDismiss={() => setShowLoader(false)}>
                <DotIndicator color={Colors.primaryBlue950} />
              </Modal>
            </Portal>
          </Provider>
        )} */}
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
  mobileInputContainer: {
    height: 60,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    alignContent: 'center',
    alignSelf: 'center',
    borderRadius: 12,
    borderWidth: 1,
    backgroundColor: Colors.inputBackground,
    borderColor: Colors.inputBackground,
    marginTop: 20,
  },
  section3Container: {
    width: '100%',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  mobileCountryCode: {
    color: Colors.primaryBlue950,
    fontWeight: '600',
    alignContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    fontSize: 16,
    lineHeight: 19,
    textAlign: 'center',
    marginLeft: 20,
  },
  mobileInput: {
    color: Colors.primaryBlue950,
    fontWeight: '600',
    top: 0,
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
});
