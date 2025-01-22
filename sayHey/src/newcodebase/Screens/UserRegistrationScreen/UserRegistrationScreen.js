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

import { BaseUrl } from '../../Api/Url';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { appsFlyerLogEvent } from '../../../services/AppsFlyerConfig';
import { AppEventsLogger } from 'react-native-fbsdk-next';
import { uniqueNamesGenerator, names } from 'unique-names-generator';
import BackgroundBlue from '../../Components/Background/BackgroundBlue';

const { width, height } = Dimensions.get('window');
const screenWidth = Dimensions.get('screen').width;

const UserRegistrationScreen = props => {
  const navigation = useNavigation();

  const [mobileNumber, setMobileNumber] = useState(
    props.route.params.mobileNumber,
  );
  const [fcmToken, setFcmToken] = useState('');
  const [showLoader, setShowLoader] = useState(false);

  useEffect(() => {
    getFCMToken();
  }, []);
  const getFCMToken = async () => {
    try {
      const token = await messaging().getToken();
      setFcmToken(token);
    } catch (e) {
      console.log('error in getting fcm token', e);
    }
  };

  const registerUser = async () => {
    setShowLoader(true);
    const params = JSON.stringify({
      userName: 'Anonymous',
      mobileNo: mobileNumber,
      fcmToken: fcmToken,
    });
    await axios
      .post(`${BaseUrl}sayhey/register`, params, {
        headers: {
          'content-type': 'application/json',
        },
      })
      .then(res => {
        if (res.data.success === true) {
          AsyncStorage.setItem('accessToken', res.data.data);
          // AppsFlyerTracking
          appsFlyerLogEvent({ eventName: 'UserSignedUp' });
          AppEventsLogger.logEvent('UserSignedUp');
          setShowLoader(false);
          // navigation.navigate('AboutMe', {
          //   mobileNumber: mobileNumber,
          //   userName: uname,
          // });
          alert(
            'Your account created successfully with Anonymous as your username! You can update your details in profile page!',
          );
          navigation.reset({
            index: 0,
            routes: [{ name: 'BottomNavigation' }],
          });
        }
      })
      .catch(err => {
        setShowLoader(false);
        console.log('user registration error', err, err.response.data.message);
        Alert.alert(
          'Error',
          err.response.data.message,
          [{ text: 'OK', onPress: () => null }],
          { cancelable: false },
        );
        // if (err.response.data.message === 'Username already exists') {
        //   generateUsernameAndRegister();
        // } else {
        //   setShowLoader(false);
        //   console.log(
        //     'user registration error',
        //     err,
        //     err.response.data.message,
        //   );
        //   Alert.alert(
        //     'Error',
        //     err.response.data.message,
        //     [{ text: 'OK', onPress: () => null }],
        //     { cancelable: false },
        //   );
        // }
      });
  };

  // const generateUsernameAndRegister = () => {
  //   const username = uniqueNamesGenerator({
  //     dictionaries: [names],
  //     length: 1,
  //     separator: '-',
  //   });
  //   console.log('username', username);
  //   registerUser(username);
  // };

  return (
    <ScrollView scrollEnabled={false} onPress={Keyboard.dismiss}>
      <BackgroundBlue
        width={width}
        height={height}
        style={{ zIndex: -1, elevation: -1, position: 'absolute' }}
      />
      <KeyboardAvoidingView behavior="position" style={styles.Conainer}>
        <View
          style={{
            backgroundColor: '#8DBBCE1A',
            height: 80,
            margin: 24,
            marginTop: 50,
            width: width - 48,
            borderRadius: 12,
          }}></View>
        <View style={{ padding: 24 }}>
          <Text
            style={{
              marginBottom: 8,
              fontSize: 24,
              fontWeight: 'bold',
              color: 'black',
            }}>
            Welcome
          </Text>
          <Text
            style={{
              fontSize: 16,
              fontWeight: '400',
              color: 'black',
            }}>
            Here’s what we’re all about
          </Text>
        </View>

        <View style={styles.userNameViewError}>
          <View
            style={{
              backgroundColor: '#E1F3FD',
              width: '25%',
              height: 80,

              borderRadius: 12,
              marginRight: 20,
            }}></View>
          <View
            style={{
              display: 'flex',
              width: '70%',
              flexDirection: 'column',
              justifyContent: 'flex-start',
              alignItems: 'flex-start',
            }}>
            <Text style={{ fontSize: 18, fontWeight: 500, color: 'black' }}>
              Listeners who get it
            </Text>
            <Text style={{ color: 'black', marginTop: 5 }}>
              Our expertly trained listeners are here to help. Start a chat or a
              call at any time of the day, and make yourself heard.
            </Text>
          </View>
        </View>
        <View style={styles.userNameViewError}>
          <View
            style={{
              backgroundColor: '#E1F3FD',
              width: '25%',
              height: 80,

              borderRadius: 12,
              marginRight: 20,
            }}></View>
          <View
            style={{
              display: 'flex',
              width: '70%',
              flexDirection: 'column',
              justifyContent: 'flex-start',
              alignItems: 'flex-start',
            }}>
            <Text style={{ fontSize: 18, fontWeight: 500, color: 'black' }}>
              A community of people like you
            </Text>
            <Text style={{ color: 'black', marginTop: 5 }}>
              A space to share your experiences, offer support, and know you're
              not alone on your mental health journey.
            </Text>
          </View>
        </View>
        <View
          style={{
            backgroundColor: '#EDF9FF',
            height: 180,
            margin: 24,
            marginTop: 20,
            width: width - 48,
            borderRadius: 12,
          }}>
          <View style={[styles.userNameViewError]}>
            <View
              style={{
                backgroundColor: '#E1F3FD',
                width: '30%',
                height: 120,

                borderRadius: 12,
                marginRight: 20,
              }}></View>
            <View
              style={{
                display: 'flex',
                width: '50%',
                flexDirection: 'column',
                justifyContent: 'flex-start',
                alignItems: 'flex-start',
              }}>
              <Text style={{ fontSize: 18, fontWeight: 500, color: 'black' }}>
                First one’s on us!
              </Text>
              <Text style={{ color: 'black', marginTop: 5 }}>
                We’re giving you 50 coins to start your mental health journey!
                Talk to a listener, connect with the community, and take the
                first step towards a healthier mind.
              </Text>
            </View>
          </View>
        </View>
        <TouchableOpacity
          style={styles.loginButton}
          activeOpacity={0.7}
          onPress={() => registerUser()}>
          <Text style={styles.loginButtonText}>Create Account</Text>
        </TouchableOpacity>
        <Text
          style={{
            padding: 24,
            paddingTop: 10,
            fontSize: 10,
            textAlign: 'center',
          }}>
          By proceeding, you agree to our super straightforward terms and
          privacy policy. In a nutshell, we don’t collect any data about you,
          and we’re serious about privacy!
        </Text>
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

export default UserRegistrationScreen;

const styles = StyleSheet.create({
  Conainer: {
    width: width,
    height: height,

    alignItems: 'flex-start',
    justifyContent: 'space-evenly',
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
    paddingLeft: 24,
    paddingRight: 24,
    marginTop: 30,
    width: width,
    flexDirection: 'row',
    justifyContent: 'flex-start',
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
