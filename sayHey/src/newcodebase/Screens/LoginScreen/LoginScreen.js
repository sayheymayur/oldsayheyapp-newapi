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
} from 'react-native';
const { width, height } = Dimensions.get('window');
const screenWidth = Dimensions.get('screen').width;

const LoginScreen = () => {
  const [mobileNumber, setMobileNumber] = useState('');
  const [isMobileNumberError, setIsMobileNumberError] = useState(false);

  // ===============  Only Number Input ===============
  const handleNumericInput = text => {
    // Use a regular expression to allow only numeric input
    const numericOnly = text.replace(/[^0-9]/g, '');

    setMobileNumber(numericOnly);
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
      <View style={styles.Conainer}>
        <View
          style={{
            backgroundColor: '#8DBBCE1A',
            height: 180,
            margin: 24,
            marginTop: 50,
            width: width - 48,
          }}></View>
        <View style={{ padding: 24, marginTop: 30 }}>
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

        <View style={styles.userNameViewError}>
          <Text style={{ color: 'black' }}>
            SayHey to an app that gets it. Enter your number to get started on
            your journey of wellbeing with our listeners, helpful community, and
            lots more.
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
          {isMobileNumberError === false && (
            <Text style={styles.validPostcode} allowFontScaling={false}>
              That phone number looks invalid
            </Text>
          )}
        </View>
        <TouchableOpacity
          style={styles.loginButton}
          activeOpacity={0.7}
          onPress={() => {
            console.log('login button clicked');
          }}>
          <Text style={styles.loginButtonText} allowFontScaling={false}>
            Get Started
          </Text>
        </TouchableOpacity>
        <Text style={{ padding: 24, fontSize: 10 }}>
          By proceeding, you agree to our super straightforward terms and
          privacy policy. In a nutshell, we don’t collect any data about you,
          and we’re serious about privacy!
        </Text>
      </View>
    </TouchableWithoutFeedback>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  Conainer: {
    flex: 1,
    width: width,
    height: height,
    backgroundColor: 'white',
    alignContent: 'flex-start',
    alignItems: 'flex-start',
    alignSelf: 'flex-start',
    justifyContent: 'flex-start',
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
    padding: 24,
    width: width,
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'flex-start',
    marginBottom: 50,
  },
  userMobileRegisterMobileNumberText: {
    color: 'black',
    fontFamily: 'Nunito-Regular',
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
    fontFamily: 'Nunito-Regular',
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
    fontFamily: 'Nunito-Regular',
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
    // height: 100,
    fontFamily: 'Nunito-SemiBold',
    textAlign: 'center',
    alignContent: 'center',
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
