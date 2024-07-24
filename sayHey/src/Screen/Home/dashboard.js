import 'react-native-gesture-handler';
import React, { createRef } from 'react';
import {
  View,
  ImageBackground,
  Platform,
  Text,
  Image,
  TextInput,
  TouchableOpacity,
  AsyncStorage,
  Alert,
  SafeAreaView,
  Dimensions,
  BackHandler,
  StatusBar,
  Modal,
  TouchableHighlight,
  Clipboard,
  FlatList,
  RefreshControl,
  AlertIOS,
  ToastAndroid,
  Linking,
  Animated,
  Share,
  ActivityIndicator,
  Pressable,
} from 'react-native';
import axios from 'axios';
import dynamicLinks from '@react-native-firebase/dynamic-links';
import { ScrollView } from 'react-native-virtualized-view';
import Moment from 'moment';

import ReadMore from 'react-native-read-more-text';
import DeviceInfo from 'react-native-device-info';
import firebase from '@react-native-firebase/app';
import { Paragraph, Dialog, Portal, Provider } from 'react-native-paper';
import Carousel, { Pagination } from 'react-native-snap-carousel';
import SwipeUpDownModal from 'react-native-swipe-modal-up-down';
import Swiper from 'react-native-swiper';

import { FlashList, useBlankAreaTracker } from '@shopify/flash-list';

import {
  widthPercentageToDP,
  heightPercentageToDP,
} from 'react-native-responsive-screen';
import messaging from '@react-native-firebase/messaging';
import PushNotification from 'react-native-push-notification';

import * as fdb from '../../../utils/firestore';

// import withTimingTransition from 'react-native-redash';
// import withSpringTransition from 'react-native-redash';

import { OnVoiceCall } from '../../utils/functions';
import ScreenAnalytics from '../../data/ScreenAnalytics';
import AvView from '../../component/AvView';
import common from '../../data/common';
import ProgressDialog from '../../component/progress_dialog';
import styles from './style';
import Footer from '../../component/footer';
import SelectedAvView from '../../component/SelectedAvView';
import SuccessErrorDailog from '../../component/success_error_dailog';
import DashboardAvView from '../../component/DashboardAvView';
import DataDeleteDailog from '../../component/data_delete_dailog';
// import InAppUpdate from '../../component/InAppUpdate';
import InAppUpdate from 'react-native-in-app-update';
import { colorName, icons, images, screenName } from '../../theme';
import { ApiUrl } from '../../services';
import ReferEarnPopUpUI from '../../component/common/ReferClaimPopupUI/ReferEarnPopUpUI';
const { height: SCREEN_HEIGHT } = Dimensions.get('window');
const { width: viewportWidth, width, height } = Dimensions.get('window');
const IS_IPHONE_X = SCREEN_HEIGHT === 812 || SCREEN_HEIGHT === 896;
const STATUS_BAR_HEIGHT = Platform.OS === 'ios' ? (IS_IPHONE_X ? 44 : 20) : 0;
const HEADER_HEIGHT = Platform.OS === 'ios' ? (IS_IPHONE_X ? 88 : 64) : 64;
const NAV_BAR_HEIGHT = HEADER_HEIGHT - STATUS_BAR_HEIGHT;

const screenWidth = Dimensions.get('screen').width;

let delayMap = [
  // increase delay by 100ms at index 4
  { at: 4, delay: 100 },
  // increase delay by 400ms following every '.' character
  { at: '.', delay: 400 },
  // decrease delay by 200ms following every '!' character
  { at: /!/, delay: -200 },
];

const test = new Promise((resolve, reject) => {
  DeviceInfo.getUniqueId()
    .then(list => {
      resolve(list);
    })
    .catch(err => {
      return reject(err);
    });
});

const RNfirebaseConfig = {
  apiKey: 'AIzaSyDew8V8HS1YJZzV9t5GsgBzGMAT29nOTow',
  authDomain: 'kmr-and-friends.firebaseapp.com',
  projectId: 'kmr-and-friends',
  storageBucket: 'kmr-and-friends.appspot.com',
  messagingSenderId: '581410365650',
  appId: '1:581410365650:ios:6f4308738e413d537dcd0b',
};

export default class Dashboard extends React.PureComponent {
  flatListRef = React.createRef();
  blankSpaceRef = React.createRef();

  constructor(props) {
    super(props);
    this.likeCount = 0;
    this.state = {
      userName: '',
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
      postForDashboardList: [],
      descriptionPostData: [],
      imageHeight: 0,
      activeSlide: 0,
      feedActiveSlide: 0,
      dscActiveSlide: 0,
      showPopover: false,
      whatsNewList: [],
      notificationList: [],
      notificationCount: 0,
      isExitApp: false,
      refreshing: false,
      feedTalkList: [],
      isClickOption: false,
      isSelectType: 'talk',
      topCommunityMember: [],
      jargonListData: [],
      trandingCategoryList: [],
      userMoodList: [],
      showTabBar: true,
      selectedPostId: 0,
      isDeletePost: false,
      isRepostDialog: false,
      reportMasterId: 0,
      isRepostNextDialog: 0,
      reportDesc: '',
      reportRemark: '',
      isErrorReportRemark: false,
      postReportMaster: [],
      selecedPostId: 0,
      totalPoints: 0,
      isOpenuserMood: false,
      isSelectModeBack: false,
      isSelectModeCount: 0,
      selectedMoodName: '',
      selectedMoodId: 0,
      categoryDataList: [],
      isSelectedCategoryId: 0,
      isSelectedCategoryName: '',
      selectedMoodDescriptionList: '',
      finishTypeWriterCount: 0,
      texts: ['peace of mind', 'tribe', 'dreams'],
      fcmToken: '',
      deviceId: '',
      ActiveTab: 0,
      SwipeIndex: 0,
      LikeUnLike: false,
      page: 0, // Current page
      isLoading: true, // Indicates whether data is being loaded

      // hide / show
      scrollY: 0,
      isScrollingUp: false,
    };
    this.back_Button_Press = this.back_Button_Press.bind(this); // comment by rahul 2024-01-01
  }

  getFCMToken = async user => {
    try {
      const token = await messaging().getToken();
      console.log(token);

      console.log('GET FCM token--', token);
      if (user) return fdb.updateFcmToken(user);
      this.updateDeviceIdFCMToken(token);
    } catch (e) {}
  };

  componentDidMount() {
    PushNotification.requestPermissions();
    ScreenAnalytics('Dashboard');

    this.getFCMToken();
    this.buttonClickEventHandler();

    BackHandler.addEventListener('hardwareBackPress', this.back_Button_Press); // comment by rahul 2024-01-01

    this.scrollY = new Animated.Value(0);
    this.changingHeight = this.scrollY.interpolate({
      inputRange: [0, 500],
      // outputRange: [height / 2 - 15, 0],
      outputRange: [
        height > 800 ? heightPercentageToDP(12) : heightPercentageToDP(15),
        0,
      ],
      extrapolate: 'clamp',
      useNativeDriver: false,
    });
    AsyncStorage.getItem('accessToken').then(session => {
      AsyncStorage.getItem('isTodayDate').then(isTodayDate => {
        AsyncStorage.getItem('isTodayOpen').then(isTodayOpen => {
          let newState;
          // newState = { sessionId: session }
          console.log('session------', session);
          if (
            session !== null &&
            isTodayDate !== null &&
            Moment(JSON.parse(isTodayDate)).format('DD/MM/yyyy') !==
              Moment(new Date()).format('DD/MM/yyyy')
          ) {
            newState = {
              isOpenuserMood: false,
              sessionId: session,
            };
          } else {
            newState = {
              isOpenuserMood:
                isTodayOpen === null && !isTodayOpen ? false : false,
              sessionId: session,
            };
          }
          this.setState(newState);

          if (session !== null) {
            this.GetAppUpdateVersionApiCall(session);
            this.getUserProfile(session);
            this.getPostReportMaster(session);
            this.getCategoryList(session);
            let app;
            if (firebase.apps.length === 0) {
              app = firebase.initializeApp(RNfirebaseConfig);
            } else {
              app = firebase.app();
            }

            //////////////////
            this._unsubscribe = this.props.navigation.addListener(
              'focus',
              () => {
                this._onRefresh();
                // const { message } = this.props.route.params || {};

                // console.log("line 268", this.props.route, message)
              },
            );
            /////////////////////
          }
          this.getTopTrendingUserForHomepage(session);
          this.getHomepageBannerList(session);
          this.getUserMoodDataList(session);
        });
      });
    });
  }

