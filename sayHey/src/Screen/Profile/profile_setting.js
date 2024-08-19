import 'react-native-gesture-handler';
import React from 'react';
import {
  SafeAreaView,
  Platform,
  Text,
  AsyncStorage,
  Dimensions,
  StatusBar,
  Image,
  TouchableOpacity,
  ImageBackground,
  View,
  FlatList,
  ScrollView,
  Alert,
  Share,
  BackHandler,
  ToastAndroid,
  AlertIOS,
  Clipboard,
  Linking,
  RefreshControl,
  KeyboardAvoidingView,
} from 'react-native';
import {
  NavigationAction,
  StackActions,
  useNavigation,
  CommonActions,
} from '@react-navigation/native';
import { Portal, Provider, Dialog } from 'react-native-paper';
import CodeInput from 'react-native-confirmation-code-input';
import SwipeUpDownModal from 'react-native-swipe-modal-up-down';
import axios from 'axios';
import Moment from 'moment';
import ScreenAnalytics from '../../data/ScreenAnalytics';
import common from '../../data/common';
import MenuButton from '../../component/MenuButton/MenuButton';
import ProgressDialog from '../../component/progress_dialog';
import styles from './style';

import CommonHeader from '../../component/common/CommonHeader';
import { icons, commonText, fontSize, colorName } from '../../theme';
import { appsFlyerLogEvent } from '../../services/AppsFlyerConfig';

const { width, height } = Dimensions.get('window');

