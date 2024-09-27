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
  BackHandler,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import ScreenAnalytics from '../../data/ScreenAnalytics';
import common from '../../data/common';
import ProgressDialog from '../../component/progress_dialog';
import styles from './style';
const { width, height } = Dimensions.get('window');

export default class RateUs extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      showAlert: false,
      sessionId: '',
      rateCount: 5,
      isRate1: true,
      isRate2: true,
      isRate3: true,
      isRate4: true,
      isRate5: true,
      rateMessage: '',
    };
    this.back_Button_Press = this.back_Button_Press.bind(this);
  }

  componentDidMount() {
    ScreenAnalytics('RateUs');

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

  getHelpSupportDetail(session) {
    this.showAlert();
    const params = {
      starRating: this.state.rateCount,
      remark: this.state.rateMessage,
    };
    axios
      .post(`${common.getURL()}sayhey/saveAppRating`, params, {
        headers: {
          'content-type': 'application/json',
          Authorization: `Bearer ${session}`,
        },
      })
      .then(res => {
        if (res.data.success === true) {
          this.setState({
            showAlert: false,
          });
          setTimeout(() => {
            this.props.navigation.goBack(null);
          }, 200);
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

  selectRateUs(rateCount) {
    let newState;
    if (rateCount === 1) {
      newState = {
        isRate1: true,
        isRate2: false,
        isRate3: false,
        isRate4: false,
        isRate5: false,
      };
    } else if (rateCount === 2) {
      newState = {
        isRate1: true,
        isRate2: true,
        isRate3: false,
        isRate4: false,
        isRate5: false,
      };
    } else if (rateCount === 3) {
      newState = {
        isRate1: true,
        isRate2: true,
        isRate3: true,
        isRate4: false,
        isRate5: false,
      };
    } else if (rateCount === 4) {
      newState = {
        isRate1: true,
        isRate2: true,
        isRate3: true,
        isRate4: true,
        isRate5: false,
      };
    } else if (rateCount === 5) {
      newState = {
        isRate1: true,
        isRate2: true,
        isRate3: true,
        isRate4: true,
        isRate5: true,
      };
    }
    this.setState(newState);
  }

  render() {
    const {
      showAlert,
      rateCount,
      isRate1,
      isRate2,
      isRate3,
      isRate4,
      isRate5,
      rateMessage,
    } = this.state;
    return (
      <SafeAreaView style={styles.safeAreaViewConainer}>
        <StatusBar backgroundColor={'#3229BF'} hidden />
        <ImageBackground
          style={styles.userMobileRegisterImageBg}
          resizeMode="stretch"
          source={require('../../../assets/icons/ic_register_header_bg.png')}>
          <View style={styles.ViewHeaderContainer}>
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
              style={styles.HeaderTitleTextTag}
              numberOfLines={1}
              ellipsizeMode="tail"
              allowFontScaling={false}>
              Like Us
            </Text>
          </View>
          <View style={styles.userRegisterCardView}>
            <ScrollView showsVerticalScrollIndicator={false}>
              <Image
                style={styles.aboutMeProfilePicImageBg}
                resizeMode={'contain'}
                source={require('../../../assets/icons/ic_rate_us_icon.png')}
              />
              <Text style={styles.sayheyTitleText} allowFontScaling={false}>
                Your opinion matters to us!
              </Text>
              <Text
                style={styles.feedbackSubTitleText}
                allowFontScaling={false}>
                Please give us a feedback
              </Text>
              <View style={{ flexDirection: 'row' }}>
                <View
                  style={{
                    flexDirection: 'row',
                    width: width,
                    alignContent: 'center',
                    alignItems: 'center',
                    alignSelf: 'center',
                    justifyContent: 'center',
                    marginTop: 40,
                  }}>
                  <TouchableOpacity
                    style={{
                      width: width / 6.5,
                      height: width / 6.5,
                      justifyContent: 'center',
                    }}
                    onPress={() => {
                      this.selectRateUs(1);
                    }}>
                    <Image
                      style={{
                        width: width / 6.5 - 15,
                        height: width / 6.5 - 15,
                        alignContent: 'center',
                        alignItems: 'center',
                        alignSelf: 'center',
                      }}
                      resizeMode={'contain'}
                      source={
                        isRate1
                          ? require('../../../assets/icons/ic_fill_ratus.png')
                          : require('../../../assets/icons/ic_unfill_rateus.png')
                      }
                    />
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={{
                      width: width / 6.5,
                      height: width / 6.5,
                      justifyContent: 'center',
                    }}
                    onPress={() => {
                      this.selectRateUs(2);
                    }}>
                    <Image
                      style={{
                        width: width / 6.5 - 15,
                        height: width / 6.5 - 15,
                        alignContent: 'center',
                        alignItems: 'center',
                        alignSelf: 'center',
                      }}
                      resizeMode={'contain'}
                      source={
                        isRate2
                          ? require('../../../assets/icons/ic_fill_ratus.png')
                          : require('../../../assets/icons/ic_unfill_rateus.png')
                      }
                    />
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={{
                      width: width / 6.5,
                      height: width / 6.5,
                      justifyContent: 'center',
                    }}
                    onPress={() => {
                      this.selectRateUs(3);
                    }}>
                    <Image
                      style={{
                        width: width / 6.5 - 15,
                        height: width / 6.5 - 15,
                        alignContent: 'center',
                        alignItems: 'center',
                        alignSelf: 'center',
                      }}
                      resizeMode={'contain'}
                      source={
                        isRate3
                          ? require('../../../assets/icons/ic_fill_ratus.png')
                          : require('../../../assets/icons/ic_unfill_rateus.png')
                      }
                    />
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={{
                      width: width / 6.5,
                      height: width / 6.5,
                      justifyContent: 'center',
                    }}
                    onPress={() => {
                      this.selectRateUs(4);
                    }}>
                    <Image
                      style={{
                        width: width / 6.5 - 15,
                        height: width / 6.5 - 15,
                        alignContent: 'center',
                        alignItems: 'center',
                        alignSelf: 'center',
                      }}
                      resizeMode={'contain'}
                      source={
                        isRate4
                          ? require('../../../assets/icons/ic_fill_ratus.png')
                          : require('../../../assets/icons/ic_unfill_rateus.png')
                      }
                    />
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={{
                      width: width / 6.5,
                      height: width / 6.5,
                      justifyContent: 'center',
                    }}
                    onPress={() => {
                      this.selectRateUs(5);
                    }}>
                    <Image
                      style={{
                        width: width / 6.5 - 15,
                        height: width / 6.5 - 15,
                        alignContent: 'center',
                        alignItems: 'center',
                        alignSelf: 'center',
                      }}
                      resizeMode={'contain'}
                      source={
                        isRate5
                          ? require('../../../assets/icons/ic_fill_ratus.png')
                          : require('../../../assets/icons/ic_unfill_rateus.png')
                      }
                    />
                  </TouchableOpacity>
                </View>
              </View>
              <View style={styles.userRegisterView}>
                <TextInput
                  placeholder="Leave a message, if you want"
                  value={rateMessage}
                  keyboardType="default"
                  fontFamily="Nunito-Regular"
                  underlineColor="transparent"
                  activeUnderlineColor="#0000000"
                  placeholderTextColor="#8A8A8A"
                  multiline
                  onChangeText={text => this.setState({ rateMessage: text })}
                  style={styles.userMobileRegisterTextInput}
                  allowFontScaling={false}
                />
              </View>
              <TouchableOpacity
                style={styles.userEditProfileButton}
                onPress={() => {
                  this.getHelpSupportDetail(this.state.sessionId);
                }}>
                <Text
                  style={styles.userEditProfileText}
                  allowFontScaling={false}>
                  RATE NOW
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => {
                  this.props.navigation.goBack(null);
                }}>
                <Text
                  style={styles.maybeLaterTitleText}
                  allowFontScaling={false}>
                  MAYBE LATER
                </Text>
              </TouchableOpacity>
            </ScrollView>
          </View>
        </ImageBackground>
        {showAlert && (
          <ProgressDialog
            onDismiss={() => {
              this.setState({ showAlert: false });
            }}
            color={'#2E1730'}
          />
        )}
      </SafeAreaView>
    );
  }
}
