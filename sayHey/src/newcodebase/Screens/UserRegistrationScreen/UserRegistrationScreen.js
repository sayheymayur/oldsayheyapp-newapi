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
  Image,
  ActivityIndicator,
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
import BackgroundBlue from '../../Components/Background/BackgroundBlue';
import AgreementInfo from '../../Components/AgreementInfo/AgreementInfo';
import PopupAlert from '../../Components/PopupAlert/PopupAlert';

const { width, height } = Dimensions.get('window');
const screenWidth = Dimensions.get('screen').width;

const UserRegistrationScreen = props => {
  const navigation = useNavigation();
  const [message, setMessage] = useState(null);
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
      mobileNo: mobileNumber,
      fcmToken: fcmToken,
    });
    await axios
      .post(`${BaseUrl}sayhey/v2/register`, params, {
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
          navigation.reset({
            index: 0,
            routes: [{ name: 'BottomNavigation' }],
          });
        }
      })
      .catch(err => {
        setShowLoader(false);
        console.log('user registration error', err, err.response.data.message);
        // Alert.alert(
        //   'Error',
        //   err.response.data.message,
        //   [{ text: 'OK', onPress: () => null }],
        //   { cancelable: false },
        // );
        setMessage('Error: ' + err.response.data.message);
      });
  };

  return (
    <ScrollView scrollEnabled={true}>
      <BackgroundBlue
        width={width}
        height={height}
        style={{ zIndex: -1, elevation: -1, position: 'absolute' }}
      />
      {message && (
        <PopupAlert message={message} closePopup={() => setMessage(null)} />
      )}
      <View style={styles.Container}>
        <View style={styles.section1}>
          <View style={styles.banner}>
            <View style={{ flex: 1, alignItems: 'center' }}>
              <Image
                source={require('../../assets/sayheyLogo1.png')}
                style={styles.logo}
              />
            </View>
          </View>
        </View>

        {/* <View style={styles.section4}>
          <View style={[styles.section4Container]}>
            <View style={styles.largeIconContainer}></View>
            <View style={[styles.infoWrapper, { width: '60%' }]}>
              <Text style={[styles.infoHeading, { fontWeight: '500' }]}>
                First one’s on us!
              </Text>
              <Text style={[styles.infoText, { fontSize: 12 }]}>
                We’re giving you 50 coins to start your mental health journey!
                Talk to a listener, connect with the community, and take the
                first step towards a healthier mind.
              </Text>
            </View>
          </View>
        </View> */}
        <View style={styles.bottomSection}>
          <View>
            <View>
              <Text style={styles.heading1}>Welcome</Text>
              <Text style={styles.subHeading}>Here’s what we’re all about</Text>
            </View>
            <View
              style={{
                marginTop: 50,
                flexDirection: 'row',
                justifyContent: 'space-between',
              }}>
              <View style={styles.smalIconContainer}>
                <Image
                  source={require('../../assets/welcomeImage2.png')}
                  style={{ width: '100%', height: 80 }}
                />
              </View>
              <View style={styles.infoWrapper}>
                <Text style={styles.infoHeading}>Listeners who get it</Text>
                <Text style={styles.infoText}>
                  Our expertly trained listeners are here to help. Start a chat
                  or a call at any time of the day, and make yourself heard.
                </Text>
              </View>
            </View>
            <View
              style={{
                marginTop: 20,

                flexDirection: 'row',
                justifyContent: 'space-between',
              }}>
              <View style={styles.smalIconContainer}>
                <Image
                  source={require('../../assets/welcomeImage1.png')}
                  style={{ width: '100%', height: 80 }}
                />
              </View>
              <View style={styles.infoWrapper}>
                <Text style={styles.infoHeading}>
                  A community of people like you
                </Text>
                <Text style={styles.infoText}>
                  A space to share your experiences, offer support, and know
                  you're not alone on your mental health journey.
                </Text>
              </View>
            </View>
          </View>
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
              style={[GlobalStyle.fullBtn, { marginTop: 70 }]}
              onPress={() => {
                registerUser();
              }}>
              <Text style={GlobalStyle.fullBtnText}>Create Account</Text>
            </TouchableOpacity>
          )}
          <AgreementInfo />
        </View>
        {/* {showLoader && (
          <Provider>
            <Portal>
              <Modal
                animationType="slide"
                visible={true}
                transparent={true}
                onDismiss={() => setShowLoader(false)}
                style={styles.progerssDialogs}>
                <DotIndicator color={Colors.primaryBlue950} />
              </Modal>
            </Portal>
          </Provider>
        )} */}
      </View>
    </ScrollView>
  );
};

export default UserRegistrationScreen;

const styles = StyleSheet.create({
  Container: {
    width: width,
    minHeight: height,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    paddingLeft: width * 0.08,
    paddingRight: width * 0.08,
    paddingTop: Platform.OS == 'ios' ? width * 0.1 : width * 0.08,
    paddingBottom: Platform.OS == 'ios' ? width * 0.1 : width * 0.08,
  },
  logo: {
    width: width * 0.6,
    height: width * 0.2,
  },
  section1: {
    height: '10%',
    justifyContent: 'flex-start',
  },
  section2: {
    height: '5%',
    justifyContent: 'flex-start',
  },
  section3: {
    height: '12%',
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
  },
  section4: {
    height: '20%',
    justifyContent: 'center',
    backgroundColor: '#EDF9FF',
    marginTop: 10,
    borderRadius: 12,
  },
  bottomSection: {
    height: '10%',
    justifyContent: 'flex-end',
  },
  banner: {
    height: 70,
    marginTop: 10,
    borderRadius: 12,
  },
  heading1: {
    fontSize: 24,
    marginBottom: 5,
    fontWeight: '700',
    color: Colors.heading1text,
  },
  subHeading: {
    fontSize: 16,
    fontWeight: '400',
    color: Colors.black,
  },
  smalIconContainer: {
    backgroundColor: Colors.primaryBlue300,
    width: '25%',
    height: 80,

    borderRadius: 12,
    marginRight: 20,
  },
  largeIconContainer: {
    backgroundColor: '#E1F3FD',
    width: '28%',
    height: 100,

    borderRadius: 12,
    marginRight: 15,
  },
  infoWrapper: {
    display: 'flex',
    width: '70%',
    flexDirection: 'column',
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
  },
  infoHeading: {
    fontSize: 18,
    fontWeight: '500',
    color: Colors.primaryBlue950,
  },
  infoText: { color: Colors.heading1text, fontWeight: '400', marginTop: 5 },
  section4Container: {
    paddingLeft: 12,
    paddingRight: 12,
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
});