export default class ProileSetting extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      showAlert: false,
      sessionId: '',
      userId: 0,
      username: '',
      mobileNo: '',
      emailId: '',
      fullName: '',
      dob: '',
      gender: '',
      referralCode: '',
      profilePhoto: '',
      status: 0,
      bio: '',
      postCount: 0,
      followersCount: 0,
      followingCount: 0,
      userAge: 0,
      notificationList: [],
      inSnackBar: false,
      descriptionPostData: [],
      refreshing: false,
      isAccountDelete: false,
      isOpenOTPDailog: false,
      otp: '',
      verificationId: '',
      isVisibleLogin: false,
      timer: 60,
      remoteConfig: null,
    };
    // this.back_Button_Press = this.back_Button_Press.bind(this);
  }

  componentDidMount() {
    ScreenAnalytics('ProfileSetting');

    BackHandler.addEventListener('hardwareBackPress', this.back_Button_Press);
    AsyncStorage.getItem('accessToken').then(session => {
      this.setState({
        sessionId: session,
        // descriptionPostData: this.props.route.params.descriptionPostData,
      });
      // this.getAllPostList(session);
      this.getUserProfile(session);
      this.getNotificationList(session);
    });
    this.interval = setInterval(
      () => this.setState(prevState => ({ timer: prevState.timer - 1 })),
      1000,
    );

    //
    this._unsubscribe = this.props.navigation.addListener('focus', () => {
      this.getUserProfile(this.state.sessionId);
    });
  }

  componentDidUpdate() {
    AsyncStorage.getItem('remoteconfig').then(config => {
      let objConfig = JSON.parse(config);
      console.log(config);
      this.setState({ remoteConfig: objConfig });
    });

    if (this.state.timer === 0) {
      clearInterval(this.interval);
    }
  }

  componentWillUnmount() {
    clearInterval(this.interval);

    BackHandler.removeEventListener(
      'hardwareBackPress',
      this.back_Button_Press,
    );
  }

  _onRefresh = () => {
    this.setState({ isFetching: true }, () => {
      this.getUserProfile(this.state.sessionId);
    });
  };

  back_Button_Press = () => {
    // this.props.navigation.goBack(null);
    BackHandler.exitApp();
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

  getUserProfile(session) {
    this.showAlert();
    axios
      .get(`${common.getURL()}sayhey/getUserProfile`, {
        headers: {
          'content-type': 'application/json',
          Authorization: `Bearer ${session}`,
        },
      })
      .then(res => {
        if (res.data.success === true) {
          let dates = res.data.data.userData.dob;
          let ageDate = Moment(dates, 'DD-MM-YYYY').format('YYYY-MM-DD');
          var today = new Date();
          var birthDate = new Date(ageDate);
          var age_now = today.getFullYear() - birthDate.getFullYear();
          var m = today.getMonth() - birthDate.getMonth();
          if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
            age_now--;
          }

          this.setState({
            // "data": {
            userId: res.data.data.userData.userId,
            username: res.data.data.userData.username,
            mobileNo: res.data.data.userData.mobileNo,
            emailId: res.data.data.userData.emailId,
            fullName: res.data.data.userData.fullName,
            dob: res.data.data.userData.dob,
            gender: res.data.data.userData.gender,
            referralCode: res.data.data.userData.referralCode,
            profilePhoto: res.data.data.userData.profilePhoto,
            status: res.data.data.userData.status,
            bio: res.data.data.userData.bio,
            postCount: res.data.data.userData.postCount,
            followersCount: res.data.data.userData.followersCount,
            followingCount: res.data.data.userData.followingCount,
            totalPoints: res.data.data.userData.totalPoints,
            userAge: age_now,
            showAlert: false,
          });

          this.getNotificationList(session);
        }
      })
      .catch(err => {
        setTimeout(() => {
          this.hideAlert();
        }, 1000);
      });
  }

  closeDeactivateDailog() {
    this.setState({
      isAccountDelete: false,
    });
  }

  closeDeactivateOTPDailog() {
    this.setState({
      isOpenOTPDailog: false,
    });
  }

  getNotificationList(session) {
    // this.showAlert();
    axios
      .get(`${common.getURL()}sayhey/getNotificationList`, {
        headers: {
          'content-type': 'application/json',
          Authorization: `Bearer ${session}`,
        },
      })
      .then(res => {
        if (res.data.success === true) {
          this.setState({
            // showAlert: false,
            notificationList: res.data.data,
          });
        }
      })
      .catch(err => {
        // setTimeout(() => { this.hideAlert(); }, 1000);
      });
  }

  deactivateAccountOtp() {
    this.showAlert();
    const params = {};
    axios
      .post(`${common.getURL()}sayhey/deleteUserAccountSendOTP`, params, {
        headers: {
          'content-type': 'application/json',
          Authorization: `Bearer ${this.state.sessionId}`,
        },
      })
      .then(res => {
        if (res.data.success === true) {
          this.setState({
            showAlert: false,
            verificationId: res.data.data,
            isOpenOTPDailog: true,
            isAccountDelete: false,
          });
        }
      })
      .catch(err => {
        setTimeout(() => {
          this.hideAlert();
        }, 1000);
      });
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
           // AppsFlyerTracking
           appsFlyerLogEvent({eventName:'UserLoggedOut'})

          AsyncStorage.clear();
          AsyncStorage.removeItem('userName');
          AsyncStorage.removeItem('sessionId');
          AsyncStorage.removeItem('profilePhoto');
          this.setState({
            userName: '',
            profilePhoto: '',
            sessionId: '',
            showAlert: false,
          });

          this.props.navigation.reset({
            index: 0,
            routes: [{ name: 'UserMobileRegister' }],
          });

          //  this.props.navigation.replace('UserMobileRegister');
        }
      })
      .catch(err => {
        setTimeout(() => {
          this.hideAlert();
        }, 1000);
        // Alert.alert(
        //     "Error",
        //     err.response.data.message,
        //     [
        //         { text: "OK", onPress: () => null }
        //     ],
        //     { cancelable: false }
        // );
        AsyncStorage.clear();
        AsyncStorage.removeItem('userName');
        AsyncStorage.removeItem('sessionId');
        AsyncStorage.removeItem('accessToken');
        AsyncStorage.removeItem('profilePhoto');
        this.setState({
          userName: '',
          profilePhoto: '',
          sessionId: '',
          showAlert: false,
        });
        // this.props.navigation.replace('UserLogin');
        this.props.navigation.replace('SplashScreen');
      });
    // setTimeout(() => { this.hideAlert(); }, 1000);
  }

  onDismissSnackBar = () => {
    this.setState({
      inSnackBar: false,
    });
  };

  onToggleSnackBar(referralCode) {
    this.setState({
      inSnackBar: true,
    });
    Clipboard.setString(referralCode);
    this.notifyMessage(`Copy ${referralCode} code`);
  }

  shareWhatsapp = async referralCode => {
    let msg = `${
      this.state.username
    } is sharing a referral code for the application "sayHey" because he want's you to feel happy.${'\n'}Claim your Rs 50 in sayHey wallet by downloading the app. ${'\n'}Download the "sayHey" application Android  https://play.google.com/store/apps/details?id=com.sayhey  ${'\n'} IOS  https://apps.apple.com/in/app/sayhey-share-heal-grow/id1673720181 and use my referral code ${referralCode}`;
    try {
      const option = {
        title: 'sayHey',
        message: msg,
        // social: Share.Social.WHATSAPP,
        url: msg,
      };
      const result = await Share.share(option);
      if (result.action === Share.sharedAction) {
        if (result.activityType) {
          // shared with activity type of result.activityType
        } else {
          // shared
        }
      } else if (result.action === Share.dismissedAction) {
        // dismissed
      }
    } catch (error) {
      this.notifyMessage(error.message);
      // alert(error.message);
    }
    // '&phone=91' + mobileNumber;
  };

  notifyMessage(msg) {
    if (Platform.OS === 'android') {
      ToastAndroid.show(msg, ToastAndroid.LONG, ToastAndroid.BOTTOM);
    } else {
      // AlertIOS.alert(msg);
    }
  }

  inputFromChildComponent = (
    combinedValueArray,
    currentValue,
    refForTheCurrentValue,
  ) => {
    if (combinedValueArray.length === 4) {
      this.otpVerify(combinedValueArray);
      // this.props.navigation.navigate('multilinkbc');
      this.setState({
        otp: combinedValueArray,
      });
    } else {
      this.setState({
        otp: '',
        isVisibleLogin: true,
      });
    }
    // combinedValueArray.length === 6 ? this.setState({
    //     isVisibleLogin: true
    // }) : this.setState({
    //     isVisibleLogin: false
    // })
  };

  otpVerify(otp) {
    if (otp === '' || otp.length !== 4) {
      this.setState({
        isVisibleLogin: true,
      });
    } else {
      this.setState({
        isVisibleLogin: false,
        showAlert: true,
      });
      const params = JSON.stringify({});
      axios
        .post(`${common.getURL()}sayhey/deleteUserAccount/${otp}`, params, {
          headers: {
            'content-type': 'application/json',
            verificationId: this.state.verificationId,
          },
        })
        .then(res => {
          if (res.data.success === true) {
            this.userLogout();
          }
          setTimeout(() => {
            this.hideAlert();
          }, 1000);
        })
        .catch(err => {
          setTimeout(() => {
            this.hideAlert();
          }, 1000);
          // Alert.alert(
          //     "Error",
          //     err.response.data.message,
          //     [
          //         { text: "OK", onPress: () => null }
          //     ],
          //     { cancelable: false }
          // );
        });
    }
  }

  resendOTP() {
    this.showAlert();
    axios
      .get(`${common.getURL()}sayhey/getOTP/${this.state.mobileNo}`, {
        headers: {
          'content-type': 'application/json',
        },
      })
      .then(res => {
        if (res.data.success === true) {
          // AsyncStorage.setItem('data', JSON.stringify(res.data.data));
          // this.props.navigation.navigate('VerifyUser', {
          //     mobileNumber: this.state.mobileNumber,
          //     data: res.data.data
          // });
        }
        setTimeout(() => {
          this.hideAlert();
        }, 1000);
      })
      .catch(err => {
        setTimeout(() => {
          this.hideAlert();
        }, 1000);
      });
  }

  render() {
    const {
      showAlert,
      userId,
      refreshing,
      username,
      mobileNo,
      emailId,
      fullName,
      dob,
      gender,
      referralCode,
      profilePhoto,
      status,
      bio,
      postCount,
      followersCount,
      followingCount,
      userAge,
      notificationList,
      descriptionPostData,
      isAccountDelete,
      isOpenOTPDailog,
      remoteConfig,
    } = this.state;

    // console.log("profile_setting",profilePhoto)
    console.log(remoteConfig);

    return (
      <SafeAreaView style={styles.safeAreaViewConainer}>
        <StatusBar backgroundColor={'#2E1730'} />
        <View style={styles.flexViewer}>
          {/* <View style={styles.ViewHeaderContainer}>
            <TouchableOpacity
              onPress={() => {
                // this.props.navigation.replace('SayHey');
                this.back_Button_Press();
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
              Profile
            </Text>
          </View> */}
          <CommonHeader />
          <View style={styles.userRegisterCardView}>
            <View style={styles.userSettingMainRowView}>
              <ImageBackground style={styles.pSettingProfilePicImageBg}>
                <Image
                  style={styles.profilePicImage}
                  resizeMode={Platform.OS === 'ios' ? 'cover' : 'contain'}
                  source={
                    profilePhoto === ''
                      ? require('../../../assets/icons/ic_profile_pic.png')
                      : { uri: profilePhoto }
                  }
                />
                {/* resizeMode={'contain'} source={this.state.productImage1Base64 === '' ? { uri: this.state.productImageName1 } : require('../../../assets/icons/ic_profile_pic.png') || this.state.productImageName1 !== '' ? { uri: 'data:image/jpeg;base64,' + this.state.productImage1Base64 } : require('../../../assets/icons/ic_profile_pic.png')} /> */}
                {/* resizeMode={'contain'} source={require('../../../assets/icons/ic_profile_pic.png')} /> */}
              </ImageBackground>
              <View style={styles.userProfileColumnView}>
                <View style={styles.profileSettingRowView}>
                  <Text
                    style={styles.settingUserNameText}
                    allowFontScaling={false}>
                    {username}
                  </Text>
                  <TouchableOpacity
                    style={styles.pSettingImageButton}
                    onPress={() => {
                      this.props.navigation.navigate('EditProfile');
                    }}>
                    <Image
                      style={styles.pSettingCameraIcon}
                      resizeMode={'contain'}
                      source={require('../../../assets/icons/ic_pencile.png')}
                    />
                  </TouchableOpacity>
                </View>
                <View style={styles.pSettingPostNBuddiesRowView}>
                  {/* <Text style={styles.pSettingPostCount} allowFontScaling={false}>{postCount <= 9 ? '00' + postCount : postCount <= 99 ? '0' + postCount : postCount}<Text style={styles.pSettingPostTitle}> posts</Text></Text> */}
                  {/* <Text style={styles.pSettingPostCount} allowFontScaling={false}>{(postCount - descriptionPostData.length) <= 9 ? '00' + (postCount - descriptionPostData.length) : (postCount - descriptionPostData.length) <= 99 ? '0' + (postCount - descriptionPostData.length) : (postCount - descriptionPostData.length)}<Text style={styles.cardPostTitle}> posts</Text></Text> */}
                  <TouchableOpacity
                    onPress={() => {
                      // this.props.navigation.navigate('FollowerFollowingList', {
                      //     userName: username,
                      //     userId: userId,
                      //     isSelectType: 'Following'
                      // })
                    }}>
                    {/* <Text style={styles.pSettingPostCount} allowFontScaling={false}>{followersCount <= 9 ? '00' + followersCount : followersCount <= 99 ? '0' + followersCount : followersCount}<Text style={styles.pSettingPostTitle}> buddies</Text></Text> */}
                  </TouchableOpacity>
                </View>
              </View>
            </View>
            <View style={styles.lineView} />
            <ScrollView
              style={styles.scrollViewContainer}
              refreshControl={
                <RefreshControl
                  refreshing={refreshing}
                  onRefresh={this._onRefresh}
                />
              }>
              <View style={styles.container}>
                {/* <View style={styles.referralCodeColumnView}>
                  <View style={styles.referralCodeMainRowView}>
                    <Image
                      source={require('../../../assets/icons/ic_refer_icon.png')}
                      resizeMode={'contain'}
                      style={styles.btnIcon}
                    />
                    <Text style={styles.btnText} allowFontScaling={false}>
                      Refer a buddy
                    </Text>
                    <TouchableOpacity
                      style={styles.referralWhatsappButton}
                      onPress={() => {
                        this.shareWhatsapp(referralCode);
                      }}>
                      <Image
                        style={styles.referralWhatsappImage}
                        resizeMode={'contain'}
                        source={require('../../../assets/icons/ic_share_code.png')}
                      />
                    </TouchableOpacity>
                  </View>
                  <View style={styles.referralCodeRowView}>
                    <Text
                      style={styles.referralCodeText}
                      allowFontScaling={false}>
                      {referralCode}
                    </Text>
                    <TouchableOpacity
                      style={styles.referralCopyButton}
                      onPress={() => {
                        this.onToggleSnackBar(referralCode);
                      }}>
                      <Image
                        style={styles.referralCopyImage}
                        resizeMode={'contain'}
                        source={require('../../../assets/icons/ic_post_multi_image.png')}
                      />
                    </TouchableOpacity>
                  </View>
                </View> */}

                <TouchableOpacity
                  style={styles.referMainViewStyle}
                  activeOpacity={0.9}
                  onPress={() => {
                    {
                      this.shareWhatsapp(referralCode);
                      this.onToggleSnackBar(referralCode);
                    }
                  }}>
                  <Image
                    style={styles.imgReferStyle}
                    source={icons.icRefer}
                    resizeMode="contain"></Image>

                  <View style={styles.referCodeViewStyle}>
                    <Text
                      style={styles.referTextStyle}
                      numberOfLines={2}
                      ellipsizeMode="tail">
                      Refer a buddy & earn ₹50 in your{'\n'}sayHey wallet
                    </Text>

                    <View
                      style={{ flexDirection: 'row', alignItems: 'center' }}>
                      <Text
                        style={[
                          styles.referTextStyle,
                          { fontSize: fontSize.font_1_9 },
                        ]}
                        numberOfLines={1}
                        ellipsizeMode="tail">
                        {referralCode}
                      </Text>
                      <Image
                        style={styles.icCopyStyle}
                        source={icons.icCopy}
                        resizeMode="contain"></Image>
                    </View>
                  </View>

                  <Image
                    style={styles.icShareStyle}
                    source={icons.icShare}
                    resizeMode="contain"></Image>
                </TouchableOpacity>

                <View style={styles.lineViewStyle} />

                {/* <MenuButton
                                    title="Saved"
                                    source={require('../../../assets/icons/ic_menu_saved.png')}
                                    onPress={() => {
                                        this.props.navigation.navigate('UserSavedPost');
                                    }}
                                /> */}

                {/* <MenuButton
                                    title="Reset Password"
                                    source={require('../../../assets/icons/ic_menu_resetpassword.png')}
                                    onPress={() => {
                                        this.props.navigation.navigate('ChangePassword');
                                    }}
                                /> */}

                {/* <MenuButton
                                    title="Privacy Control"
                                    source={require('../../../assets/icons/ic_menu_privacy_control.png')}
                                    onPress={() => {
                                        this.props.navigation.navigate('UserPrivacySetting');
                                    }}
                                /> */}

                <MenuButton
                  title="Listener Sessions"
                  source={require('../../../assets/icons/ic_listener_sessions.png')}
                  onPress={() => {
                    this.props.navigation.navigate('ListenerSessionsScreen');
                  }}
                />
                {remoteConfig?.community && (
                  <MenuButton
                    title="My Voices"
                    source={icons.icYourCommunity}
                    onPress={() => {
                      this.props.navigation.navigate('UserProfile');
                    }}
                  />
                )}

                <MenuButton
                  title="Wallet"
                  source={icons.icWallet}
                  onPress={() => {
                    this.props.navigation.navigate('WalletScreen');
                  }}
                />

                <MenuButton
                  title="Feedback"
                  source={require('../../../assets/icons/ic_feedback.png')}
                  onPress={() => {
                    this.props.navigation.navigate('FeedbackScreen');
                  }}
                />

                <MenuButton
                  title="Privacy Policy"
                  source={require('../../../assets/icons/ic_terms_condition.png')}
                  onPress={() => {
                    // this.props.navigation.navigate('PolicyPages', { pageTitle: 'terms' })
                    // Linking.openURL('https://admin.sayhey.co.in/privacy')
                    this.props.navigation.navigate('GlobleWebView', {
                      callToAction: 'https://sayhey.co.in/privacy',
                    });
                  }}
                />
                {/* <MenuButton
                  title="About"
                  source={require('../../../assets/icons/ic_post_detail_icon.png')}
                  onPress={() => {
                    this.props.navigation.navigate('GlobleWebView', {
                      callToAction: 'https://sayhey.co.in/home/aboutus',
                    });
                    // Linking.openURL('https://sayhey.co.in/about-us.html')
                  }}
                /> */}
                <MenuButton
                  title="Contact Us"
                  source={require('../../../assets/icons/ic_menu_support.png')}
                  onPress={() => {
                    this.props.navigation.navigate('GlobleWebView', {
                      callToAction: 'https://sayhey.co.in/home/contactus',
                    });
                    // Linking.openURL('https://sayhey.co.in/contact-us.html')
                  }}
                />
                {remoteConfig?.community && (
                  <MenuButton
                    title="Unblock"
                    source={require('../../../assets/icons/ic_unblock_user.png')}
                    onPress={() => {
                      this.props.navigation.navigate('BlockUserList');
                    }}
                  />
                )}

                {/* Remove ui by manav sir  // 25-11-2023*/}
                <MenuButton
                  title="Delete"
                  source={require('../../../assets/icons/ic_deactivate_account.png')}
                  onPress={() => {
                    this.setState({
                      isAccountDelete: true,
                    });
                  }}
                />

                <MenuButton
                  title="Logout"
                  source={require('../../../assets/icons/ic_menu_logout.png')}
                  onPress={() => {
                    this.userLogout();
                  }}
                />
              </View>
            </ScrollView>
          </View>
        </View>
        {Platform.OS == 'ios' && <KeyboardAvoidingView behavior={'padding'} />}
        {isAccountDelete && (
          <View style={styles.dailogContainer}>
            <Provider>
              <Portal>
                <Dialog
                  onDismiss={() => {
                    this.closeDeactivateDailog();
                  }}
                  visible={true}
                  style={{ backgroundColor: 'white' }}>
                  <Dialog.Title style={styles.dailogTitle}>
                    {'Are you sure you want to Delete your account?'}
                  </Dialog.Title>
                  <Dialog.Content>
                    <ImageBackground
                      style={styles.dailogImageBackground}
                      source={require('../../../assets/icons/ic_dailog_bg.png')}>
                      {/* <Image style={styles.dailogLogoImageMessage} resizeMode={'contain'} source={props.imagePath} /> */}
                      <Text style={styles.dailogTextMessageTitle}>
                        {
                          'It will remain inactive for 15 days, if you wish to continue you can again activate your account within 15 days, after 15 days we will remove all your data permanently.'
                        }
                      </Text>
                      <View style={styles.yesNNoRowView}>
                        <TouchableOpacity
                          style={styles.yesNNoButton}
                          onPress={() => {
                            // this.deactivateAccountOtp();
                            this.userLogout();
                          }}>
                          <Text
                            style={styles.avtarButtonText}
                            allowFontScaling={false}>
                            Yes
                          </Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                          style={styles.yesNNoButton}
                          onPress={() => {
                            this.closeDeactivateDailog();
                          }}>
                          <Text
                            style={styles.avtarButtonText}
                            allowFontScaling={false}>
                            No
                          </Text>
                        </TouchableOpacity>
                      </View>
                    </ImageBackground>
                  </Dialog.Content>
                </Dialog>
              </Portal>
            </Provider>
          </View>
        )}
        {isOpenOTPDailog && (
          <View style={styles.dailogContainer}>
            <Provider>
              <Portal>
                <Dialog
                  onDismiss={() => {
                    this.closeDeactivateOTPDailog();
                  }}
                  visible={true}
                  style={{ backgroundColor: 'white' }}>
                  <Dialog.Title style={styles.dailogTitle}>
                    {'Verify OTP?'}
                  </Dialog.Title>
                  <Dialog.Content>
                    <ImageBackground
                      style={styles.dailogImageBackground}
                      resizeMode={'contain'}
                      source={require('../../../assets/icons/ic_dailog_bg.png')}>
                      {/* <Image style={styles.dailogLogoImageMessage} resizeMode={'contain'} source={props.imagePath} /> */}
                      <View style={styles.enterOTPView}>
                        <CodeInput
                          ref="codeInputRef1"
                          secureTextEntry={false}
                          codeLength={4}
                          className={'border'}
                          space={5}
                          size={60}
                          containerStyle={{
                            marginTop: 30,
                          }}
                          codeInputStyle={{
                            borderWidth: 1,
                            backgroundColor: '#E5E7EB',
                            borderColor: 'white',
                            borderRadius: 10,
                            elevation: 0,
                            margin: 10,
                            color: 'black',
                          }}
                          activeColor="#000"
                          inactiveColor="#161d6f"
                          autoFocus={true}
                          keyboardType={'number-pad'}
                          inputPosition="center"
                          // onChangeText={(code) => this.inputFromChildComponent(code)}
                          onFulfill={code => this.inputFromChildComponent(code)}
                        />
                      </View>
                      {this.state.isVisibleLogin && (
                        <Text
                          style={styles.validPostcode1}
                          allowFontScaling={false}>
                          Enter OTP
                        </Text>
                      )}
                      <View style={styles.yesNNoRowView}>
                        <TouchableOpacity
                          style={styles.yesNNoButton}
                          onPress={() => {
                            this.otpVerify(this.state.otp);
                          }}>
                          <Text
                            style={styles.avtarButtonText}
                            allowFontScaling={false}>
                            Submit
                          </Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                          style={styles.yesNNoButton}
                          onPress={() => {
                            this.closeDeactivateOTPDailog();
                          }}>
                          <Text
                            style={styles.avtarButtonText}
                            allowFontScaling={false}>
                            Close
                          </Text>
                        </TouchableOpacity>
                      </View>
                      <View style={styles.secoundViewContainer}>
                        <Text
                          style={styles.resendCodeTextTeg}
                          allowFontScaling={false}>
                          didn't receive code?{' '}
                        </Text>
                        {this.state.timer === 0 ? (
                          <TouchableOpacity
                            onPress={() => {
                              this.resendOTP();
                            }}>
                            <Text
                              style={styles.resendTextTeg}
                              allowFontScaling={false}>
                              Request Again
                            </Text>
                          </TouchableOpacity>
                        ) : (
                          <Text
                            style={styles.timerTextTeg}
                            allowFontScaling={false}>
                            {this.state.timer} second
                          </Text>
                        )}
                      </View>
                    </ImageBackground>
                  </Dialog.Content>
                </Dialog>
              </Portal>
            </Provider>
          </View>
        )}
      </SafeAreaView>
    );
  }
}
