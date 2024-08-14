import 'react-native-gesture-handler';
import React from 'react';
import {
  View,
  StyleSheet,
  Platform,
  Text,
  TouchableOpacity,
  Image,
  ScrollView,
  AsyncStorage,
  Alert,
  Dimensions,
  Clipboard,
  Linking,
  ToastAndroid,
  AlertIOS,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import PropTypes from 'prop-types';
import styles from './styles';
import { Avatar, Title, Caption } from 'react-native-paper';
import ProgressDialog from '../component/progress_dialog';
import axios from 'axios';
import MenuButton from '../component/MenuButton/MenuButton';
import common from '../data/common';
import appsFlyer from 'react-native-appsflyer';
import { appsFlyerLogEvent } from '../services/AppsFlyerConfig';
const { width, height } = Dimensions.get('window');

export default class DrawerContainer extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      dataLoaded: false,
      custId: '',
      fontsLoaded: false,
      userName: '',
      sessionId: '',
      profilePhoto: '',
      showAlert: false,
      isShareReferralCode: false,
      referralCode: '',
      fullName: '',
      inSnackBar: false,
      isOpenSettings: false,
      notificationList: [],
    };
  }

  componentDidMount() {
    try {
      AsyncStorage.getItem('accessToken').then(session => {
        this.state.sessionId = session;
        this.getUserProfile(session);
        // AsyncStorage.getItem('userName').then(userName => {
        //   AsyncStorage.getItem('profilePhoto').then(profilePhoto => {
        //     AsyncStorage.getItem('referralCode').then(referralCode => {
        //       this.state.userName = userName
        //       this.state.profilePhoto = profilePhoto
        //       this.state.referralCode = referralCode
        //     })
        //   })
        // })
      });
    } catch (e) {}
  }
  getUserProfile(session) {
    // this.showAlert();
    axios
      .get(`${common.getURL()}sayhey/getUserProfile`, {
        headers: {
          'content-type': 'application/json',
          Authorization: `Bearer ${session}`,
        },
      })
      .then(res => {
        if (res.data.success === true) {
          this.setState({
            // "data": {
            userName: res.data.data.username,
            fullName: res.data.data.fullName,
            referralCode: res.data.data.referralCode,
            profilePhoto: res.data.data.profilePhoto,
          });
          this.getNotificationList(session);
        }
      })
      .catch(err => {
        // setTimeout(() => { this.hideAlert(); }, 1000);
        Alert.alert(
          'Error',
          err.response.data.message,
          [{ text: 'OK', onPress: () => null }],
          { cancelable: false },
        );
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
          });
          this.props.navigation.replace('UserLogin');
        }
        setTimeout(() => {
          this.hideAlert();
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
    setTimeout(() => {
      this.hideAlert();
    }, 1000);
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
  }

  notifyMessage(msg) {
    if (Platform.OS === 'android') {
      ToastAndroid.show(msg, ToastAndroid.LONG, ToastAndroid.BOTTOM);
    } else {
      AlertIOS.alert(msg);
    }
  }

  shareWhatsapp(referralCode) {
    let url = 'whatsapp://send?text=SayHey use referral code ' + referralCode;
    Linking.openURL(url)
      .then(data => {})
      .catch(() => {
        this.notifyMessage('Make sure Whatsapp installed on your device');
        // alert('Make sure Whatsapp installed on your device');
      });
    // '&phone=91' + mobileNumber;
  }

  render() {
    const { navigation } = this.props;
    const {
      userName,
      profilePhoto,
      showAlert,
      referralCode,
      isShareReferralCode,
      isOpenSettings,
      notificationList,
    } = this.state;
    return (
      <SafeAreaView style={styles.content}>
        <>
          <View style={styles.userInfoSection}>
            <View style={styles.topMainChildHeaderRowView}>
              <View style={styles.topMainProfileView}>
                <Image
                  style={styles.topMainProfileImage}
                  source={
                    profilePhoto != ''
                      ? { uri: profilePhoto }
                      : require('../../assets/icons/ic_profile_pic.png')
                  }
                  resizeMode="cover"
                />
              </View>
              <View style={styles.topMainTitleView}>
                <Title style={styles.title} allowFontScaling={false}>
                  {userName === '' ? 'Anonymous' : userName}
                </Title>
                <View style={styles.topMainSubTitleView}>
                  <Title style={styles.subTitle} allowFontScaling={false}>
                    View and edit Profile
                  </Title>
                  <TouchableOpacity
                    onPress={() => {
                      navigation.closeDrawer();
                      navigation.navigate('UserProfile');
                    }}>
                    <Image
                      style={styles.topMainEditIcon}
                      resizeMode={'contain'}
                      source={require('../../assets/icons/ic_menu_edit_profile.png')}
                    />
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </View>
          <ScrollView style={styles.scrollViewContainer}>
            <View style={styles.container}>
              <MenuButton
                title="Settings"
                source={require('../../assets/icons/ic_menu_setting.png')}
                onPress={() => {
                  this.setState({
                    isOpenSettings: isOpenSettings === true ? false : true,
                  });
                  // navigation.closeDrawer();
                }}
              />
              {isOpenSettings && (
                // <View style={styles.container}>
                <MenuButton
                  title="Notification"
                  source={require('../../assets/icons/ic_side_menu_notification.png')}
                  onPress={() => {
                    navigation.navigate('Notification', {
                      notificationList: notificationList,
                    });
                    navigation.closeDrawer();
                  }}
                />
              )}
              {
                isOpenSettings && (
                  <MenuButton
                    title="Change Password"
                    source={require('../../assets/icons/ic_side_menu_password.png')}
                    onPress={() => {
                      navigation.navigate('ChangePassword');
                      navigation.closeDrawer();
                    }}
                  />
                )
                // </View>
              }
              <MenuButton
                title="Like us? Give us 5 stars"
                source={require('../../assets/icons/ic_menu_likeus.png')}
                onPress={() => {
                  navigation.navigate('RateUs');
                  navigation.closeDrawer();
                }}
              />
              <MenuButton
                title="Saved"
                source={require('../../assets/icons/ic_menu_save.png')}
                onPress={() => {
                  navigation.navigate('UserSavedPost');
                  navigation.closeDrawer();
                }}
              />
              <MenuButton
                title="Privacy Setting"
                source={require('../../assets/icons/ic_menu_privacy_policy.png')}
                onPress={() => {
                  navigation.navigate('UserPrivacySetting');
                  navigation.closeDrawer();
                }}
              />
              <MenuButton
                title="Terms and Conditions"
                source={require('../../assets/icons/ic_menu_terms.png')}
                onPress={() => {
                  navigation.navigate('PolicyPages', { pageTitle: 'terms' });
                  // navigation.navigate('Blog');
                  navigation.closeDrawer();
                }}
              />
              <MenuButton
                title="Share your Code"
                source={require('../../assets/icons/ic_menu_share.png')}
                onPress={() => {
                  this.setState({
                    isShareReferralCode:
                      isShareReferralCode === true ? false : true,
                  });
                  // navigation.navigate('Competitors', { title: 'Products' })
                  // navigation.navigate('Blog');
                  // navigation.closeDrawer();
                }}
              />
              {isShareReferralCode && (
                <View style={styles.referralCodeMainRowView}>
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
                        source={require('../../assets/icons/ic_post_multi_image.png')}
                      />
                    </TouchableOpacity>
                  </View>
                  <TouchableOpacity
                    style={styles.referralWhatsappButton}
                    onPress={() => {
                      this.shareWhatsapp(referralCode);
                    }}>
                    <Image
                      style={styles.referralWhatsappImage}
                      resizeMode={'contain'}
                      source={require('../../assets/icons/ic_support_whatsapp.png')}
                    />
                  </TouchableOpacity>
                </View>
              )}
              <MenuButton
                title="About"
                source={require('../../assets/icons/ic_menu_about.png')}
                onPress={() => {
                  navigation.navigate('PolicyPages', { pageTitle: 'about' });
                  // navigation.navigate('Blog');
                  navigation.closeDrawer();
                }}
              />
              <MenuButton
                title="Help & Support"
                source={require('../../assets/icons/ic_menu_help.png')}
                onPress={() => {
                  navigation.navigate('HelpSupport');
                  navigation.closeDrawer();
                }}
              />
              {/* {this.state.sessionId != null ? */}
              <MenuButton
                title="Logout"
                source={require('../../assets/icons/ic_menu_logout.png')}
                onPress={() => {
                  this.userLogout();
                  navigation.closeDrawer();
                  // navigation.dispatchChangeLoadView(true);
                }}
              />
            </View>
          </ScrollView>
          <Title style={styles.poweredByTitle}>Powered by</Title>
          <Title style={styles.poweredByAppTitle}>SayHey</Title>
          {showAlert && (
            <ProgressDialog
              onDismiss={() => {
                this.setState({ showAlert: false });
              }}
            />
          )}
        </>
      </SafeAreaView>
    );
  }
}

DrawerContainer.propTypes = {
  navigation: PropTypes.shape({
    navigate: PropTypes.func.isRequired,
  }),
};