  checkUpdateNeeded = async () => {
    let updateNeeded = await VersionCheck.needUpdate();

    if (updateNeeded && updateNeeded.isNeeded) {
      //Alert the user and direct to the app url
      Alert.alert(
        'Please Update',
        'You will have to update your app to the latest version to continue using.',
        [
          {
            text: 'Update',
            onPress: () => {
              BackHandler.exitApp();
              Linking.openURL(updateNeeded.storeUrl);
            },
          },
        ],
        { cancelable: false },
      );
    }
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

  componentWillUnmount() {
    try {
      BackHandler.removeEventListener('hardwareBackPress', this.killApp);
    } catch (error) {}
  }

  // comment by rahul 2024-01-01
  back_Button_Press = () => {
    this.setState({
      isExitApp: true,
    });
    return true;
    // BackHandler.exitApp();
  };

  checkTimes = () => {
    var today = new Date();
    var curHr = today.getHours();
    if (curHr < 12) {
      curHr = 'Morning!';
    } else if (curHr < 17) {
      curHr = 'Afternoon!';
    } else if (curHr < 21) {
      curHr = 'Evening!';
    } else {
      curHr = 'Night!';
    }
    return curHr;
  };

  closeExitAppDailog() {
    this.setState({
      isExitApp: false,
    });
  }

  killApp() {
    this.setState({
      isExitApp: false,
    });
    BackHandler.exitApp();
    return true;
  }

  clickFeedNTalk(isClick) {
    this.setState({
      isClickOption: isClick,
      isSelectType: isClick ? 'talk' : 'feed',
    });
  }

  openDeleteDailg(postId) {
    this.setState({
      selecedPostId: postId,
      isDeletePost: true,
    });
  }

  closeDeleteDailog() {
    this.setState({
      isDeletePost: false,
    });
  }

  closeRepostDialog() {
    this.setState({
      isRepostDialog: false,
    });
  }
  userModeDialog() {
    let userMoodList = JSON.parse(JSON.stringify(this.state.userMoodList));
    userMoodList.forEach(ele => {
      ele['isSelectedMode'] = false;
    });
    let categoryDataList = JSON.parse(
      JSON.stringify(this.state.categoryDataList),
    );
    categoryDataList.forEach(ele => {
      ele['isSelected'] = false;
    });
    this.setState({
      isOpenuserMood: false,
      isSelectModeCount: 0,
      isSelectModeBack: false,
      isSelectedCategoryId: 0,
      userMoodList: userMoodList,
      categoryDataList: categoryDataList,
    });
    let date = new Date(),
      isOpen = true;
    AsyncStorage.setItem('isTodayDate', JSON.stringify(date));
    AsyncStorage.setItem('isTodayOpen', JSON.stringify(true));
  }

  // ================================== Get App Update Version Api Call Function ==================================
  GetAppUpdateVersionApiCall = _userToken => {
    axios
      .get(ApiUrl.CheckAppVersion, {
        headers: {
          'content-type': 'application/json',
          Authorization: `Bearer ${_userToken}`,
        },
      })
      .then(async response => {
        try {
          if (Platform.OS == 'ios') {
            if (DeviceInfo.getVersion() < response.data.iOSVer) {
              if (response.data.forceUpdate == true) {
                Alert.alert(
                  'App Update',
                  'You can use the new feature by updating the app',
                  [
                    {
                      text: 'Update',
                      onPress: () =>
                        Linking.openURL(
                          'https://apps.apple.com/in/app/sayhey-share-heal-grow/id1673720181',
                        ),
                    },
                  ],
                  { cancelable: false },
                );
              } else {
                Alert.alert(
                  'App Update',
                  'You can use the new feature by updating the app',
                  [
                    {
                      text: 'Cancel',
                      onPress: () => console.log('Cancel Pressed'),
                      style: 'cancel',
                    },
                    {
                      text: 'Update',
                      onPress: () =>
                        Linking.openURL(
                          'https://apps.apple.com/in/app/sayhey-share-heal-grow/id1673720181',
                        ),
                    },
                  ],
                );
              }
            }
          } else {
            if (DeviceInfo.getVersion() < response.data.androidVer) {
              if (response.data.forceUpdate == true) {
                Alert.alert(
                  'App Update',
                  'You can use the new feature by updating the app',
                  [
                    {
                      text: 'Update',
                      onPress: () =>
                        Linking.openURL(
                          'https://play.google.com/store/apps/details?id=com.sayhey',
                        ),
                    },
                  ],
                  { cancelable: false },
                );
              } else {
                Alert.alert(
                  'App Update',
                  'You can use the new feature by updating the app',
                  [
                    {
                      text: 'Cancel',
                      onPress: () => console.log('Cancel Pressed'),
                      style: 'cancel',
                    },
                    {
                      text: 'Update',
                      onPress: () =>
                        Linking.openURL(
                          'https://play.google.com/store/apps/details?id=com.sayhey',
                        ),
                    },
                  ],
                );
              }
            }
          }
        } catch (e) {
          // saving error
        }
      })
      .catch(error => {
        _setLoadingVisible(false);
      });
  };

  getCategoryList(session) {
    // this.showAlert();
    axios
      .get(`${common.getURL()}sayhey/getCategoryList`, {
        headers: {
          'content-type': 'application/json',
          Authorization: `Bearer ${session}`,
        },
      })
      .then(res => {
        if (res.data.success === true) {
          let categoryDataList = [];
          res.data.data.forEach((items, index) => {
            categoryDataList.push({
              categoryDesc: items.categoryDesc,
              categoryId: items.categoryId,
              categoryImage: items.categoryImage,
              categoryName: items.categoryName,
              lastUpdatedDateTime: items.lastUpdatedDateTime,
              status: items.status,
              tags: items.tags,
              isSelected: false,
            });
          });
          this.setState({
            categoryDataList: categoryDataList,
          });

          // setTimeout(() => { this.hideAlert(); }, 1000);
        }
      })
      .catch(err => {
        // Alert.alert(
        //   'Error',
        //   err.response.data.message,
        //   [{ text: 'OK', onPress: () => null }],
        //   { cancelable: false },
        // );
      });
  }

  buttonClickEventHandler = () => {
    let dId = test._W === undefined ? test._z : test._W;
    this.setState({
      deviceId: dId,
    });
  };

  // updateDeviceIdFCMToken
  updateDeviceIdFCMToken(token) {
    // this.showAlert();
    const params = {
      DeviceId: this.state.deviceId,
      FCMToken: token,
    };
    axios
      .post(`${common.getURL()}sayhey/updateDeviceIdFCMToken`, params, {
        headers: {
          'content-type': 'application/json',
          Authorization: `Bearer ${this.state.sessionId}`,
        },
      })
      .then(res => {
        if (res.data.success === true) {
        }
      })
      .catch(err => {});
  }

  getUserMoodDataList(session) {
    this.showAlert();
    axios
      .get(`${common.getURL()}sayhey/getJournalList`, {
        headers: {
          'content-type': 'application/json',
          Authorization: `Bearer ${session}`,
        },
      })
      .then(res => {
        if (res.data.success === true) {
          let userMoodList = [];
          res.data.data.forEach(item => {
            userMoodList.push({
              imageName: item.imageName,
              moodMasterId: item.moodMasterId,
              moodName: item.moodName,
              descriptionList: item.descriptionList,
              isSelectedMode: false,
            });
          });
          this.setState({
            userMoodList: userMoodList,
            showAlert: false,
          });
        }
      })
      .catch(err => {
        // setTimeout(() => { this.hideAlert(); }, 1000);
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
          // this.props.navigation.replace('UserLogin');
          this.props.navigation.replace('SplashScreen');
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
    setTimeout(() => {
      this.hideAlert();
    }, 1000);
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
          let dates = res.data.data.userData.dob;
          let ageDate = Moment(dates, 'DD-MM-YYYY').format('YYYY-MM-DD');
          var today = new Date();
          var birthDate = new Date(ageDate);
          var age_now = today.getFullYear() - birthDate.getFullYear();
          var m = today.getMonth() - birthDate.getMonth();
          if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
            age_now--;
          }
          let user = {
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
            userAge: age_now,
            todayMood: res.data.data.userData.todayMood,
            totalPoints: res.data.data.userData.totalPoints,
          };
          this.getFCMToken(user);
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
            userAge: age_now,
            todayMood: res.data.data.userData.todayMood,
            totalPoints: res.data.data.userData.totalPoints,
          });

          OnVoiceCall(
            res.data.data.userData.mobileNo,
            res.data.data.userData.username,
            this.props,
          );

          AsyncStorage.setItem('fullName', res.data.data.userData.fullName);
          AsyncStorage.setItem('username', res.data.data.userData.username);
          AsyncStorage.setItem(
            'profilePhoto',
            res.data.data.userData.profilePhoto,
          );
          AsyncStorage.setItem(
            'referralCode',
            res.data.data.userData.referralCode,
          );
          AsyncStorage.setItem(
            'userId',
            res.data.data.userData.userId.toString(),
          );
          // setTimeout(() => { this.hideAlert(); }, 1000);
          this.getNotificationList(session);
        }
      })
      .catch(err => {
        // setTimeout(() => { this.hideAlert(); }, 1000);
        this.getNotificationList(session);
        if (err.response.status === 401) {
          Alert.alert(
            'Oops, Something went wrong!!!',
            'Please re-login',
            [{ text: 'OK', onPress: () => this.userLogout() }],
            { cancelable: false },
          );
        } else {
          Alert.alert(
            'Error',
            err.response.data.message,
            [{ text: 'OK', onPress: () => null }],
            { cancelable: false },
          );
        }
      });
  }

  getPostReportMaster(session) {
    axios
      .get(`${common.getURL()}sayhey/getPostReportMaster`, {
        headers: {
          'content-type': 'application/json',
          Authorization: `Bearer ${session}`,
        },
      })
      .then(res => {
        if (res.data.success === true) {
          this.setState({
            postReportMaster: res.data.data,
          });
          // setTimeout(() => { this.hideAlert(); }, 1000);
        }
      })
      .catch(err => {
        // setTimeout(() => { this.hideAlert(); }, 1000);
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

  getNotificationList(session) {
    this.showAlert();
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
            notificationList: res.data.data,
            notificationCount: res.data.data.length,
            showAlert: false,
          });
        }
      })
      .catch(err => {});
  }

  getHomepageBannerList(session) {
    // this.showAlert();
    axios
      .get(`${common.getURL()}sayhey/getBannerList`, {
        headers: {
          'content-type': 'application/json',
          Authorization: `Bearer ${session}`,
        },
      })
      .then(res => {
        this.getTopTrendingPostTalkForHomepage(session, res.data.data);
      })
      .catch(err => {
        this.getTopTrendingPostTalkForHomepage(session, '');
      });
  }

  getTopTrendingPostTalkForHomepage(session, whatsNewList) {
    // this.showAlert();
    axios
      .get(
        `${common.getURL()}sayhey/getTopTrendingPostTalkForHomepage/${
          this.state.userId
        }`,
        {
          headers: {
            'content-type': 'application/json',
            Authorization: `Bearer ${session}`,
          },
        },
      )
      .then(res => {
        if (res.data.success === true) {
          let postForDashboardList = [],
            descriptionPostData = [];
          res.data.data.forEach(item => {
            if (item.imageRequestList != null || item.videoName !== '') {
              if (item.imageRequestList.length !== 0 || item.videoName !== '') {
                postForDashboardList.push({
                  ageGroup: item.ageGroup,
                  bio: item.bio,
                  createdDateTime: item.createdDateTime,
                  description: item.description,
                  dob: item.dob,
                  emailId: item.emailId,
                  fullname: item.fullname,
                  gender: item.gender,
                  hashtag: item.hashtag,
                  imageRequestList: item.imageRequestList,
                  isAvatar: item.isAvatar,
                  lastUpdatedDateTime: item.lastUpdatedDateTime,
                  mobileNo: item.mobileNo,
                  postCommentCount: item.postCommentCount,
                  postId: item.postId,
                  postLike: item.postLike,
                  postLikeCount: item.postLikeCount,
                  postSave: item.postSave,
                  profilePhoto: item.profilePhoto,
                  referralCode: item.referralCode,
                  remark: item.remark,
                  shareWith: item.shareWith,
                  status: item.status,
                  userFavourite: item.userFavourite,
                  userFollow: item.userFollow,
                  userId: item.userId,
                  userStatus: item.userStatus,
                  username: item.username,
                  videoName: item.videoName,
                  videoThumbnail: item.videoThumbnail,
                  isBrandAmbassador: item.isBrandAmbassador,
                  isVideoPlay: true,
                  categoryId: item.categoryId,
                  categoryImage: item.categoryImage,
                  categoryName: item.categoryName,
                });
              }
            }
            if (
              item.description !== '' &&
              item.videoName === '' &&
              item.imageRequestList.length === 0
            ) {
              descriptionPostData.push({
                postId: item.postId,
                userId: item.userId,
                description: item.description,
                shareWith: item.shareWith,
                videoName: item.videoName,
                hashtag: item.hashtag,
                createdDateTime: item.createdDateTime,
                lastUpdatedDateTime: item.lastUpdatedDateTime,
                ageGroup: item.ageGroup,
                status: item.status,
                remark: item.remark,
                postLikeCount: item.postLikeCount,
                postCommentCount: item.postCommentCount,
                postLike: item.postLike,
                postSave: item.postSave,
                username: item.username,
                fullname: item.fullname,
                mobileNo: item.mobileNo,
                emailId: item.emailId,
                dob: item.dob,
                gender: item.gender,
                referralCode: item.referralCode,
                profilePhoto: item.profilePhoto,
                userStatus: item.userStatus,
                bio: item.bio,
                isAvatar: item.isAvatar,
                isBrandAmbassador: item.isBrandAmbassador,
                categoryId: item.categoryId,
                categoryImage: item.categoryImage,
                categoryName: item.categoryName,
              });
            }
          });
          this.setState({
            showAlert: false,
            whatsNewList: whatsNewList,
            feedTalkList: res.data.data,
            postForDashboardList: postForDashboardList,
            descriptionPostData: descriptionPostData,
          });
        }
      })
      .catch(err => {
        this.setState({
          showAlert: false,
          whatsNewList: whatsNewList,
        });
        // setTimeout(() => { this.hideAlert(); }, 1000);
      });
  }

  getTopTrendingUserForHomepage(session) {
    // this.showAlert();
    axios
      .get(
        `${common.getURL()}sayhey/getTopTrendingUserForHomepage/${
          this.state.userId
        }`,
        {
          headers: {
            'content-type': 'application/json',
            Authorization: `Bearer ${session}`,
          },
        },
      )
      .then(res => {
        this.getTopTrendingJargonForHomepage(session, res.data.data);
      })
      .catch(err => {
        this.getTopTrendingJargonForHomepage(session, '');
        // setTimeout(() => { this.hideAlert(); }, 1000);
      });
  }

  getTopTrendingJargonForHomepage(session, topCommunityMember) {
    // this.showAlert();

    axios
      .get(`${common.getURL()}sayhey/getJargonCategoryId`, {
        headers: {
          'content-type': 'application/json',
          Authorization: `Bearer ${session}`,
        },
      })
      .then(res => {
        let response = res.data.data.sort(
          (x, y) => y.jargonDescCount - x.jargonDescCount,
        );
        this.getTopTrendingCategoryForHomepage(
          session,
          topCommunityMember,
          response.slice(0, 3),
        );
      })
      .catch(err => {});
  }

  // Trending Api call function
  getTopTrendingCategoryForHomepage(
    session,
    topCommunityMember,
    jargonListData,
  ) {
    // this.showAlert();
    const { page, trandingCategoryList } = this.state;
    this.setState({ isLoading: true });

    const postAllApi =
      session !== null ? 'getPostForDashboard' : 'getAllPostList_For_Guest';
    axios
      .get(
        `${common.getURL()}sayhey/${postAllApi}?pageIndex=${page}&pageSize=${50}`,
        {
          headers: {
            'content-type': 'application/json',
            Authorization: `Bearer ${session}`,
          },
        },
      )
      .then(res => {
        if (res.data.success === true) {
          const newData = res.data.data;

          this.setState({
            topCommunityMember: topCommunityMember,
            jargonListData: jargonListData,
            trandingCategoryList: [...trandingCategoryList, ...newData],
            isLoading: false,
            // refreshing: false,
          });
        }
      })
      .catch(err => {
        // setTimeout(() => { this.hideAlert(); }, 1000);
        this.setState({
          topCommunityMember: topCommunityMember,
          jargonListData: jargonListData,
        });
        this.setState({ isLoading: false });
      });
  }

  // ================================ Pegination ================================
  handleLoadMore = () => {
    const { sessionId, topCommunityMember, jargonListData } = this.state;

    this.setState(
      prevState => ({
        page: prevState.page + 1,
      }),
      () => {
        this.getTopTrendingCategoryForHomepage(
          sessionId,
          topCommunityMember,
          jargonListData,
        );
      },
    );
  };

  // Post View Count API call Function
  postViewCountAPI(item) {
    const params = JSON.stringify({
      PostId: item.postId,
      UserId: this.state.userId,
    });

    axios
      .post(`${common.getURL()}sayhey/SavePostView`, params, {
        headers: {
          'content-type': 'application/json',
          Authorization: `Bearer ${this.state.sessionId}`,
        },
      })
      .then(res => {
        this.props.navigation.navigate('DiscussionDetail', {
          className: 'home',
          postId: item.postId,
          // userId: this.state.userId,
          // selectedUserPic: item.profilePhoto,
          // selectedUserName: item.username,
          // selectedDescription: item.description,
          // categoryId: item.categoryId,
          // categoryName: item.categoryName,
          // categoryImage: item.categoryImage,
          // postData: item,
        });
      })
      .catch(err => {
        Alert.alert(
          'Error',
          err.response.data.message,
          [{ text: 'OK', onPress: () => null }],
          { cancelable: false },
        );
      });
  }

  getTopTrendingCategoryForHomepageReferesh(session) {
    // this.showAlert();
    axios
      .get(`${common.getURL()}sayhey/getTopTrendingCategoryForHomepage`, {
        headers: {
          'content-type': 'application/json',
          Authorization: `Bearer ${session}`,
        },
      })
      .then(res => {
        if (res.data.success === true) {
          this.setState({
            trandingCategoryList: res.data.data,
          });
        }
      })
      .catch(err => {
        // setTimeout(() => { this.hideAlert(); }, 1000);
      });
  }

  followUnFollowUser(userId, username, userFollow) {
    const params = {
      followUserId: userId,
      follow: userFollow === true ? false : true,
    };
    axios
      .post(`${common.getURL()}sayhey/followUnFollowUser`, params, {
        headers: {
          'content-type': 'application/json',
          Authorization: `Bearer ${this.state.sessionId}`,
        },
      })
      .then(res => {
        if (res.data.success === true) {
          this.getTopTrendingPostTalkForHomepage(
            this.state.sessionId,
            this.state.notificationList,
            this.state.whatsNewList,
          );
          this.notifyMessage(
            `You have ${userFollow === true ? 'Unfollowed' : 'followed'} ` +
              username,
          );
          // setTimeout(() => { this.hideAlert(); }, 1000);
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

  deletePostByPostId(postId) {
    // this.showAlert();
    axios
      .delete(`${common.getURL()}sayhey/deletePost/${postId}`, {
        headers: {
          'content-type': 'application/json',
          Authorization: `Bearer ${this.state.sessionId}`,
        },
      })
      .then(res => {
        if (res.data.success === true) {
          this.getTopTrendingCategoryForHomepageReferesh(this.state.sessionId);
          // setTimeout(() => { this.hideAlert(); }, 1000);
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

  SubmitReport() {
    const params = {
      postId: this.state.selectedPostId,
      reportMasterId: this.state.reportMasterId,
      remark: this.state.selectUserTypeReport + ' ' + this.state.reportRemark,
      postCommentId: 0,
    };
    axios
      .post(`${common.getURL()}sayhey/reportPost`, params, {
        headers: {
          'content-type': 'application/json',
          Authorization: `Bearer ${this.state.sessionId}`,
        },
      })
      .then(res => {
        if (res.data.success === true) {
          this.notifyMessage(res.data.message);
          this.setState({
            isErrorReportRemark: false,
            isRepostDialog: false,
            showAlert: false,
            isRepostNextDialog: 0,
          });

          // setTimeout(() => { this.hideAlert(); }, 1000);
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

  // ================ LikeUnLikePost APi call Function  ================
  LikeUnLikePost(postId, postLike) {
    const params = {
      postId: postId,
      like: postLike === true ? false : true,
    };
    axios
      .post(`${common.getURL()}sayhey/likeUnLikePost`, params, {
        headers: {
          'content-type': 'application/json',
          Authorization: `Bearer ${this.state.sessionId}`,
        },
      })
      .then(res => {
        if (res.data.success === true) {
          // this.getTopTrendingCategoryForHomepage(
          //   this.state.sessionId,
          //   this.state.topCommunityMember,
          //   this.state.jargonListData,
          // );
          const updatedPosts = this.state.trandingCategoryList.map(post =>
            post.postId === postId
              ? {
                  ...post,
                  postLike: !postLike,
                  postLikeCount:
                    postLike === true
                      ? post.postLikeCount - 1
                      : post.postLikeCount + 1,
                }
              : post,
          );

          this.setState({ trandingCategoryList: updatedPosts });
          // setPosts(updatedPosts);

          // this.notifyMessage(
          //   `You have ${postLike === true ? 'unlike' : 'like'}`,
          // );
          // setTimeout(() => { this.hideAlert(); }, 1000);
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

  notifyMessage(msg) {
    if (Platform.OS === 'android') {
      ToastAndroid.show(msg, ToastAndroid.LONG, ToastAndroid.BOTTOM);
    } else {
      // AlertIOS.alert(msg);
    }
  }

  onScroll = event => {
    const { navigation } = this.props;
    const currentOffset = event.nativeEvent.contentOffset.y;
    const dif = currentOffset - (this.offset || 0);
    let newState;
    if (dif < 0) {
      newState = {
        showTabBar: true,
      };
      navigation.setParams({ showTabBar: true });
    } else {
      newState = {
        showTabBar: false,
      };
      navigation.setParams({ showTabBar: false });
    }
    this.setState(newState);
    this.offset = currentOffset;
  };

  onToggleSnackBar(referralCode) {
    this.setState({
      inSnackBar: true,
    });
    Clipboard.setString(referralCode);
    this.notifyMessage(`Copy ${referralCode} code`);
  }

  shareWhatsapp = async referralCode => {
    // let msg = `${
    //   this.state.username
    // } is sharing a referral code for the application "sayHey" because ${
    //   this.state.gender === 'Male' || this.state.gender === 'male'
    //     ? 'he'
    //     : this.state.gender === 'FeMale' || this.state.gender === 'female'
    //     ? 'she'
    //     : 'they'
    // } is sharing a referral code for the application "sayHey" because he want's you to feel happy.${'\n'}Claim your Rs 50 in sayHey wallet by downloading the app. ${'\n'} Download the "sayHey" application Android  https://play.google.com/store/apps/details?id=com.sayhey  ${'\n'} IOS  https://apps.apple.com/in/app/sayhey-share-heal-grow/id1673720181 and use my referral code ${referralCode}`;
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

  ReferEarn = () => {
    if (this.state.sessionId !== null) {
      this.shareWhatsapp(this.state.referralCode);
    } else {
      this.props.navigation.replace('UserMobileRegister');
    }
  };

  renderDashboardPost = ({ item, index }) => (
    <View style={styles.postDescListColumnView}>
      {item.imageRequestList.length > 0 ? (
        <View style={{ height: width - 60 }}>
          <DashboardAvView
            type={'image'}
            source={item.imageRequestList[0].imageName}
          />
        </View>
      ) : item.videoName !== '' ? (
        <View style={{ height: width - 60 }}>
          <DashboardAvView
            type={'video'}
            source={item.videoName}
            poster={item.videoThumbnail}
            description={item.description}
            isVideoPlay={item.isVideoPlay}
          />
        </View>
      ) : null}
      <View style={styles.postDescListRowView}>
        <TouchableOpacity
          style={styles.clickUserDetailButton}
          activeOpacity={0.9}
          onPress={() => {}}>
          <Image
            style={styles.userPostDescProfilePic}
            resizeMode={'contain'}
            source={
              item.profilePhoto === ''
                ? require('../../../assets/icons/ic_profile_pic.png')
                : { uri: item.profilePhoto }
            }
          />
          <View
            style={{
              alignItems: 'center',
              alignSelf: 'flex-start',
              justifyContent: 'center',
              alignContent: 'center',
              flexDirection: 'row',
            }}>
            <Text style={styles.userDescText} allowFontScaling={false}>
              {item.username}
            </Text>
            {item.userStatus && (
              <Image
                style={styles.userActiveImage}
                resizeMode="contain"
                source={require('../../../assets/icons/ic_verified_user.png')}
              />
            )}
          </View>
        </TouchableOpacity>
        {this.state.userId !== item.userId && item.userFollow === false && (
          <TouchableOpacity
            onPress={() => {
              this.followUnFollowUser(
                item.userId,
                item.username,
                item.userFollow,
              );
            }}>
            <Text style={styles.userFollowText} allowFontScaling={false}>
              + Buddy
            </Text>
          </TouchableOpacity>
        )}
        <TouchableOpacity
          style={styles.menuOpstionButton}
          activeOpacity={0.8}
          onPress={() => {}}>
          <Image
            style={styles.userPostMenuOptionImage}
            resizeMode={'contain'}
            source={require('../../../assets/icons/ic_arrow_left.png')}
          />
        </TouchableOpacity>
      </View>
    </View>
  );

  renderPostDescription = ({ item, index }) => (
    <TouchableOpacity
      activeOpacity={0.7}
      style={styles.talkDescListColumnView}
      onPress={() => {
        this.state.sessionId !== null
          ? this.props.navigation.navigate('DiscussionDetail', {
              className: 'home',
              postId: item.postId,
              userId: this.state.userId,
              selectedUserPic: item.profilePhoto,
              selectedUserName: item.username,
              selectedDescription: item.description,
              categoryId: item.categoryId,
              categoryName: item.categoryName,
              categoryImage: item.categoryImage,
            })
          : this.props.navigation.replace('UserMobileRegister');
      }}>
      <View style={styles.talkPostDescListRowView}>
        <Image
          style={styles.userPostDescProfilePic}
          resizeMode={'contain'}
          source={
            item.profilePhoto === ''
              ? require('../../../assets/icons/ic_profile_pic.png')
              : { uri: item.profilePhoto }
          }
        />
        <Text style={styles.talkUserNameText} allowFontScaling={false}>
          {item.username}
        </Text>
        {item.isBrandAmbassador && (
          <Image
            style={styles.userActiveImage}
            resizeMode="contain"
            source={require('../../../assets/icons/ic_verified_user.png')}
          />
        )}
      </View>
      <Text
        style={styles.talkDescText}
        ellipsizeMode="tail"
        allowFontScaling={false}>
        {item.description}
      </Text>
      <View
        style={{
          backgroundColor: '#EEEEEE',
          height: 1,
          width: width - 80,
          alignSelf: 'center',
        }}
      />
      <View style={styles.talkCommentRowView}>
        <Text
          style={[
            styles.talkLikeTitle,
            { color: item.postCommentCount === 0 ? '#3185FC' : 'black' },
          ]}
          allowFontScaling={false}>
          {item.postCommentCount === 0
            ? 'Break the ice'
            : item.postCommentCount + ' messages'}
        </Text>
        {this.state.userId === item.userId ? (
          <TouchableOpacity
            style={styles.roportButton}
            onPress={() => {
              this.openDeleteDailg(item.postId);
            }}>
            <Image
              style={styles.userPostLikeImage1}
              resizeMode={'contain'}
              source={require('../../../assets/icons/ic_delete.png')}
            />
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            style={styles.roportButton}
            onPress={() => {
              this.setState({
                isRepostDialog: true,
                selectedPostId: item.postId,
              });
            }}>
            <Image
              style={styles.userPostLikeImage1}
              resizeMode={'contain'}
              source={require('../../../assets/icons/ic_post_report.png')}
            />
            <Text style={styles.ReportTextTitle} allowFontScaling={false}>
              Report
            </Text>
          </TouchableOpacity>
        )}
      </View>
    </TouchableOpacity>
  );

  renderPostReport = ({ item, index }) => (
    <TouchableOpacity
      style={styles.postReportButton}
      onPress={() => {
        this.setState({
          isRepostNextDialog: 1,
          reportMasterId: item.reportMasterId,
          reportDesc: item.reportDesc,
        });
      }}>
      <Text style={styles.postReportText} allowFontScaling={false}>
        {item.reportDesc}
      </Text>
    </TouchableOpacity>
  );

  renderUserMood = ({ item, index }) => (
    <TouchableOpacity
      style={[
        styles.moodViewContainer,
        {
          backgroundColor: this.state.isSelectModeBack
            ? item.isSelectedMode
              ? '#2E1730'
              : '#E5E7EB'
            : 'teansparent',
        },
      ]}
      activeOpacity={0.7}
      onPress={() => {
        let userMoodList = JSON.parse(JSON.stringify(this.state.userMoodList));
        userMoodList.forEach(ele => {
          if (ele.moodMasterId == item.moodMasterId) {
            ele['isSelectedMode'] = true;
          } else {
            ele['isSelectedMode'] = false;
          }
        });
        this.setState({
          isSelectModeBack: true,
          userMoodList: userMoodList,
          selectedMoodName: item.moodName,
          selectedMoodId: item.moodMasterId,
          selectedMoodDescriptionList: item.descriptionList,
        });
      }}>
      <View style={[styles.flexView, { margin: 10 }]}>
        <Image
          style={styles.moodImageIcon}
          resizeMode="contain"
          source={{ uri: item.imageName }}
        />
        <Text
          style={[
            styles.userMoodTitleText,
            {
              color: this.state.isSelectModeBack
                ? item.isSelectedMode
                  ? 'white'
                  : 'black'
                : 'black',
            },
          ]}>
          {item.moodName}
        </Text>
      </View>
    </TouchableOpacity>
  );

  renderCategoryList = ({ item, index }) => (
    <TouchableOpacity
      style={[
        styles.categoryButton,
        {
          backgroundColor: item.isSelected ? '#2E1730' : '#D9D9D9',
        },
      ]}
      onPress={() => {
        let categoryDataList = JSON.parse(
          JSON.stringify(this.state.categoryDataList),
        );
        categoryDataList.forEach(ele => {
          if (ele.categoryId == item.categoryId) {
            ele['isSelected'] = true;
          } else {
            ele['isSelected'] = false;
          }
        });
        this.setState({
          isSelectModeBack: true,
          categoryDataList: categoryDataList,
          isSelectedCategoryId: item.categoryId,
          isSelectedCategoryName: item.categoryName,
        });
      }}>
      <Image
        style={{ width: 15, height: 15, alignSelf: 'center', marginLeft: 8 }}
        resizeMode={'contain'}
        source={{ uri: item.categoryImage }}
      />
      <Text
        style={[
          styles.moodCategoryTitleText,
          { color: item.isSelected ? 'white' : '#2E1730' },
        ]}
        allowFontScaling={false}>
        {item.categoryName}
      </Text>
    </TouchableOpacity>
  );

  renderTopMembers = ({ item, index }) => (
    <View style={styles.topUserView}>
      <View style={styles.topUserProfileView}>
        <Image
          style={styles.topUserProfilePic1}
          resizeMode={Platform.OS === 'ios' ? 'cover' : 'contain'}
          source={
            item.profilePhoto === ''
              ? require('../../../assets/icons/ic_profile_pic.png')
              : { uri: item.profilePhoto }
          }
        />
      </View>

      <TouchableOpacity
        style={styles.picImageButton1}
        activeOpacity={0.8}
        onPress={() => {
          this.state.sessionId !== null
            ? this.state.userId === item.userId
              ? this.props.navigation.navigate('UserProfile')
              : this.props.navigation.navigate('OtherUserProfile', {
                  userId: item.userId,
                  userFollow: item.status === null ? 0 : item.status,
                })
            : this.props.navigation.replace('UserMobileRegister');
        }}>
        <Image
          style={styles.cameraIcon1}
          resizeMode={'contain'}
          source={require('../../../assets/icons/ic_add_post_icon.png')}
        />
      </TouchableOpacity>
    </View>
  );

  renderJargonData = ({ item, index }) => (
    <TouchableOpacity
      style={[styles.jargonColumnView, { backgroundColor: item.color }]}
      activeOpacity={0.7}
      onPress={() => {
        this.props.navigation.navigate('JargonDetail', {
          jargonCategoryId: item.jargonCategoryId,
          jargonTitle: item.title,
        });
      }}>
      <Image
        style={styles.jargonImageView}
        resizeMode={'contain'}
        source={{ uri: item.iconImage }}
      />
      <View
        style={{
          alignItems: 'center',
          alignSelf: 'center',
          justifyContent: 'center',
          alignContent: 'center',
        }}>
        <Text style={styles.jargonTitelText} allowFontScaling={false}>
          {item.title}
        </Text>
        <Text style={styles.totalJargonCountText} allowFontScaling={false}>
          {item.jargonDescCount} FAQ's
        </Text>
      </View>
      {/* </View> */}

      <View style={styles.flexView} />
      <View style={{ flexDirection: 'row' }}>
        <Text style={styles.checkOutNowText} allowFontScaling={false}>
          Check out now
        </Text>
        <Image
          style={styles.jargonNextImageView}
          resizeMode={'contain'}
          source={require('../../../assets/icons/ic_next_month_icon.png')}
        />
      </View>
    </TouchableOpacity>
  );

  renderTopChildCategory = ({ item, index }) => {
    // if (index == 0 && index==1) {
    //   return (
    //     <Text style={styles.header}>item.title</Text>
    //   );
    // }
    return (
      <View
        style={[
          styles.dashboardSubCardView1,
          index < 3 && styles.specialItem,
          {
            marginLeft: 5,
            marginRight: 10,
            // minHeight: width / 2.5,
            //  maxHeight: width / 2.5,
            marginTop: 0,
            borderBottomWidth: 1,
            borderColor: '#EEEEEE',
            // backgroundColor:'#ccc'
          },
        ]}>
        {
          index < 1 && <Text style={{ fontWeight: '700', fontFamily: 'Nunito Sans',color:'grey' }}>Trending</Text>
        }
        <TouchableOpacity
          style={styles.childCategoryButton}
          activeOpacity={0.8}
          onPress={() => {
            this.state.sessionId !== null
              ? this.postViewCountAPI(item)
              : this.props.navigation.navigate('UserMobileRegister');
          }}>
          <View
            style={{ flexDirection: 'row', height: 40, width: screenWidth }}>
            <TouchableOpacity
              onPress={() =>
                this.props.navigation.navigate('OtherUserProfile', {
                  userId: item.userId,
                  userFollow: item.userFollow === null ? 0 : item.userFollow,
                })
              }>
              <Image
                style={styles.userPostDescProfilePic1}
                resizeMode={'cover'}
                source={
                  item.profilePhoto === ''
                    ? require('../../../assets/icons/ic_profile_pic.png')
                    : { uri: item.profilePhoto }
                }
              />
            </TouchableOpacity>
            <Text
              style={[
                styles.talkUserNameText,
                {
                  marginLeft: 7,
                  paddingTop: 2,
                  height: 40,
                  fontSize: 16,
                  fontWeight: '650',
                  // lineHeight:16
                  // width:"30%"
                },
              ]}
              allowFontScaling={false}
              numberOfLines={1}
              ellipsizeMode="tail">
              {item.username}
            </Text>

            {item.isListener && (
              <View>
                <Image
                  style={[styles.userActiveImage, { marginTop: 6 }]}
                  resizeMode="contain"
                  source={icons.icVerifiedTick}
                />
              </View>
            )}

            <Text
              numberOfLines={1}
              ellipsizeMode="tail"
              style={[
                styles.talkUserNameText,
                {
                  marginLeft: 8,
                  color: '#f5b700',
                  fontSize: 14,
                  paddingTop: 2,
                  height: 40,
                },
              ]}
              allowFontScaling={false}>
              {item.hashtag}
            </Text>

            {/*listener call Icon view */}
            {/* {item.isListener && (
              <TouchableOpacity
                style={{
                  width: 30,
                  height: 30,
                  position: 'absolute',
                  right: screenWidth / 6,
                  top: 5,
                }}
                onPress={() => {
                  this.props.navigation.navigate(
                    screenName.ListenerBookScreen,
                    {
                      listenerDetails: item,
                    },
                  );
                }}>
                <Image
                  style={{
                    width: 15,
                    height: 15,

                    alignSelf: 'center',
                    tintColor: colorName.bgPurpleColor,
                  }}
                  resizeMode="contain"
                  source={icons.icCall}
                />
              </TouchableOpacity>
            )} */}
          </View>
          <View style={{ paddingLeft: 45, marginTop: -5 }}>
            <ReadMore
              numberOfLines={5}
              renderTruncatedFooter={this._renderTruncatedFooter}
              renderRevealedFooter={this._renderRevealedFooter}
              // onReady={this._handleTextReady}
            >
              <Text
                style={[styles.categorySubTitleText, { flex: 1, marginTop: 0, color: '#2E1730', }]}
                allowFontScaling={false}>
                {item.description}
              </Text>
            </ReadMore>
          </View>

          {/* <View style={styles.childCatgoryLineView} /> */}
          <View
            style={[
              styles.childRepliesView,
              {
                width: '100%',
                justifyContent: 'space-between',
                paddingLeft: 40,
                marginTop: 10,
              },
            ]}>
            <TouchableOpacity
              style={[styles.childRepliesView, { marginRight: 8, padding: 4 }]}
              onPress={() => {
                this.state.sessionId !== null
                  ? this.LikeUnLikePost(item.postId, item.postLike)
                  : this.props.navigation.navigate('UserMobileRegister');
              }}>
              <Image
                source={
                  item.postLike === false
                    ? require('../../../assets/icons/icLike.png')
                    : require('../../../assets/icons/ic_select_like.png')
                }
                resizeMode="contain"
                style={{ width: 18, height: 16 }}></Image>
              <Text
                style={[styles.seeAllText, { marginLeft: 5 }]}
                allowFontScaling={false}>
                {item.postLikeCount}
              </Text>
            </TouchableOpacity>
            <View style={[styles.childRepliesView, { marginRight: 8 }]}>
              <Image
                source={require('../../../assets/icons/ic_post_view.png')}
                resizeMode="contain"
                style={{ width: 18, height: 16 }}></Image>
              <Text
                style={[styles.seeAllText, { marginLeft: 5 }]}
                allowFontScaling={false}>
                {item.viewCount}
              </Text>
            </View>

            <View style={[styles.childRepliesView, { marginRight: 6 }]}>
              <Image
                source={require('../../../assets/icons/ic_comment.png')}
                resizeMode="contain"
                style={{ width: 16, height: 16 }}></Image>
              <Text
                style={[styles.seeAllText, { marginLeft: 5 }]}
                allowFontScaling={false}>
                {item.postCommentCount}
              </Text>
            </View>

            {/* // Comment by rahul patel 2023-12-15 */}
            <TouchableOpacity
              style={[styles.childRepliesView, { width: 25, height: 20 }]}
              onPress={() => {
                // this.sharePost(item.postId);
                this.generateLink(item);
              }}>
              <Image
                source={require('../../../assets/icons/ic_share_comment.png')}
                resizeMode="contain"
                style={{ width: 16, height: 16 }}></Image>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </View>
    );
  };

  // See all text function
  _renderTruncatedFooter = handlePress => {
    return (
      <Text style={{ color: '#3185FC', marginTop: 5 }} onPress={handlePress}>
        Read more
      </Text>
    );
  };
  // See all text function
  _renderRevealedFooter = handlePress => {
    return (
      <Text style={{ color: '#3185FC', marginTop: 5 }} onPress={handlePress}>
        Show less
      </Text>
    );
  };

  onViewableItemsChanged = ({ viewableItems, changed }) => {
    if (changed[0].item.videoName !== '') {
      let postForDashboardList = JSON.parse(
        JSON.stringify(this.state.postForDashboardList),
      );
      postForDashboardList.forEach(ele => {
        if (ele.videoName !== '') {
          if (ele.postId == changed[0].item.postId) {
            ele['isVideoPlay'] = false;
          } else {
            ele['isVideoPlay'] = true;
          }
        }
      });
      this.setState({
        postForDashboardList: postForDashboardList,
      });
    }
  };

  _onRefresh = () => {
    this.setState({ trandingCategoryList: [], page: 0 });
    this.getUserProfile(this.state.sessionId);
    // this.getTopTrendingUserForHomepage(this.state.sessionId);

    this.setState({ isLoading: true });

    const postAllApi =
      this.state.sessionId !== null
        ? 'getPostForDashboard'
        : 'getAllPostList_For_Guest';
    axios
      .get(
        `${common.getURL()}sayhey/${postAllApi}?pageIndex=${1}&pageSize=${50}`,
        {
          headers: {
            'content-type': 'application/json',
            Authorization: `Bearer ${this.state.sessionId}`,
          },
        },
      )
      .then(res => {
        if (res.data.success === true) {
          this.setState({
            trandingCategoryList: res.data.data,

            isLoading: false,
          });
        }
      })
      .catch(err => {
        // setTimeout(() => { this.hideAlert(); }, 1000);

        this.setState({ isLoading: false });
      });
  };

  // ================================== Deep link GenerateLink Function ==================================
  generateLink = async postObject => {
    // try {
    //   const link = await dynamicLinks().buildShortLink(
    //     {
    //       link: `https://sayheyuser.page.link/6SuK?postId=${postId}`,
    //       domainUriPrefix: 'https://sayheyuser.page.link',
    //       analytics: {
    //         campaign: 'banner',
    //       },
    //       android: {
    //         packageName: 'com.sayhey',
    //       },

    //       // ios: {
    //       //     appStoreId: '123456789',
    //       //     bundleId: 'com.deepLinkingProjectBundleId',
    //       // },
    //     },
    //     console.log('link:', link),
    //     dynamicLinks.ShortLinkType.DEFAULT,
    //   );

    //   return link;
    // } catch (error) {
    //   console.log('Generating Link Error:', error);
    // }

    // console.log('postObject---', postObject);

    const dataBody = {
      dynamicLinkInfo: {
        domainUriPrefix: 'https://links.sayhey.co.in',
        link: `https://links.sayhey.co.in/?postId=${postObject.postId}`,
        androidInfo: {
          androidPackageName: 'com.sayhey',
        },
        iosInfo: {
          iosBundleId: 'in.co.sayheyapp',
          iosAppStoreId: 'id1673720181',
          iosFallbackLink:
            'https://apps.apple.com/in/app/sayhey-share-heal-grow/id1673720181',
        },
        socialMetaTagInfo: {
          socialTitle: postObject.hashtag,
          socialDescription: `${postObject.description.substring(0, 32)}...`,
          socialImageLink: 'https://sayhey.co.in/img/audio-call-icon.png',
        },
      },
    };

    axios
      .post(ApiUrl.DeepLinkFirebaseUrl, dataBody, {
        headers: {
          'content-type': 'application/json',
        },
      })
      .then(async response => {
        try {
          Share.share({
            message: response.data.shortLink,
          });
        } catch (error) {
          console.log('Sharing Error:', error);
        }

        _setLoadingVisible(false);
      })
      .catch(error => {
        _setLoadingVisible(false);
      });
  };

  sharePost = async postId => {
    const getLink = await this.generateLink(postId);
    try {
      Share.share({
        message: getLink,
      });
    } catch (error) {
      console.log('Sharing Error:', error);
    }
  };

  // post FL footer
  renderFooter = () => {
    return this.state.isLoading ? (
      <View style={{ paddingBottom: '10%' }}>
        <ActivityIndicator size="large" color={colorName.bgPurpleColor} />
      </View>
    ) : null;
  };

  // ================================== On Scroll To Top Function ==================================
  OnScrollToTop = () => {
    if (this.flatListRef.current) {
      this.flatListRef.current.scrollToOffset({ animated: true, offset: 0 });
    }
  };

  // ================================== On Scroll Hide show Function ==================================
  handleScroll = event => {
    const currentScrollY = event.nativeEvent.contentOffset.y;

    this.setState(prevState => ({
      isScrollingUp: currentScrollY > prevState.scrollY,
      scrollY: currentScrollY,
    }));
  };

  // ================================== On Swipe  Function ==================================
  onSwipe = index => {
    console.log('index changed', index);

    if (index === 1) {
      this.setState({ ActiveTab: 1, SwipeIndex: 1 });
    } else if (index === 0) {
      this.setState({ ActiveTab: 0, SwipeIndex: 0 });
    }
  };


  render() {
    let {
      sessionId,
      showAlert,
      username,
      postForDashboardList,
      notificationCount,
      notificationList,
      isExitApp,
      whatsNewList,
      refreshing,
      feedTalkList,
      isClickOption,
      isSelectType,
      feedActiveSlide,
      descriptionPostData,
      topCommunityMember,
      jargonListData,
      trandingCategoryList,
      showTabBar,
      profilePhoto,
      referralCode,
      isDeletePost,
      isRepostDialog,
      isRepostNextDialog,
      postReportMaster,
      totalPoints,
      userMoodList,
      isOpenuserMood,
      isSelectModeCount,
      isSelectModeBack,
      selectedMoodName,
      selectedMoodId,
      categoryDataList,
      isSelectedCategoryId,
      isSelectedCategoryName,
      selectedMoodDescriptionList,
      finishTypeWriterCount,
      texts,
      ActiveTab,
      SwipeIndex,
    } = this.state;
    return (
      <SafeAreaView style={styles.safeAreaViewConainer}>
        <StatusBar backgroundColor={'#2E1730'} />
        <>
          <View style={[styles.ViewHeaderContainer]}>
            <View style={[styles.headerRowView, { alignSelf: 'center' }]}>
              {/* <Image style={styles.logoImage} resizeMode='contain' source={require('../../../assets/icons/splash_logo.png')} /> */}

              <View style={styles.headerRightSideRowView}></View>

              <View
                style={[
                  styles.headerRightSideRowViewProfile,
                  { padding: 10 },
                ]}></View>

              <View
                style={{
                  flex: 1,
                  justifyContent: 'flex-start',
                  alignItems: 'center',
                }}>
                <Image
                  style={styles.logoImage}
                  resizeMode="contain"
                  source={require('../../../assets/icons/splash_logo.png')}
                />
              </View>

              <View style={styles.headerRightSideRowView}>
                <TouchableOpacity
                  style={styles.headerRightSideTalkButton}
                  onPress={() => {
                    {
                      sessionId !== null
                        ? this.props.navigation.navigate('Notification', {
                            notificationList: notificationList,
                          })
                        : this.props.navigation.replace('UserMobileRegister');
                    }
                  }}>
                  <View>
                    <Image
                      style={styles.headerRightSideTalkImage}
                      resizeMode={'contain'}
                      source={require('../../../assets/icons/icNotification.png')}
                    />
                    <View style={styles.notificationView}>
                      <Text
                        style={styles.notificationCountText}
                        numberOfLines={1}
                        ellipsizeMode={'tail'}>
                        {notificationCount.toString()}
                      </Text>
                    </View>
                  </View>
                </TouchableOpacity>
              </View>

              <View style={styles.headerRightSideRowViewProfile}>
                <TouchableOpacity
                  style={[
                    styles.headerRightSideTalkButton,
                    {
                      flexDirection: 'row',
                      height: 40,
                      justifyContent: 'center',
                    },
                  ]}
                  activeOpacity={0.7}
                  onPress={() => {
                    {
                      sessionId !== null
                        ? this.props.navigation.navigate('WalletScreen')
                        : this.props.navigation.replace('UserMobileRegister');
                    }
                  }}>
                  <Image
                    style={{
                      width: 20,
                      height: 20,
                      marginRight: 8,
                      marginLeft: -8,
                    }}
                    resizeMode={'contain'}
                    // source={require('../../../assets/icons/coin.gif')}
                    source={icons.icWallet}
                  />
                  <Text
                    style={styles.pointHeaderText}
                    numberOfLines={1}
                    ellipsizeMode={'tail'}>
                    {totalPoints}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>

          {/*tab button view */}
          <View style={styles.tabViewStyle}>
            <TouchableOpacity
              style={styles.tabBtnStyle}
              activeOpacity={0.8}
              onPress={() => this.setState({ ActiveTab: 0, SwipeIndex: 0 })}>
              <Text style={styles.tabTextStyle}>Latest</Text>

              {ActiveTab == 0 ? (
                <View style={styles.tabActiveViewStyle}></View>
              ) : null}
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.tabBtnStyle}
              activeOpacity={0.8}
              onPress={() => this.setState({ ActiveTab: 1, SwipeIndex: 1 })}>
              <Text style={styles.tabTextStyle}>For you</Text>
              {ActiveTab == 1 ? (
                <View style={styles.tabActiveViewStyle}></View>
              ) : null}
            </TouchableOpacity>
          </View>

          <Swiper
            showsButtons={false}
            loop={false}
            index={SwipeIndex}
            onIndexChanged={this.onSwipe}
            activeDotStyle={{
              backgroundColor: 'transparent',
              borderWidth: 0,
              borderColor: 'transparent',
            }}
            dotStyle={{
              backgroundColor: 'transparent',
              borderWidth: 0,
              borderColor: 'transparent',
            }}>
            {/*comment by rahul patel 2024-01-17 tab*/}
            {/* {ActiveTab == 0 ? ( */}
            <>
              <View
                style={[
                  styles.trandingCardViewStyle,
                  {
                    paddingBottom: Platform.OS == 'ios' ? '10%' : '2%',
                    paddingTop: 10,
                    paddingHorizontal: '2%',
                  },
                ]}>

                <FlashList
                  ref={this.flatListRef}
                  data={trandingCategoryList}
                  // data={this.getData()}
                  renderItem={this.renderTopChildCategory}
                  keyExtractor={(item, index) => index.toString()}
                  showsVerticalScrollIndicator={false}
                  removeClippedSubviews={true}
                  estimatedItemSize={200}
                  onScroll={this.handleScroll}
                  scrollEventThrottle={16}
                  windowSize={100}
                  refreshControl={
                    <RefreshControl
                      refreshing={refreshing}
                      onRefresh={this._onRefresh}
                    />
                  }
                  onEndReached={this.handleLoadMore}
                  onEndReachedThreshold={0.1} // Trigger load more when the end is 10% visible
                  ListFooterComponent={this.renderFooter}
                  ListEmptyComponent={
                    <View style={styles.noRecordFound}>
                      <ActivityIndicator
                        size="large"
                        color={colorName.bgPurpleColor}
                      />
                    </View>
                  }
                />

                {/* <FlashList
                  ref={this.flatListRef}
                  data={trandingCategoryList.slice(2)}
                  renderItem={this.renderTopChildCategory}
                  keyExtractor={(item, index) => index.toString()}
                  showsVerticalScrollIndicator={false}
                  removeClippedSubviews={true}
                  estimatedItemSize={200}
                  onScroll={this.handleScroll}
                  scrollEventThrottle={16}
                  windowSize={100}
                  refreshControl={
                    <RefreshControl
                      refreshing={refreshing}
                      onRefresh={this._onRefresh}
                    />
                  }
                  onEndReached={this.handleLoadMore}
                  onEndReachedThreshold={0.1} // Trigger load more when the end is 10% visible
                  ListFooterComponent={this.renderFooter}
                  ListEmptyComponent={
                    <View style={styles.noRecordFound}>
                      <ActivityIndicator
                        size="large"
                        color={colorName.bgPurpleColor}
                      />
                    </View>
                  }
                /> */}
              </View>
            </>
            {/* ) : ( */}

            <View style={[styles.userRegisterCardView, { marginTop: 0 }]}>
              <ScrollView
                scrollEventThrottle={16}
                style={{ marginTop: 10 }}
                removeClippedSubviews={true}
                nestedScrollEnabled={true}
                showsVerticalScrollIndicator={false}>
                <TouchableOpacity
                  style={styles.imgTellBitViewStyle}
                  activeOpacity={1}
                  onPress={() => {
                    this.state.sessionId !== null
                      ? this.setState({
                          isOpenuserMood: true,
                        })
                      : this.props.navigation.navigate('UserMobileRegister');
                  }}>
                  <Image
                    style={styles.imgStyle}
                    resizeMode={'stretch'}
                    source={images.imgTellUsBit}></Image>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.imgbookViewStyle}
                  activeOpacity={1}
                  onPress={() => {
                    sessionId !== null
                      ? this.props.navigation.navigate(
                          screenName.ListenerScreen,
                        )
                      : this.props.navigation.replace('UserMobileRegister');
                  }}>
                  <Image
                    style={styles.imBookStyle}
                    // resizeMode={'cover'}
                    // resizeMode={'stretch'}
                    source={images.imgBooknNow}></Image>
                </TouchableOpacity>

                {topCommunityMember.length !== 0 && (
                  <Text
                    style={[styles.topMemberTitleText, { marginTop: 15 }]}
                    allowFontScaling={false}>
                    TOP COMMUNITY MEMBERS
                  </Text>
                )}
                {topCommunityMember.length !== 0 && (
                  <View style={styles.dashboardSubCardView}>
                    <FlatList
                      data={topCommunityMember}
                      renderItem={this.renderTopMembers}
                      keyExtractor={item => `${item.userId} `}
                      showsHorizontalScrollIndicator={false}
                      windowSize={10}
                      numColumns={3}
                      scrollEventThrottle={16}
                      removeClippedSubviews={true}
                      maxToRenderPerBatch={10}
                      updateCellsBatchingPeriod={100}
                      style={styles.flatListView}
                    />
                  </View>
                )}
                {jargonListData.length !== 0 && (
                  <View
                    style={{
                      flexDirection: 'row',
                      width: '100%',
                      justifyContent: 'space-between',
                    }}>
                    <Text
                      style={styles.learnWithTitleText}
                      allowFontScaling={false}
                      fs
                    >
                      LEARN MORE WITH sayHey
                    </Text>

                    <TouchableOpacity
                      style={{ flexDirection: 'row' }}
                      onPress={() => {
                        this.props.navigation.navigate('JargonList');
                      }}>
                      <Text
                        style={styles.checkOutNowText}
                        allowFontScaling={false}>
                        See all
                      </Text>
                      <Image
                        style={styles.jargonNextImageView}
                        resizeMode={'contain'}
                        source={require('../../../assets/icons/ic_next_month_icon.png')}
                      />
                    </TouchableOpacity>
                  </View>
                )}
                {jargonListData.length !== 0 && (
                  <FlatList
                    // ref={ref => this.flatList = ref}
                    data={jargonListData}
                    renderItem={this.renderJargonData}
                    keyExtractor={item => `${item.jargonCategoryId} `}
                    showsVerticalScrollIndicator={false}
                    windowSize={10}
                    scrollEventThrottle={16}
                    removeClippedSubviews={true}
                    maxToRenderPerBatch={10}
                    updateCellsBatchingPeriod={100}
                    style={[
                      styles.flatListView,
                      { marginTop: 0, marginBottom: 10 },
                    ]}
                  />
                )}
                <Text style={styles.whatsNewTitleText} allowFontScaling={false}>
                  REFER A BUDDY
                </Text>
                {/* <View style={styles.dashboardSubCardView}>
                  <Text style={styles.referTitleText} allowFontScaling={false}>
                    Refer someone you care about to join our app and embark on a
                    journey of self-care together.
                  </Text>
                  <View style={styles.referShareRowView}>
                    <View style={styles.referralCodeRowView}>
                      <Text
                        style={styles.referralCodeText}
                        allowFontScaling={false}>
                        {referralCode === '' ? 'XXXXXXXXXX' : referralCode}
                      </Text>
                      <TouchableOpacity
                        style={styles.referralCopyButton}
                        onPress={() => {
                          sessionId !== null
                            ? this.onToggleSnackBar(referralCode)
                            : this.props.navigation.replace(
                                'UserMobileRegister',
                              );
                        }}>
                        <Image
                          style={styles.referralCopyImage}
                          resizeMode={'contain'}
                          source={require('../../../assets/icons/ic_post_multi_image.png')}
                        />
                      </TouchableOpacity>
                    </View>
                    <TouchableOpacity
                      style={styles.referralWhatsappButton}
                      onPress={() => {
                        sessionId !== null
                          ? this.shareWhatsapp(referralCode)
                          : this.props.navigation.replace('UserMobileRegister');
                      }}>
                      <Image
                        style={styles.referralWhatsappImage}
                        resizeMode={'contain'}
                        source={require('../../../assets/icons/ic_share_code.png')}
                      />
                    </TouchableOpacity>
                  </View>
                </View> */}

                <ReferEarnPopUpUI OnClickRefer={this.ReferEarn} />
                <Text
                  style={styles.createrByTitleText}
                  allowFontScaling={false}>
                  Crafted with{' '}
                  <Image
                    style={styles.hartIcon}
                    resizeMode={'contain'}
                    source={require('../../../assets/icons/ic_select_like.png')}
                  />{' '}
                  by Team sayHey
                </Text>
                <Image
                  style={styles.bottumImageLogo}
                  resizeMode={'contain'}
                  source={require('../../../assets/icons/ic_dashboard_bottum_logo.png')}
                />
                {/* </ScrollView> */}
              </ScrollView>
            </View>
            {/* )} */}
          </Swiper>

          {ActiveTab == 0 && (
            <View style={styles.btnAddViewStyle}>
              <Pressable
                style={styles.btnAddTouchableStyle}
                onPress={() => {
                  sessionId !== null
                    ? this.props.navigation.navigate('SharePostAsMood', {
                        userId: this.state.userId,
                        username: username,
                        profilePhoto: this.state.profilePhoto,
                        moduleType: 'community',
                        categoryId: 0,
                        categoryName: '',
                        isClickOption: true,
                      })
                    : this.props.navigation.navigate('UserMobileRegister');
                }}>
                <Image
                  style={styles.cameraIcon1}
                  resizeMode={'contain'}
                  source={icons.icPlus}
                />

                <Text style={styles.addTextStyle}> Post </Text>
              </Pressable>

              {this.state.isScrollingUp && (
                <View style={styles.topScrollViewStyle}>
                  <TouchableOpacity
                    style={styles.btnTopScrollStyle}
                    onPress={() => {
                      this.OnScrollToTop();
                    }}>
                    <Image
                      source={icons.ic_arrow_left}
                      resizeMode={'contain'}
                      style={styles.btnTopScrollImgStyle}></Image>
                  </TouchableOpacity>
                </View>
              )}
            </View>
          )}

          {isDeletePost && (
            <View style={styles.dailogContainer}>
              <DataDeleteDailog
                onDismiss={() => {
                  this.closeDeleteDailog();
                }}
                titleMsg={'Warning'}
                imagePath={require('../../../assets/icons/ic_cancel.gif')}
                responseMessage={'Do you want to delete post'}
                SayNo={() => {
                  this.closeDeleteDailog();
                }}
                SayYes={() => {
                  this.deletePostByPostId(selecedPostId);
                }}
              />
            </View>
          )}
          {isExitApp && (
            <View style={styles.dailogContainer}>
              <Provider>
                <Portal>
                  <Dialog visible={true} style={{ backgroundColor: 'white' }}>
                    <Dialog.Title style={styles.dailogTitle}>
                      {'Warning'}
                    </Dialog.Title>
                    <Dialog.Content>
                      <ImageBackground
                        style={styles.dailogImageBackground}
                        source={require('../../../assets/icons/ic_dailog_bg.png')}>
                        <Image
                          style={styles.dailogLogoImageMessage}
                          resizeMode={'contain'}
                          source={require('../../../assets/icons/ic_exit.gif')}
                        />
                        <Text style={styles.dailogTextMessageTitle}>
                          {'Are you sure you want to exit?'}
                        </Text>
                        <View
                          style={{
                            flexDirection: 'row',
                            justifyContent: 'flex-end',
                            alignContent: 'flex-end',
                            alignItems: 'flex-end',
                            alignSelf: 'flex-end',
                            margin: 10,
                          }}>
                          <TouchableOpacity
                            style={styles.exitAppYesOrNoButton}
                            onPress={() => {
                              this.closeExitAppDailog();
                            }}>
                            <Text
                              style={styles.avtarButtonText}
                              allowFontScaling={false}>
                              no
                            </Text>
                          </TouchableOpacity>
                          <TouchableOpacity
                            style={styles.exitAppYesOrNoButton}
                            onPress={() => {
                              this.killApp();
                            }}>
                            <Text
                              style={styles.avtarButtonText}
                              allowFontScaling={false}>
                              yes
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
          <SwipeUpDownModal
            modalVisible={isRepostDialog}
            // PressToanimate={true}
            onRequestClose={() => {
              this.closeRepostDialog();
            }}
            ContentModal={
              <TouchableOpacity
                activeOpacity={1}
                style={styles.containerContent}
                onPress={() => {
                  this.closeRepostDialog();
                }}>
                <View style={{ flex: 1 }} />
                {/* <View style={{ flex: 1, }} /> */}
                {isRepostNextDialog === 0 ? (
                  <TouchableOpacity
                    activeOpacity={1}
                    style={styles.containerHeader}>
                    <View style={styles.downLineView} />
                    <Text
                      style={styles.tagDownTitleText}
                      allowFontScaling={false}>
                      Report
                    </Text>
                    <View style={styles.reportDownLineView} />
                    <Text style={styles.repostTitle} allowFontScaling={false}>
                      Why are you reporting this post?
                    </Text>
                    <Text
                      style={styles.repostSubTitle}
                      allowFontScaling={false}>
                      Your report is anonymous, except if you're reporting
                    </Text>
                    <FlatList
                      data={postReportMaster}
                      renderItem={this.renderPostReport}
                      keyExtractor={item => `${item.reportMasterId}`}
                      showsVerticalScrollIndicator={false}
                      style={styles.reportFlatlist}
                    />
                  </TouchableOpacity>
                ) : (
                  isRepostNextDialog === 1 && (
                    <TouchableOpacity
                      activeOpacity={1}
                      style={styles.containerHeader}>
                      <View style={styles.downLineView} />
                      <Image
                        style={styles.reportThankImage}
                        source={require('../../../assets/icons/ic_thank_you_image.png')}
                      />
                      <Text
                        style={styles.repostThankTitle}
                        allowFontScaling={false}>
                        Thanks for letting us know
                      </Text>
                      <Text
                        style={styles.repostThankSubTitle}
                        allowFontScaling={false}>
                        We use these report to:
                      </Text>
                      <View style={styles.reportTitleRowView}>
                        <Image
                          style={styles.downReportImage}
                          resizeMode={'contain'}
                          source={require('../../../assets/icons/ic_info_report.png')}
                        />
                        <Text
                          style={styles.downReportTextTitle}
                          allowFontScaling={false}>
                          Understand problems that people{'\n'}are having with
                          different types of{'\n'}content on SayHey.
                        </Text>
                      </View>
                      <View style={styles.downEyeOffRowView}>
                        <Image
                          style={styles.downEyeOffImage}
                          resizeMode={'contain'}
                          source={require('../../../assets/icons/ic_report_eye_off.png')}
                        />
                        <Text
                          style={styles.downEyeOffTextTitle}
                          allowFontScaling={false}>
                          Show you less of this kind of content{'\n'}in the
                          future.
                        </Text>
                      </View>
                      <TouchableOpacity
                        style={styles.greatButton}
                        onPress={() => {
                          // this.setState({
                          //     isRepostNextDialog: 2
                          // })
                          this.SubmitReport();
                        }}>
                        <Text
                          style={styles.greatButtonText}
                          allowFontScaling={false}>
                          Great, Thanks
                        </Text>
                      </TouchableOpacity>
                    </TouchableOpacity>
                  )
                )}
              </TouchableOpacity>
            }
            ContentModalStyle={styles.Modal}
            onClose={() => {
              this.closeRepostDialog();
            }}
          />

          <SwipeUpDownModal
            modalVisible={isOpenuserMood}
            // PressToanimate={true}
            onRequestClose={() => {
              this.userModeDialog();
            }}
            ContentModal={
              <TouchableOpacity
                activeOpacity={1}
                style={styles.moodContainerContent}
                onPress={() => {
                  this.userModeDialog();
                }}>
                <View style={{ flex: 1 }} />

                <TouchableOpacity
                  activeOpacity={1}
                  style={styles.containerHeader}>
                  <TouchableOpacity
                    style={styles.dailogCloseButton}
                    activeOpacity={0.7}
                    onPress={() => {
                      this.userModeDialog();
                    }}>
                    <Image
                      style={styles.dailogCloseImage}
                      resizeMode={'contain'}
                      source={require('../../../assets/icons/close.png')}
                    />
                  </TouchableOpacity>
                  {isSelectModeCount === 0 && (
                    <Text
                      style={styles.howsMoodTitleText}
                      allowFontScaling={false}>
                      How are you feeling today?
                    </Text>
                  )}
                  {isSelectModeCount === 1 && (
                    // isSelectModeCount === 1 ? <Text style={styles.howsMoodTitleText} allowFontScaling={false}>What is it that you are {selectedMoodName} about?</Text> :
                    <Text
                      style={styles.howsMoodTitleText}
                      allowFontScaling={false}>
                      How would you like to share
                    </Text>
                  )}
                  {isSelectModeCount === 0 && (
                    <FlatList
                      data={userMoodList}
                      numColumns={3}
                      renderItem={this.renderUserMood}
                      // keyExtractor={(item) => `${item.moodMasterId}`}
                      showsVerticalScrollIndicator={false}
                      windowSize={10}
                      scrollEventThrottle={16}
                      removeClippedSubviews={true}
                      maxToRenderPerBatch={10}
                      updateCellsBatchingPeriod={100}
                      style={[
                        styles.userMoodFlatList,
                        { marginBottom: isSelectModeBack ? 10 : 50 },
                      ]}
                    />
                  )}

                  {isSelectModeCount === 1 && (
                    <View style={styles.shareMoodMainViewContainer}>
                      <View style={styles.shareMoodMainRowViewContainer}>
                        <TouchableOpacity
                          style={styles.shareMoodMainButton}
                          onPress={() => {
                            this.userModeDialog();

                            // this.setState({ isSelectModeCount: 0 });
                            // this.setState({ ActiveTab: 0 });
                            this.setState({ ActiveTab: 0, SwipeIndex: 0 });
                          }}>
                          <Text style={styles.shareMoodMainText}>
                            Community
                          </Text>
                          <Image
                            style={styles.shareMoodMainImage}
                            resizeMode={'contain'}
                            source={require('../../../assets/icons/ic_mood_community.png')}
                          />
                          <Text style={styles.shareMoodMainSubText}>
                            Connect with your tribe. Learn from those who
                            overcame similar situations.
                          </Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                          style={[
                            styles.shareMoodMainButton,
                            { marginLeft: 10 },
                          ]}
                          onPress={() => {
                            this.setState({
                              isSelectModeBack: false,
                              isSelectModeCount: 10,
                              isOpenuserMood: false,
                            });

                            sessionId !== null
                              ? this.props.navigation.navigate('ListenerScreen')
                              : this.props.navigation.replace(
                                  'UserMobileRegister',
                                );
                          }}>
                          <Text style={styles.shareMoodMainText}>
                            1:1 session
                          </Text>
                          <Image
                            style={styles.shareMoodMainImage}
                            resizeMode={'contain'}
                            source={require('../../../assets/icons/ic_mood_one_session.png')}
                          />
                          <Text style={styles.shareMoodMainSubText}>
                            Get inspired with a free 10-minute verified peer
                            call
                          </Text>
                        </TouchableOpacity>
                      </View>
                      <View
                        style={{
                          flexDirection: 'row',
                          width: width - 60,
                          margin: 10,
                          alignSelf: 'center',
                          alignItems: 'center',
                          justifyContent: 'center',
                          alignContent: 'center',
                        }}>
                        <View
                          style={{
                            width: 120,
                            height: 1,
                            backgroundColor: '#D9D9D9',
                            borderWidth: 1,
                            borderColor: '#D9D9D9',
                            flex: 1,
                          }}
                        />
                        <Text
                          style={{
                            color: '#A6A6A6',
                            marginLeft: 15,
                            marginRight: 15,
                            fontSize: 14,
                            lineHeight: 18,
                            fontFamily: 'Nunito Sans',
                            alignSelf: 'center',
                            textAlign: 'center',
                          }}>
                          or
                        </Text>
                        <View
                          style={{
                            width: 120,
                            height: 1,
                            backgroundColor: '#D9D9D9',
                            borderWidth: 1,
                            borderColor: '#D9D9D9',
                            flex: 1,
                          }}
                        />
                      </View>
                      <TouchableOpacity
                        style={styles.shareMoodMainJotButton}
                        onPress={() => {
                          sessionId !== null
                            ? this.props.navigation.navigate('SaveUserMood', {
                                description: selectedMoodDescriptionList,
                                // moodMasterId: item.moodMasterId
                              })
                            : this.props.navigation.replace(
                                'UserMobileRegister',
                              );
                        }}>
                        <Text style={styles.shareMoodMainJotButtonText}>
                          Just jot it down in your journal
                        </Text>
                      </TouchableOpacity>
                    </View>
                  )}
                  {isSelectModeBack && (
                    <TouchableOpacity
                      style={{
                        width: width - 50,
                        height: 45,
                        backgroundColor: '#2E1730',
                        borderRadius: 10,
                        alignContent: 'center',
                        alignItems: 'center',
                        alignSelf: 'center',
                        justifyContent: 'center',
                        marginTop: isSelectedCategoryId != 0 ? 10 : 0,
                        marginBottom: isSelectedCategoryId != 0 ? 50 : 150,
                      }}
                      activeOpacity={0.7}
                      onPress={() => {
                        this.setState({
                          isSelectModeCount:
                            isSelectModeCount === 0
                              ? 1
                              : isSelectModeCount === 1
                              ? 2
                              : 0,
                          isSelectModeBack: false,
                        });
                      }}>
                      <Text
                        style={styles.netButtonText}
                        allowFontScaling={false}>
                        Next
                      </Text>
                    </TouchableOpacity>
                  )}
                </TouchableOpacity>
              </TouchableOpacity>
            }
            ContentModalStyle={styles.Modal}
            onClose={() => {
              this.userModeDialog();
            }}
          />
        </>
        {/* <Footer
          imageSource={this.state.profilePhoto}
          homeButton={() => {
            // this.props.navigation.replace('SayHey')
          }}
          clickMenuOption={'SayHey'}
          listenerButton={() => {
            // this.props.navigation.replace('CommunityList', { isClickOption: false, categoryId: 0, categoryName: 'All' })
            // this.props.navigation.replace('CommunityCatoegoryList');

            sessionId !== null
              ? this.props.navigation.navigate('ListenerScreen')
              : this.props.navigation.replace('UserMobileRegister');
          }}
          // sharePostButton={() => {
          //   this.props.navigation.navigate('JargonList');
          // }}
          fourmButton={() => {
            sessionId !== null
              ? this.props.navigation.navigate('JournalDashboard')
              : this.props.navigation.replace('UserMobileRegister');
          }}
          // profileButton={() => {
          //     this.props.navigation.replace('UserProfile')
          // }}
          ProfileButton={() => {
            sessionId !== null
              ? this.props.navigation.navigate('ProileSetting')
              : // ? this.props.navigation.navigate('UserProfile')
                this.props.navigation.replace('UserMobileRegister');
          }}
        /> */}
        {/* } */}
      </SafeAreaView>
    );
  }
}
