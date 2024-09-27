import 'react-native-gesture-handler';
import React from 'react';
import {
  View,
  ImageBackground,
  Platform,
  Text,
  Image,
  TouchableOpacity,
  Alert,
  Dimensions,
  BackHandler,
  StatusBar,
  Modal,
  FlatList,
  Share,
  AlertIOS,
  Linking,
  ToastAndroid,
  SafeAreaView,
  Clipboard,
  Animated,
  RefreshControl,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import Moment from 'moment';
import { Paragraph, Dialog, Portal, Provider } from 'react-native-paper';
import Carousel, { Pagination } from 'react-native-snap-carousel';
import SwipeUpDownModal from 'react-native-swipe-modal-up-down';
import ImageZoom from 'react-native-image-pan-zoom';
import dynamicLinks, { firebase } from '@react-native-firebase/dynamic-links';
import ScreenAnalytics from '../../data/ScreenAnalytics';
import AvView from '../../component/AvView';
import common from '../../data/common';
import ProgressDialog from '../../component/progress_dialog';
import styles from './style';
import Footer from '../../component/footer';
import SelectedAvView from '../../component/SelectedAvView';
import DataDeleteDailog from '../../component/data_delete_dailog';

const { height: SCREEN_HEIGHT } = Dimensions.get('window');
const { width: viewportWidth, width, height } = Dimensions.get('window');
const IS_IPHONE_X = SCREEN_HEIGHT === 812 || SCREEN_HEIGHT === 896;
const STATUS_BAR_HEIGHT = Platform.OS === 'ios' ? (IS_IPHONE_X ? 44 : 20) : 0;
const HEADER_HEIGHT = Platform.OS === 'ios' ? (IS_IPHONE_X ? 88 : 64) : 64;
const NAV_BAR_HEIGHT = HEADER_HEIGHT - STATUS_BAR_HEIGHT;

export default class CommunityList extends React.Component {
  constructor(props) {
    super(props);
    this.likeCount = 0;
    this.state = {
      userName: '',
      showAlert: false,
      sessionId: '',
      categoryDataList: [],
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
      tempDescriptionPostData: [],
      imageHeight: 0,
      activeSlide: 0,
      showPopover: false,
      selectedUserId: 0,
      selectedPostSaved: 0,
      selectedUserFavourite: 0,
      selectedUserFollow: 0,
      selectedPostId: 0,
      selectedCategoryId: 0,
      selectedUserName: '',
      selectUserTypeReport: '',
      reportMasterId: 0,
      userMoodList: [],
      isUserMoodListDailog: false,
      moodMasterId: 0,
      isViewFullVideo: false,
      selectedVideoName: '',
      selectedVideoThumbnail: '',
      selectedImages: [],
      isViewFullImages: false,
      selectedActiveSlide: 0,
      selectedPostLikeCount: '',
      selectedPostCommentCount: '',
      selectedPostLike: 0,
      selectedDescription: '',
      todayMood: '',
      selectedHashTags: '',
      isFetching: false,
      notificationList: [],
      notificationCount: 0,
      textShown: 1,
      isClickOption: false,
      isSelectType: '',
      categoryDataList: [],
      showTabBar: true,
      isDeletePost: false,
      isRepostDialog: false,
      reportMasterId: 0,
      isRepostNextDialog: 0,
      reportDesc: '',
      reportRemark: '',
      isErrorReportRemark: false,
      postReportMaster: [],
      categoryIndex: 0,
      isShowCategoryDetail: false,
      curY: new Animated.Value(0),
      height: 0,
      refreshing: false,
    };
    this.back_Button_Press = this.back_Button_Press.bind(this);
  }

  componentDidMount() {
    ScreenAnalytics('CommunityList');

    BackHandler.addEventListener('hardwareBackPress', this.back_Button_Press);
    AsyncStorage.getItem('accessToken').then(session => {
      this.setState({
        sessionId: session,
        isClickOption: this.props.route.params.isClickOption,
        isSelectType: this.props.route.params.isClickOption ? 'talk' : 'talk',
        // isSelectType: this.props.route.params.isClickOption ? 'talk' : 'feed'
      });

      if (session !== null) {
        this.getPostReportMaster(session);
        // this.getCategoryList(session)
        this.getUserProfile(session);
        this.getPostForDashboard(session, true);
      } else {
        this.getAllPostList_For_Guest(true);
      }

      // this.getUserMoodDataList(session);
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

  componentWillUnmount() {
    BackHandler.removeEventListener(
      'hardwareBackPress',
      this.back_Button_Press,
    );
  }

  back_Button_Press = () => {
    // this.props.navigation.goBack(null);
    this.props.navigation.replace('CommunityCatoegoryList');
    return true;
  };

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
          let dates = res.data.data.dob;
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
            userId: res.data.data.userId,
            username: res.data.data.username,
            mobileNo: res.data.data.mobileNo,
            emailId: res.data.data.emailId,
            fullName: res.data.data.fullName,
            dob: res.data.data.dob,
            gender: res.data.data.gender,
            referralCode: res.data.data.referralCode,
            profilePhoto: res.data.data.profilePhoto,
            status: res.data.data.status,
            bio: res.data.data.bio,
            postCount: res.data.data.postCount,
            followersCount: res.data.data.followersCount,
            followingCount: res.data.data.followingCount,
            userAge: age_now,
            todayMood: res.data.data.todayMood,
          });
          AsyncStorage.setItem('userName', res.data.data.fullName);
          AsyncStorage.setItem('username', res.data.data.username);
          AsyncStorage.setItem('profilePhoto', res.data.data.profilePhoto);
          AsyncStorage.setItem('referralCode', res.data.data.referralCode);
          AsyncStorage.setItem('userId', res.data.data.userId.toString());
          this.getNotificationList(session);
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

  getPostForDashboard(session, isShowAlert) {
    isShowAlert && this.showAlert();
    axios
      .get(`${common.getURL()}sayhey/getPostForDashboard`, {
        headers: {
          'content-type': 'application/json',
          Authorization: `Bearer ${session}`,
        },
      })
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
                  categoryId: item.categoryId,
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
                });
              }
            }
            if (
              item.description !== '' &&
              item.videoName === '' &&
              item.imageRequestList === null
            ) {
              if (this.props.route.params.categoryId === item.categoryId) {
                descriptionPostData.push({
                  postId: item.postId,
                  userId: item.userId,
                  categoryId: item.categoryId,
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
                });
              }
            }
            if (this.state.selectedPostId === item.postId) {
              this.setState({
                selectedPostId: item.postId,
                selectedPostLikeCount: item.postLikeCount,
                selectedPostCommentCount: item.postCommentCount,
                selectedPostLike: item.postLike,
              });
            }
          });
          this.setState({
            postForDashboardList: postForDashboardList,
            descriptionPostData: descriptionPostData,
            tempDescriptionPostData: descriptionPostData,
            showPopover: false,
            showAlert: false,
            isFetching: false,
          });
          // this.topSelectCategory(this.props.route.params.categoryId, this.props.route.params.categoryName)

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

  getAllPostList_For_Guest(isShowAlert) {
    isShowAlert && this.showAlert();
    axios
      .get(`${common.getURL()}sayhey/getAllPostList_For_Guest`, {
        headers: {
          'content-type': 'application/json',
          // "Authorization": `Bearer ${session}`,
        },
      })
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
                  isVideoPlay: true,
                });
              }
            }
            if (
              item.description !== '' &&
              item.videoName === '' &&
              item.imageRequestList === null
            ) {
              if (this.props.route.params.categoryId === item.categoryId) {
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
                });
              }
            }
            if (this.state.selectedPostId === item.postId) {
              this.setState({
                selectedPostId: item.postId,
                selectedPostLikeCount: item.postLikeCount,
                selectedPostCommentCount: item.postCommentCount,
                selectedPostLike: item.postLike,
              });
            }
          });
          this.setState({
            postForDashboardList: postForDashboardList,
            descriptionPostData: descriptionPostData,
            tempDescriptionPostData: descriptionPostData,
            showPopover: false,
            showAlert: false,
            isFetching: false,
          });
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
            notificationCount: res.data.data.length,
          });
        }
      })
      .catch(err => {
        // setTimeout(() => { this.hideAlert(); }, 1000);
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
        Alert.alert(
          'Error',
          err.response.data.message,
          [{ text: 'OK', onPress: () => null }],
          { cancelable: false },
        );
      });
  }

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
          this.getPostForDashboard(this.state.sessionId, false);
          this.notifyMessage(
            `You have ${postLike === true ? 'unlike' : 'like'}`,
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
          this.getPostForDashboard(this.state.sessionId, false);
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

  savePostByUser(postId) {
    const params = {
      postId: postId,
    };
    axios
      .post(`${common.getURL()}sayhey/savePost`, params, {
        headers: {
          'content-type': 'application/json',
          Authorization: `Bearer ${this.state.sessionId}`,
        },
      })
      .then(res => {
        if (res.data.success === true) {
          this.getPostForDashboard(this.state.sessionId, false);
          this.notifyMessage('Post successfully saved');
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
          categoryDataList.push({
            categoryDesc: 'All',
            categoryId: 0,
            categoryImage: '',
            categoryName: 'All',
            lastUpdatedDateTime: '',
            status: 1,
            tags: '',
            isSelected: true,
          });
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
    this.setState({
      isDeletePost: false,
      showAlert: true,
    });
    const params = {};
    axios
      .post(`${common.getURL()}sayhey/deletePost/${postId}`, params, {
        headers: {
          'content-type': 'application/json',
          Authorization: `Bearer ${this.state.sessionId}`,
        },
      })
      .then(res => {
        if (res.data.success === true) {
          this.getPostForDashboard(this.state.sessionId, false);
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
    // if (this.state.reportRemark === '') {
    //     this.setState({
    //         isErrorReportRemark: true
    //     })
    // } else {
    const params = {
      postId: this.state.selectedPostId,
      reportMasterId: this.state.reportMasterId,
      remark: this.state.reportDesc + ' ' + this.state.reportRemark,
      postCommentId: 0,
      // "remark": this.state.selectUserTypeReport + " " + this.state.reportRemark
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
    // }
  }

  callUserBlock(reportMasterId, reportDesc) {
    const params = {};
    axios
      .post(
        `${common.getURL()}sayhey/blockUser?blockUserId=${
          this.state.selectedUserId
        }`,
        params,
        {
          headers: {
            'content-type': 'application/json',
            Authorization: `Bearer ${this.state.sessionId}`,
          },
        },
      )
      .then(res => {
        if (res.data.success === true) {
          this.getPostForDashboard(session, true);
          this.setState({
            isRepostNextDialog: 1,
            reportMasterId: reportMasterId,
            reportDesc: reportDesc,
          });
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
    // }
  }

  generateLink = async (param, value) => {
    try {
      await firebase
        .dynamicLinks()
        .buildLink(
          {
            link: `https://sayhey.page.link/CategoryList?${param}=${value}`,
            ios: {
              bundleId: 'in.co.sayheyapp',
              appStoreId: '1673720181',
            },
            android: {
              packageName: 'com.sayhey',
            },
            domainUriPrefix: `https://sayhey.page.link/CategoryList/`,
          },
          dynamicLinks.ShortLinkType.DEFAULT,
        )
        .then(newLink => {
          return newLink;
        });
    } catch (err) {
      return `Error + ${err}`;
    }
    // return link;
  };

  onShare = async (description, videoName, imageRequestList) => {
    this.generateLink('cid', this.state.selectedCategoryId);
    let msg =
      videoName === ''
        ? imageRequestList.length > 0
          ? imageRequestList[0].imageName
          : description
        : videoName;
    try {
      // const link = dynamicLinks().buildLink(
      //     {
      //         link: `https://sayhey.page.link/CategoryList?cid=${this.state.selectedCategoryId}`,
      //         domainUriPrefix: 'https://sayhey.page.link/CategoryList',
      //         android: {
      //             packageName: 'com.sayhey',
      //         },
      //         ios: {
      //             appStoreId: '1673720181',
      //             bundleId: 'in.co.sayheyapp',
      //         },
      //     },
      //     // dynamicLinks.ShortLinkType.UNGUESSABLE,
      // );
      const option = {
        title:
          'This post caught my eye on sayHey application, and I thought you might find it intersting.',
        message:
          msg +
          `\n Find out more about this on SayHey App https://sayhey.page.link/CategoryList/?cid=${this.state.selectedCategoryId}`,
        // social: Share.Social.WHATSAPP,
        url:
          msg +
          `\n Find out more about this on SayHey App https://sayhey.page.link/CategoryList/?cid=${this.state.selectedCategoryId}`,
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
  };

  wpOnShare = async description => {
    let msg = description;
    try {
      if (msg) {
        let url =
          'whatsapp://send?text=' +
          msg +
          '\n' +
          `Find out more about this on SayHey App https://sayhey.page.link/CategoryList`;
        Linking.openURL(url)
          .then(data => {})
          .catch(() => {
            alert('Make sure WhatsApp installed on your device');
          });
      } else {
        alert('Please enter message to send');
      }
      // const option = {
      //     title: 'This post caught my eye on sayHey application, and I thought you might find it intersting.',
      //     message: msg,
      //     social: Share.Social.WHATSAPP,
      //     whatsAppNumber: "9199999999",
      //     url: '',
      // }
    } catch (error) {
      this.notifyMessage(error.message);
      // alert(error.message);
    }
  };

  closeShowPopover() {
    this.setState({
      showPopover: false,
    });
  }

  closeRepostDialog() {
    this.setState({
      isRepostDialog: false,
      isRepostNextDialog: 0,
    });
  }

  closeShowCategoryDetail() {
    this.setState({
      isShowCategoryDetail: false,
    });
  }

  closeFullImageView() {
    this.setState({
      isViewFullImages: false,
    });
  }

  closeFullVideoView() {
    this.setState({
      isViewFullVideo: false,
    });
  }

  notifyMessage(msg) {
    if (Platform.OS === 'android') {
      ToastAndroid.show(msg, ToastAndroid.LONG, ToastAndroid.BOTTOM);
    } else {
      // AlertIOS.alert(msg);
    }
  }

  handleDoubleTap = (item, type) => {
    this.likeCount++;
    if (this.likeCount == 2) {
      this.LikeUnLikePost(item.postId, item.postLike);
      this.likeCount = 0;
    } else if (this.likeCount == 1) {
      setTimeout(() => {
        if (this.likeCount == 1) {
          this.likeCount = 0;
          if (type === 'image') {
            this.setState({
              selectedImages: item.imageRequestList,
              isViewFullImages: true,
              selectedPostId: item.postId,
              selectedPostLike: item.postLike,
              selectedDescription: item.description,
              selectedPostLikeCount: item.postLikeCount,
              selectedPostCommentCount: item.postCommentCount,
              selectedHashTags: item.hashtag,
            });
          } else {
            this.setState({
              selectedVideoName: item.videoName,
              selectedVideoThumbnail: item.videoThumbnail,
              selectedPostLikeCount: item.postLikeCount,
              selectedPostCommentCount: item.postCommentCount,
              selectedPostId: item.postId,
              selectedPostLike: item.postLike,
              selectedDescription: item.description,
              isViewFullVideo: true,
              selectedHashTags: item.hashtag,
            });
            // this.props.navigation.navigate('PostFullView');
          }
        }
      }, 300);
    }
  };

  handleDoubleTapFull = (postId, postLike) => {
    this.likeCount++;
    if (this.likeCount == 2) {
      this.LikeUnLikePost(postId, postLike);
      this.likeCount = 0;
    } else if (this.likeCount == 1) {
      setTimeout(() => {
        if (this.likeCount == 1) {
          this.likeCount = 0;
        }
      }, 300);
    }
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

  onRefresh = () => {
    this.setState({ isFetching: true }, () => {
      if (this.state.sessionId !== null) {
        this.getPostForDashboard(this.state.sessionId, false);
        this.getNotificationList(this.state.sessionId);
      } else {
        this.getAllPostList_For_Guest(true);
      }
    });
  };

  clickFeedNTalk(isClick) {
    this.setState({
      isClickOption: isClick,
      isSelectType: isClick ? 'talk' : 'feed',
    });
  }

  openDeleteDailg(postId) {
    this.setState({
      selectedPostId: postId,
      isDeletePost: true,
      showPopover: false,
    });
  }

  closeDeleteDailog() {
    this.setState({
      isDeletePost: false,
    });
  }

  convertDate = chatDateTime => {
    var msDiff = Moment(chatDateTime).fromNow();
    if (msDiff === 'a few seconds ago') {
      msDiff = '1 seconds ago';
    } else if (msDiff === 'a minute ago') {
      msDiff = '1 minute ago';
    } else if (msDiff === 'an hour ago') {
      msDiff = '1 hour ago';
    } else if (msDiff === 'a day ago') {
      msDiff = '1 day ago';
    } else if (msDiff === 'a month ago') {
      msDiff = Moment(chatDateTime).format('DD MMMM');
    } else if (msDiff === 'a year ago') {
      msDiff = Moment(chatDateTime).format('DD MMMM');
    }
    return msDiff;
  };

  topSelectCategory(selectCategoryId, selectCategoryName) {
    let categoryName = '',
      categoryIndex;
    let categoryDataList = JSON.parse(
      JSON.stringify(this.state.categoryDataList),
    );
    categoryDataList.forEach((ele, index) => {
      if (ele.categoryId == selectCategoryId) {
        ele['isSelected'] = true;
        categoryName = ele.categoryName;
        categoryIndex = index;
      } else {
        ele['isSelected'] = false;
      }
    });
    this.setState({
      categoryDataList: categoryDataList,
      descriptionPostData:
        item.categoryName === 'All'
          ? this.state.tempDescriptionPostData
          : this.state.tempDescriptionPostData.filter(
              x => x.categoryId === selectCategoryId,
            ),
      // descriptionPostData: selectCategoryName === 'All' ? this.state.tempDescriptionPostData : this.state.tempDescriptionPostData.filter(x => x.hashtag.toString().split(',')[0] === categoryName),
      categoryIndex: categoryIndex,
    });
  }

  changeClickStatus(item) {
    let categoryName = '',
      categoryIndex,
      categoryId;
    let categoryDataList = JSON.parse(
      JSON.stringify(this.state.categoryDataList),
    );
    categoryDataList.forEach((ele, index) => {
      if (ele.categoryId == item.categoryId) {
        ele['isSelected'] = true;
        categoryName = ele.categoryName;
        categoryIndex = index;
        categoryId = ele.categoryId;
      } else {
        ele['isSelected'] = false;
      }
    });
    this.setState({
      categoryDataList: categoryDataList,
      descriptionPostData:
        item.categoryName === 'All'
          ? this.state.tempDescriptionPostData
          : this.state.tempDescriptionPostData.filter(
              x => x.categoryId === categoryId,
            ),
      // descriptionPostData: item.categoryName === 'All' ? this.state.tempDescriptionPostData : this.state.tempDescriptionPostData.filter(x => x.hashtag.toString().split(',')[0] === categoryName),
      categoryIndex: categoryIndex,
    });
  }

  onScroll = event => {
    const { navigation } = this.props;
    const currentOffset = event.nativeEvent.contentOffset.y;
    var currentOffset1 = event.nativeEvent.contentOffset.y;
    var direction = currentOffset1 > this.offset ? 'down' : 'up';
    this.offset = currentOffset1;
    let newState;
    if (direction == 'up') {
      newState = {
        showTabBar: true,
      };
      navigation.setParams({ showTabBar: true });
    } else {
      newState = {
        showTabBar: currentOffset < 30 ? true : false,
      };
      navigation.setParams({ showTabBar: false });
    }
    this.setState(newState);
    this.offset = currentOffset;
  };

  getItemLayout = (data, index) => ({ length: 50, offset: 100 * index, index });

  onToggleSnackBar(description) {
    this.setState({
      inSnackBar: true,
      showPopover: false,
    });
    Clipboard.setString(description);
    this.notifyMessage(`Copy message`);
  }

  renderPostedImage = ({ item, index }, postItem) => (
    // <ImageZoom cropWidth={width}
    //     cropHeight={height}
    //     imageWidth={width}
    //     maxOverflow={0}
    //     onClick={() => {
    //     }}
    //     imageHeight={height}>
    <AvView type={'image'} source={item.imageName} />
    // </ImageZoom>
  );

  renderSelectedPostedImage = ({ item, index }) => (
    <ImageZoom
      cropWidth={width}
      cropHeight={height}
      imageWidth={width}
      imageHeight={height}>
      <SelectedAvView type={'image'} source={item.imageName} />
    </ImageZoom>
  );

  renderPostReport = ({ item, index }) => (
    <TouchableOpacity
      style={styles.postReportButton}
      onPress={() => {
        item.reportDesc === 'Block User'
          ? this.callUserBlock(item.reportMasterId, item.reportDesc)
          : this.setState({
              isRepostNextDialog: 1,
              reportMasterId: item.reportMasterId,
              reportDesc: item.reportDesc,
            });
      }}>
      <Text style={styles.postReportText} allowFontScaling={false}>
        - {item.reportDesc}
      </Text>
    </TouchableOpacity>
  );

  renderPostDescription = ({ item, index }) => (
    <TouchableOpacity
      activeOpacity={0.7}
      style={styles.talkDescListColumnView}
      onPress={() => {
        // this.state.sessionId !== null ?
        this.props.navigation.navigate('DiscussionDetail', {
          className: 'community',
          postId: item.postId,
          userId: this.state.userId,
          selectedUserPic: item.profilePhoto,
          selectedUserName: item.username,
          selectedDescription: item.description,
          categoryId: item.categoryId,
          categoryName: this.props.route.params.categoryName,
          categoryImage: item.categoryImage,
          postUserId: item.userId,
        });
        // : this.props.navigation.navigate('UserMobileRegister');
      }}>
      <View style={styles.postDescListRowView}>
        {/* <ImageBackground style={styles.postUserDescImageBg}> */}
        <View style={{ flex: 1, flexDirection: 'row' }}>
          <Image
            style={styles.userPostDescProfilePic}
            resizeMode={'contain'}
            source={
              item.profilePhoto === ''
                ? require('../../../assets/icons/ic_profile_pic.png')
                : { uri: item.profilePhoto }
            }
          />
          {/* </ImageBackground> */}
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
        <TouchableOpacity
          onPress={() => {
            this.setState({
              showPopover: true,
              selectedUserFollow: item.userFollow ? 1 : 0,
              selectedUserId: item.userId,
              copyDescription: item.description,
              selectedPostId: item.postId,
              selectedCategoryId: item.categoryId, // isUserPostDeletePopover: true,
            });
          }}>
          <Image
            style={[styles.userPostMenuOptionImage, { tintColor: '#616161' }]}
            resizeMode={'contain'}
            source={require('../../../assets/icons/ic_post_menu_option.png')}
          />
        </TouchableOpacity>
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
          alignSelf: 'center',
          width: width - 60,
        }}
      />
      {/* <Text style={styles.hashTagsTextTitle} allowFontScaling={false}>{item.hashtag !== '' && '#' + item.hashtag.toString().replace(/,/g, ', #')}</Text> */}
      {/* <View style={styles.postDescListRowView1} >
                <Image style={styles.userPostLikeImage}
                    resizeMode={'contain'} source={require('../../../assets/icons/ic_like_icon.png')} />
                <Text style={styles.userLikeCountText} allowFontScaling={false}>{item.postLikeCount}</Text>
                <Text style={styles.userCommentCountText} allowFontScaling={false}>{item.postCommentCount}</Text>
                <Text style={styles.userCommentTitle} allowFontScaling={false}>Comments</Text>
            </View> */}
      {/* <View style={{ borderColor: '#EAEAEA', elevation: 0, borderWidth: 1, width: width, marginBottom: 5, marginTop: 15, height: 1 }} /> */}
      <View style={styles.talkCommentRowView}>
        {/* <TouchableOpacity style={{ flex: 1, alignContent: 'center', alignSelf: 'center', }} onPress={() => {
                    this.LikeUnLikePost(item.postId, item.postLike);
                }}>
                    <Image style={styles.userPostLikeImage1}
                        resizeMode={'contain'} source={item.postLike === 0 ? require('../../../assets/icons/ic_like_icon.png') : require('../../../assets/icons/ic_select_like.png')} /> */}
        {/* <Text style={styles.talkLikeTitle} allowFontScaling={false}>{item.postLikeCount} members</Text> */}
        {/* </TouchableOpacity> */}
        {/* <TouchableOpacity style={{ flex: 1, alignContent: 'center', alignSelf: 'center', }} onPress={() => {
                    this.props.navigation.navigate('Comments', { postId: item.postId, username: this.state.username });
                }}>
                    <Image style={styles.userPostLikeImage1}
                        resizeMode={'contain'} source={require('../../../assets/icons/ic_post_comment.png')} /> */}
        <Text
          style={[
            styles.talkLikeTitle,
            {
              color: item.postCommentCount === 0 ? '#3185FC' : 'black',
            },
          ]}
          allowFontScaling={false}>
          {item.postCommentCount === 0
            ? 'Break the ice'
            : item.postCommentCount + ' messages'}
        </Text>

        {/* wp icon comment 2023-09-07 */}
        {/* <TouchableOpacity activeOpacity={.8} style={styles.roportButton} onPress={() => {
                    let msg = 'sayHey,' + "\n" + this.props.route.params.categoryName + "\n" + item.description
                    this.wpOnShare(msg);
                }}>
                    <Image style={styles.userPostLikeImage1}
                        resizeMode={'contain'} source={require('../../../assets/icons/ic_share_wp.png')} />
                </TouchableOpacity> */}

        {/* {
                    this.state.userId === item.userId ? <TouchableOpacity style={styles.roportButton} onPress={() => {
                        this.openDeleteDailg(item.postId);
                    }}>
                        <Image style={styles.userPostLikeImage1}
                            resizeMode={'contain'} source={require('../../../assets/icons/ic_delete.png')} />
                    </TouchableOpacity> : <TouchableOpacity style={styles.roportButton} onPress={() => {
                        // this.onShare(item.description, item.videoName, item.imageRequestList);
                        this.setState({
                            isRepostDialog: true,
                            selectedPostId: item.postId
                            // showPopover: false,
                        })
                    }}>
                        <Image style={styles.userPostLikeImage1}
                            resizeMode={'contain'} source={require('../../../assets/icons/ic_post_report.png')} />
                        <Text style={styles.ReportTextTitle} allowFontScaling={false}>Report</Text>
                    </TouchableOpacity>
                } */}
      </View>
    </TouchableOpacity>
  );

  renderDashboardPost = ({ item, index }) => (
    <View style={styles.postDescListColumnView}>
      <View style={styles.postDescListRowView}>
        <TouchableOpacity
          style={styles.clickUserDetailButton}
          onPress={() => {
            this.state.sessionId !== null
              ? this.state.userId === item.userId
                ? this.props.navigation.navigate('UserProfile')
                : this.props.navigation.navigate('OtherUserProfile', {
                    userId: item.userId,
                    userFollow: item.userFollow === null ? 0 : item.userFollow,
                  })
              : this.props.navigation.navigate('UserMobileRegister');
          }}>
          {/* <ImageBackground style={styles.postUserDescImageBg}> */}
          <Image
            style={styles.userPostDescProfilePic}
            resizeMode={'contain'}
            source={
              item.profilePhoto === ''
                ? require('../../../assets/icons/ic_profile_pic.png')
                : { uri: item.profilePhoto }
            }
          />
          {/* </ImageBackground> */}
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
        </TouchableOpacity>
        {this.state.userId !== item.userId && item.userFollow === 0 && (
          <TouchableOpacity
            onPress={() => {
              this.state.sessionId !== null
                ? this.followUnFollowUser(
                    item.userId,
                    item.username,
                    item.userFollow,
                  )
                : this.props.navigation.navigate('UserMobileRegister');
            }}>
            <Text style={styles.userFollowText} allowFontScaling={false}>
              + Buddy
            </Text>
          </TouchableOpacity>
        )}
        <TouchableOpacity
          style={styles.menuOpstionButton}
          onPress={() => {
            this.state.sessionId !== null
              ? this.setState({
                  showPopover: false,
                  selectedUserId: item.userId,
                  selectedPostSaved: item.postSave ? 1 : 0,
                  selectedUserFavourite: item.userFavourite ? 1 : 0,
                  selectedUserFollow: item.userFollow ? 1 : 0,
                  selectedPostId: item.postId,
                  selectedUserName: item.username,
                  selectedCategoryId: item.categoryId,
                })
              : this.props.navigation.navigate('UserMobileRegister');
            // this.props.navigation.navigate('Chat', {
            //     selectdUser: item.username
            // })
          }}>
          <Image
            style={styles.userPostMenuOptionImage}
            resizeMode={'contain'}
            source={require('../../../assets/icons/ic_post_menu_option.png')}
          />
        </TouchableOpacity>
      </View>
      {item.imageRequestList.length > 0 ? (
        <TouchableOpacity
          activeOpacity={0.8}
          style={[
            styles.clickPostImageButton,
            {
              marginTop: item.description === '' ? 5 : 0,
            },
          ]}
          onPress={() => {
            this.state.sessionId !== null
              ? this.handleDoubleTap(item, 'image')
              : this.props.navigation.navigate('UserMobileRegister');
          }}>
          <Carousel
            ref={c => {
              this.slider1Ref = c;
            }}
            data={item.imageRequestList}
            renderItem={imageItem => this.renderPostedImage(imageItem, item)}
            sliderWidth={viewportWidth}
            itemWidth={viewportWidth}
            inactiveSlideScale={1}
            inactiveSlideOpacity={1}
            firstItem={0}
            pagingEnabled
            loop={false}
            autoplay={false}
            // autoplayDelay={500}
            // autoplayInterval={3000}
            onSnapToItem={index => this.setState({ activeSlide: index })}
          />
          {/* </TouchableOpacity> : item.videoName !== '' ? <TouchableOpacity style={styles.clickPostImageButton} onPress={() => { */}
        </TouchableOpacity>
      ) : item.videoName !== '' ? (
        <TouchableOpacity
          onPress={() => {
            this.state.sessionId !== null
              ? this.handleDoubleTap(item, 'video')
              : this.props.navigation.navigate('UserMobileRegister');
          }}>
          {/* <ImageZoom cropWidth={width}
                            cropHeight={width}
                            imageWidth={width}
                            enableCenterFocus={false}
                            imageHeight={width}> */}
          <AvView
            type={'video'}
            source={item.videoName}
            poster={item.videoThumbnail}
            description={item.description}
            isVideoPlay={index === 0 ? false : item.isVideoPlay}
          />
          {/* </ImageZoom> */}
        </TouchableOpacity>
      ) : null}
      {item.imageRequestList.length > 0 && (
        <Pagination
          dotsLength={item.imageRequestList.length}
          activeDotIndex={this.state.activeSlide}
          containerStyle={styles.paginationContainer}
          dotColor="#2E1730"
          dotStyle={styles.paginationDot}
          inactiveDotColor="white"
          inactiveDotOpacity={1}
          inactiveDotScale={1}
          carouselRef={this.slider1Ref}
          tappableDots={!!this.slider1Ref}
        />
      )}
      {/* <View style={styles.postDescListRowView1} >
                <Image style={styles.userPostLikeImage}
                    resizeMode={'contain'} source={require('../../../assets/icons/ic_like_icon.png')} />
                <Text style={[styles.postLikeCountText, {
                    flex: item.imageRequestList.length < 2 ? 1 : 0
                }]} allowFontScaling={false}>{item.postLikeCount}</Text>
                <Pagination
                    dotsLength={item.imageRequestList.length}
                    activeDotIndex={this.state.activeSlide}
                    containerStyle={styles.paginationContainer}
                    dotColor="#3229BF"
                    dotStyle={styles.paginationDot}
                    inactiveDotColor="black"
                    inactiveDotOpacity={1}
                    inactiveDotScale={1}
                    carouselRef={this.slider1Ref}
                    tappableDots={!!this.slider1Ref}
                />
                <Text style={styles.userCommentCountText} allowFontScaling={false}>{item.postCommentCount}</Text>
                <Text style={styles.userCommentTitle} allowFontScaling={false}>Comments</Text>
            </View> */}
      {/* <View style={styles.commentDataLine} /> */}
      <View style={styles.postCommentRowView}>
        <TouchableOpacity
          style={styles.postFooterButton}
          activeOpacity={1}
          onPress={() => {
            this.state.sessionId !== null
              ? this.LikeUnLikePost(item.postId, item.postLike)
              : this.props.navigation.navigate('UserMobileRegister');
          }}>
          <Image
            style={styles.postFooterLikeImage}
            resizeMode={'contain'}
            source={
              item.postLike === false
                ? require('../../../assets/icons/ic_like_icon.png')
                : require('../../../assets/icons/ic_select_like.png')
            }
          />
          <Text style={styles.userLikeTitle} allowFontScaling={false}>
            {item.postLikeCount}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.postFooterButton}
          activeOpacity={1}
          onPress={() => {
            this.state.sessionId !== null
              ? this.props.navigation.navigate('Comments', {
                  selectType: 2,
                  postId: item.postId,
                  username: this.state.username,
                  selectedDescription: item.description,
                  selectedProfilePic: item.profilePhoto,
                })
              : this.props.navigation.navigate('UserMobileRegister');
          }}>
          <Image
            style={styles.postFooterLikeImage}
            resizeMode={'contain'}
            source={require('../../../assets/icons/ic_post_comment.png')}
          />
          <Text style={styles.userLikeTitle} allowFontScaling={false}>
            {item.postCommentCount}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.postFooterButton}
          activeOpacity={1}
          onPress={() => {
            this.state.sessionId !== null
              ? this.onShare(
                  item.description,
                  item.videoName,
                  item.imageRequestList,
                )
              : this.props.navigation.navigate('UserMobileRegister');
            // this.props.navigation.navigate('Chat', {
            //     selectdUser: item.mobileNo
            // })
            // this.props.navigation.navigate('ChatUserList', {
            //     userId: item.userId,
            // })
          }}>
          <Image
            style={styles.postFooterLikeImage}
            resizeMode={'contain'}
            source={require('../../../assets/icons/ic_post_chat_icon.png')}
          />
          {/* <Text style={styles.userLikeTitle} allowFontScaling={false}>Share</Text> */}
        </TouchableOpacity>
        <View style={styles.flexView} />
      </View>
      {item.postLikeCount !== 0 && (
        <TouchableOpacity
          style={styles.viewAllLikeNCommentButton}
          activeOpacity={0.8}
          onPress={() => {
            this.state.sessionId !== null
              ? this.props.navigation.navigate('Comments', {
                  selectType: 1,
                  postId: item.postId,
                  username: item.username,
                  selectedDescription: item.description,
                  selectedProfilePic: item.profilePhoto,
                })
              : this.props.navigation.navigate('UserMobileRegister');
          }}>
          <Text
            style={styles.viewAllLikeNCommentTitle}
            allowFontScaling={false}>
            {item.postLikeCount} likes
          </Text>
          {/* <Text style={styles.userLikeTitle} allowFontScaling={false}>Share</Text> */}
        </TouchableOpacity>
      )}
      <Text style={styles.createdDateTimeText} allowFontScaling={false}>
        {this.convertDate(item.createdDateTime)}
      </Text>
      {item.description !== '' && (
        <Text
          style={styles.userDescTextTitle}
          numberOfLines={this.state.textShown === index ? undefined : 1}
          ellipsizeMode="tail"
          allowFontScaling={false}>
          <Text
            style={styles.userDescWithUserNameText}
            ellipsizeMode="tail"
            allowFontScaling={false}>
            {item.username}{' '}
          </Text>
          {item.description}
        </Text>
      )}

      {/* <Text style={[styles.hasTagText, {
                marginTop: item.description !== '' ? -10 : 10,
            }]} allowFontScaling={false}>{item.hashtag !== '' && '#' + item.hashtag.toString().replace(/,/g, ', #')}</Text> */}
    </View>
  );

  renderCategory = ({ item, index }) => (
    <TouchableOpacity
      style={[
        styles.categoryButton,
        {
          backgroundColor: item.isSelected ? '#2E1730' : '#D9D9D9',
        },
      ]}
      onPress={() => {
        // this.state.sessionId !== null ?
        //     this.changeClickStatus(item) : this.props.navigation.navigate('UserMobileRegister');
        this.props.navigation.navigate('DiscussionDetail', {
          className: 'community',
          postId: item.postId,
          userId: this.state.userId,
          selectedUserPic: item.profilePhoto,
          selectedUserName: item.username,
          selectedDescription: item.description,
          categoryId: item.categoryId,
          categoryName: item.categoryName,
          categoryImage: item.categoryImage,
        });
      }}>
      <Text
        style={[
          styles.categoryTitleText,
          { color: item.isSelected ? 'white' : '#2E1730' },
        ]}
        allowFontScaling={false}>
        {item.categoryName}
      </Text>
    </TouchableOpacity>
  );

  render() {
    let {
      sessionId,
      categoryDataList,
      showAlert,
      username,
      showPopover,
      selectedUserId,
      selectedUserName,
      selectedPostSaved,
      selectedUserFavourite,
      selectedUserFollow,
      isRepostDialog,
      postReportMaster,
      isRepostNextDialog,
      selectUserTypeReport,
      reportRemark,
      isErrorReportRemark,
      userMoodList,
      isUserMoodListDailog,
      isViewFullVideo,
      selectedVideoName,
      selectedVideoThumbnail,
      selectedImages,
      isViewFullImages,
      selectedActiveSlide,
      selectedPostLikeCount,
      selectedPostCommentCount,
      selectedDescription,
      selectedPostLike,
      todayMood,
      postForDashboardList,
      isFetching,
      selectedHashTags,
      notificationCount,
      notificationList,
      isClickOption,
      isSelectType,
      descriptionPostData,
      showTabBar,
      selectedPostId,
      isDeletePost,
      categoryIndex,
      copyDescription,
      isShowCategoryDetail,
      refreshing,
    } = this.state;
    return (
      <SafeAreaView style={styles.safeAreaViewConainer}>
        <StatusBar backgroundColor={'#2E1730'} />
        <>
          <View style={styles.ViewHeaderContainer}>
            <View style={styles.headerRowView}>
              <TouchableOpacity
                style={styles.openCloseDrawerButton}
                onPress={() => {
                  this.back_Button_Press();
                }}>
                <Image
                  style={styles.backImageTag}
                  source={require('../../../assets/icons/ic_arrow_left.png')}
                  resizeMode={'contain'}
                />
              </TouchableOpacity>
              <Text
                style={styles.detailTitleText}
                numberOfLines={1}
                ellipsizeMode="tail"
                allowFontScaling={false}>
                {this.props.route.params.categoryName}
              </Text>
              {/* {showAlert &&
                                <ProgressDialog
                                    onDismiss={() => {
                                        this.setState({ showAlert: false, })
                                    }} color={'#fff'} />
                            } */}
              {/*  <View style={styles.headerRightSideRowView}>
                                <TouchableOpacity style={styles.headerRightSideTalkButton} onPress={() => {
                                    sessionId !== null ? this.props.navigation.navigate('Notification', { notificationList: notificationList }) : this.props.navigation.navigate('UserMobileRegister');
                                }}>
                                    <ImageBackground>
                                        <Image style={styles.headerRightSideTalkImage}
                                            resizeMode={'contain'} source={require('../../../assets/icons/ic_bell_notification.png')} />
                                        <View style={styles.notificationView}>
                                            <Text style={styles.notificationCountText} numberOfLines={1} ellipsizeMode={'tail'}>{notificationCount.toString()}</Text>
                                        </View>
                                    </ImageBackground>
                                </TouchableOpacity>
                            </View>
                            <View style={styles.headerRightSideRowView}>
                                <TouchableOpacity style={styles.headerRightSideTalkButton} activeOpacity={.7} onPress={() => {
                                    this.setState({
                                        isShowCategoryDetail: true
                                    })
                                }}>
                                    <Image style={[styles.headerRightSideTalkImage, { tintColor: 'white' }]}
                                        resizeMode={'contain'} source={require('../../../assets/icons/ic_post_detail_icon.png')} />
                                </TouchableOpacity>
                            </View> */}
              {/* <View style={styles.headerRightSideRowView}>
                                <TouchableOpacity style={styles.headerRightSideTalkButton} activeOpacity={.7} onPress={() => {
                                    // this.props.navigation.replace('UserProfile');
                                    sessionId !== null ? this.props.navigation.navigate('ChatUserList') : this.props.navigation.navigate('UserMobileRegister');
                                }}>
                                    <Image style={styles.headerRightSideTalkImage}
                                        resizeMode={'contain'} source={require('../../../assets/icons/ic_chat_icon.png')} />
                                </TouchableOpacity>
                            </View> */}
            </View>
          </View>
          {/* <ScrollView */}
          {/* nestedScrollEnabled={true} showsVerticalScrollIndicator={false}> */}

          <View style={styles.userRegisterCardView}>
            {/* <View style={styles.feedNTalkRowView}>
                            <TouchableOpacity style={[styles.feedNTalkButton, { backgroundColor: isClickOption ? 'transparent' : '#2E1730', }]} onPress={() => {
                                this.clickFeedNTalk(false);
                            }}>
                                <Text style={[styles.feedNTalkTitleText, { color: isClickOption ? 'black' : 'white', }]} allowFontScaling={false}>Feed</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={[styles.feedNTalkButton, {
                                backgroundColor: isClickOption ? '#2E1730' : 'transparent',
                            }]} onPress={() => {
                                this.clickFeedNTalk(true);
                            }}>
                                <Text style={[styles.feedNTalkTitleText, {
                                    color: isClickOption ? 'white' : 'black',
                                }]} allowFontScaling={false}>Forum</Text>
                            </TouchableOpacity>
                        </View> */}
            {/* {isSelectType === 'talk' &&  */}
            {/* } */}
            {
              // isSelectType === 'feed' && <FlatList
              // ref={ref => this.flatList = ref}
              // data={postForDashboardList}
              // renderItem={this.renderDashboardPost}
              // onScroll={(e) => this.onScroll(e)}
              // // keyExtractor={(item) => `${item.postId}`}
              // refreshing={isFetching}
              // onRefresh={() => this.onRefresh()}
              // onViewableItemsChanged={this.onViewableItemsChanged}
              // initialNumToRender={1}
              // showsVerticalScrollIndicator={false}
              // windowSize={10}
              // scrollEventThrottle={16}
              // removeClippedSubviews={true}
              // maxToRenderPerBatch={10}
              // updateCellsBatchingPeriod={100}
              // ListEmptyComponent={<View style={styles.noRecordFound}>
              // <Image style={styles.noRecordNNoIntImageView} source={require('../../../assets/icons/ic_norecord_found.png')} resizeMode={'contain'} />
              // </View>}
              // ListHeaderComponent={<View>
              //     <FlatList
              //         data={categoryDataList}
              //         renderItem={this.renderCategoryList}
              //         windowSize={10}
              //         removeClippedSubviews={true}
              //         maxToRenderPerBatch={10}
              //         updateCellsBatchingPeriod={100}
              //         keyExtractor={(item) => `${item.categoryId}`}
              //         horizontal={true}
              //         showsHorizontalScrollIndicator={false} />
              // </View>
              // }
              // style={styles.postDescFlatList} />
            }
            {isSelectType === 'talk' && (
              <View>
                <FlatList
                  data={categoryDataList}
                  renderItem={this.renderCategory}
                  keyExtractor={item => `${item.categoryId}`}
                  windowSize={10}
                  ref={ref => (this.flatListCategory = ref)}
                  horizontal
                  removeClippedSubviews={true}
                  initialScrollIndex={categoryIndex}
                  getItemLayout={this.getItemLayout}
                  initialNumToRender={100}
                  maxToRenderPerBatch={10}
                  updateCellsBatchingPeriod={100}
                  style={[
                    styles.categoryFlatList,
                    { marginTop: categoryDataList.length === 0 ? 0 : 10 },
                  ]}
                  showsHorizontalScrollIndicator={false}
                />
                <FlatList
                  data={descriptionPostData}
                  // data={descriptionPostData.sort((x, y) => y.postCommentCount - x.postCommentCount)}
                  renderItem={this.renderPostDescription}
                  // keyExtractor={(item) => `${item.categoryId}`}
                  // onScroll={(e) => this.onScroll(e)}
                  windowSize={10}
                  scrollEventThrottle={16}
                  removeClippedSubviews={true}
                  maxToRenderPerBatch={10}
                  updateCellsBatchingPeriod={100}
                  style={styles.talkDescFlatList}
                  // ListHeaderComponent={}
                  ListEmptyComponent={
                    <View style={styles.noRecordFound}>
                      <Image
                        style={[
                          styles.noRecordNNoIntImageView,
                          { marginTop: 50 },
                        ]}
                        source={require('../../../assets/icons/loader.gif')}
                        resizeMode={'contain'}
                      />
                    </View>
                  }
                  refreshControl={
                    <RefreshControl
                      refreshing={refreshing}
                      onRefresh={this.onRefresh}
                    />
                  }
                  showsVerticalScrollIndicator={false}
                />
              </View>
            )}
            {descriptionPostData.length === 0 && (
              <View style={styles.noRecordFound}>
                <Image
                  style={styles.noRecordNNoIntImageView}
                  source={require('../../../assets/icons/ic_norecord_found.png')}
                  resizeMode={'contain'}
                />
              </View>
            )}
          </View>
          {
            isSelectType === 'feed'
              ? showTabBar && (
                  <TouchableOpacity
                    style={styles.addNewPostButton}
                    activeOpacity={0.7}
                    onPress={() => {
                      sessionId !== null
                        ? this.props.navigation.replace('SharePost', {
                            moduleType: 'community',
                            isClickOption: false,
                          })
                        : this.props.navigation.navigate('UserMobileRegister');
                    }}>
                    <Image
                      style={styles.addPostImage}
                      resizeMode={'contain'}
                      source={require('../../../assets/icons/ic_add_post_icon.png')}
                    />
                  </TouchableOpacity>
                )
              : showTabBar && (
                  <TouchableOpacity
                    style={styles.addNewPostButton}
                    activeOpacity={0.7}
                    onPress={() => {
                      sessionId !== null
                        ? this.props.navigation.replace('SharePostAsMood', {
                            userId: this.state.userId,
                            username: username,
                            profilePhoto: this.state.profilePhoto,
                            moduleType: 'community',
                            categoryId: this.props.route.params.categoryId,
                            categoryName: this.props.route.params.categoryName,
                            isClickOption: true,
                          })
                        : this.props.navigation.navigate('UserMobileRegister');
                    }}>
                    <Image
                      style={styles.addPostImage}
                      resizeMode={'contain'}
                      source={require('../../../assets/icons/ic_plus.png')}
                    />
                  </TouchableOpacity>
                )
            // <TouchableOpacity style={styles.todayMindButton} activeOpacity={.7} onPress={() => {
            //     sessionId !== null ? this.props.navigation.replace('SharePostAsMood', {
            //         userId: this.state.userId,
            //         username: username,
            //         profilePhoto: this.state.profilePhoto,
            //         moduleType: 'community',
            //         isClickOption: true
            //     }) : this.props.navigation.navigate('UserMobileRegister');
            // }}>
            //     <Text style={styles.todayMindTitle} allowFontScaling={false}>Share/Express/Ask what's affecting you?</Text>
            // </TouchableOpacity>
          }
          {/* </ScrollView> */}
        </>
        {/* {showTabBar && */}
        <Footer
          imageSource={this.state.profilePhoto}
          homeButton={() => {
            this.props.navigation.replace('SayHey');
          }}
          clickMenuOption={'Community'}
          searchButton={() => {
            // this.props.navigation.replace('SearchPost')
          }}
          sharePostButton={() => {
            this.props.navigation.navigate('JargonList');
          }}
          fourmButton={() => {
            sessionId != null
              ? this.props.navigation.navigate('JournalDashboard')
              : this.props.navigation.navigate('UserMobileRegister');
          }}
          // profileButton={() => {
          //     this.props.navigation.replace('UserProfile')
          // }}
        />
        {/* } */}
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
                this.deletePostByPostId(selectedPostId);
              }}
            />
          </View>
        )}
        <SwipeUpDownModal
          modalVisible={showPopover}
          // PressToanimate={true}
          PressToanimate={false}
          onRequestClose={() => {
            this.closeShowPopover();
          }}
          // DisableHandAnimation={false}
          ContentModal={
            <TouchableOpacity
              activeOpacity={1}
              style={styles.containerContent}
              onPress={() => {
                this.closeShowPopover();
              }}>
              <View style={styles.flexView} />
              <View style={styles.flexView} />
              <TouchableOpacity
                activeOpacity={1}
                style={styles.containerHeader}>
                {/* <View style={styles.downLineView} /> */}
                <TouchableOpacity
                  activeOpacity={1}
                  style={styles.dailogCloseButton}
                  onPress={() => {
                    this.closeShowPopover();
                  }}>
                  <Image
                    source={require('../../../assets/icons/ic_post_close.png')}
                    style={styles.categoryDailogCloseImage}
                    resizeMode="contain"
                  />
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.downRowView}
                  activeOpacity={0.8}
                  onPress={() => {
                    this.onShare(copyDescription, '', []);
                  }}>
                  {/* <View style={styles.downAnyoneView}> */}
                  <Image
                    style={styles.addPostImage}
                    resizeMode={'contain'}
                    source={require('../../../assets/icons/ic_share_code.png')}
                  />
                  <Text
                    style={[styles.anyoneTitle, { marginLeft: 10 }]}
                    allowFontScaling={false}>
                    Share
                  </Text>
                  {/* </View> */}
                </TouchableOpacity>
                <TouchableOpacity
                  activeOpacity={0.8}
                  style={styles.downRowView}
                  onPress={() => {
                    this.setState({
                      isRepostDialog: true,
                      showPopover: false,
                    });
                  }}>
                  {/* <View style={styles.downAnyoneView}> */}
                  <Image
                    style={styles.addPostImage}
                    resizeMode={'contain'}
                    source={require('../../../assets/icons/ic_post_report.png')}
                  />
                  <Text
                    style={[styles.reportTitle, { marginLeft: 10 }]}
                    allowFontScaling={false}>
                    Report Thread
                  </Text>
                  {/* </View> */}
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.downRowView}
                  activeOpacity={0.8}
                  onPress={() => {
                    this.state.userId === selectedUserId
                      ? this.props.navigation.navigate('UserProfile')
                      : this.props.navigation.navigate('OtherUserProfile', {
                          userId: selectedUserId,
                          userFollow:
                            selectedUserFollow === null
                              ? 0
                              : selectedUserFollow,
                        });
                  }}>
                  {/* <View style={styles.downAnyoneView}> */}
                  <Image
                    style={styles.addPostImage}
                    resizeMode={'contain'}
                    source={require('../../../assets/icons/ic_view_profile_down.png')}
                  />
                  <Text
                    style={[styles.anyoneTitle, { marginLeft: 10 }]}
                    allowFontScaling={false}>
                    View Profile
                  </Text>
                  {/* </View> */}
                </TouchableOpacity>
                <TouchableOpacity
                  style={
                    this.state.userId === selectedUserId
                      ? styles.downRowView
                      : styles.lastDownRowView
                  }
                  activeOpacity={0.8}
                  onPress={() => {
                    this.onToggleSnackBar(copyDescription);
                  }}>
                  <Image
                    style={styles.addPostImage}
                    resizeMode={'contain'}
                    source={require('../../../assets/icons/ic_copy_msg.png')}
                  />
                  <Text
                    style={[styles.anyoneTitle, { marginLeft: 10 }]}
                    allowFontScaling={false}>
                    Copy message
                  </Text>
                </TouchableOpacity>
                {this.state.userId === selectedUserId && (
                  <TouchableOpacity
                    style={styles.lastDownRowView}
                    activeOpacity={0.8}
                    onPress={() => {
                      this.openDeleteDailg(selectedPostId);
                    }}>
                    <Image
                      style={styles.addPostImage}
                      resizeMode={'contain'}
                      source={require('../../../assets/icons/ic_delete.png')}
                    />
                    <Text
                      style={[styles.anyoneTitle, { marginLeft: 10 }]}
                      allowFontScaling={false}>
                      Delete
                    </Text>
                  </TouchableOpacity>
                )}
                {/*  <TouchableOpacity style={styles.downRowView} onPress={() => {
                                    this.favouriteUnFavouriteUser(selectedUserId, selectedUserFavourite);
                                }}>
                                    <Image style={styles.downGlogImage}
                                        resizeMode={'contain'}
                                        source={selectedUserFavourite === 0 ? require('../../../assets/icons/ic_post_favourite.png') : require('../../../assets/icons/ic_selected_favorite.png')} />
                                    <View style={styles.downAnyoneView}>
                                        <Text style={styles.anyoneTitle} allowFontScaling={false}>Favourite</Text>
                                    </View>
                                </TouchableOpacity> */}
              </TouchableOpacity>
            </TouchableOpacity>
          }
          ContentModalStyle={styles.Modal}
          onClose={() => {
            this.closeShowPopover();
          }}
        />
        <SwipeUpDownModal
          modalVisible={isShowCategoryDetail}
          // PressToanimate={true}
          PressToanimate={false}
          onRequestClose={() => {
            this.closeShowCategoryDetail();
          }}
          // DisableHandAnimation={false}
          ContentModal={
            <TouchableOpacity
              activeOpacity={1}
              style={styles.containerContent}
              onPress={() => {
                this.closeShowCategoryDetail();
              }}>
              <View style={styles.flexView} />
              <View style={styles.flexView} />
              <TouchableOpacity
                activeOpacity={0.8}
                style={styles.containerHeader}>
                {/* <View style={styles.downLineView} /> */}
                <TouchableOpacity
                  activeOpacity={0.9}
                  style={styles.dailogCloseButton}
                  onPress={() => {
                    this.closeShowCategoryDetail();
                  }}>
                  <Image
                    source={require('../../../assets/icons/ic_post_close.png')}
                    style={styles.categoryDailogCloseImage}
                    resizeMode="contain"
                  />
                </TouchableOpacity>
                <Image
                  source={{ uri: this.props.route.params.categoryImage }}
                  style={styles.categoryImage}
                  resizeMode="contain"
                />
                <View style={styles.downRowView}>
                  <View style={styles.downAnyoneView}>
                    <Text
                      style={styles.dailogCategoryTitleText}
                      allowFontScaling={false}>
                      {this.props.route.params.categoryName}
                    </Text>
                  </View>
                </View>
                <Text
                  style={[
                    styles.catogiryDecsText,
                    { marginLeft: 30, marginBottom: 20 },
                  ]}
                  allowFontScaling={false}>
                  {this.props.route.params.categoryDesc}
                </Text>
              </TouchableOpacity>
            </TouchableOpacity>
          }
          ContentModalStyle={styles.Modal}
          onClose={() => {
            this.closeShowCategoryDetail();
          }}
        />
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
              {
                isRepostNextDialog === 0 ? (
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
                )
                // : isRepostNextDialog === 2 ? <TouchableOpacity activeOpacity={1} style={styles.containerHeader}>
                //     <View style={styles.downLineView} />
                //     <View style={styles.rowViewContainer}>
                //         <TouchableOpacity onPress={() => {
                //             this.setState({
                //                 isRepostNextDialog: 1
                //             })
                //         }}>
                //             <Image style={styles.downArrowLeftImage} resizeMode={'contain'} source={require('../../../assets/icons/ic_arrow_left.png')} />
                //         </TouchableOpacity>
                //         <Text style={styles.supportActionDownTitleText} allowFontScaling={false}>Support actions</Text>
                //     </View>
                //     <View style={styles.reportDownLineView} />
                //     <Text style={styles.repostTitle} allowFontScaling={false}>What else would you like to do?</Text>
                //     <Text style={styles.repostSubTitle} allowFontScaling={false}>We won’t let them know if you take any of these actions.</Text>
                //     <TouchableOpacity style={styles.downBlockButton} onPress={() => {
                //         this.setState({
                //             isRepostNextDialog: 3,
                //             selectUserTypeReport: 'Block ' + selectedUserName
                //         })
                //     }}>
                //         <Text style={styles.userBlockTitleText} allowFontScaling={false}>Block {selectedUserName}</Text>
                //     </TouchableOpacity>
                //     <View style={styles.reportDownLineView} />
                //     <TouchableOpacity style={styles.downBlockButton} onPress={() => {
                //         this.setState({
                //             isRepostNextDialog: 3,
                //             selectUserTypeReport: 'Restrict ' + selectedUserName
                //         })
                //     }}>
                //         <Text style={styles.userBlockTitleText} allowFontScaling={false}>Restrict {selectedUserName}</Text>
                //     </TouchableOpacity>
                //     <View style={styles.reportDownLineView} />
                //     <TouchableOpacity style={styles.downLernMoreButton} onPress={() => {

                //     }}>
                //         <Text style={styles.userBlockTitleText} allowFontScaling={false}>Learn more</Text>
                //     </TouchableOpacity>
                // </TouchableOpacity> : <TouchableOpacity activeOpacity={1} style={styles.containerHeader}>
                //     <View style={styles.downLineView} />
                //     <View style={styles.rowViewContainer}>
                //         <TouchableOpacity onPress={() => {
                //             this.setState({
                //                 isRepostNextDialog: 2
                //             })
                //         }}>
                //             <Image style={styles.downArrowLeftImage} resizeMode={'contain'} source={require('../../../assets/icons/ic_arrow_left.png')} />
                //         </TouchableOpacity>
                //         <Text style={styles.supportActionDownTitleText} allowFontScaling={false}>Report</Text>
                //     </View>
                //     <View style={styles.reportDownLineView} />
                //     <Text style={styles.repostSubTitle} allowFontScaling={false}>Help us understand the problem.</Text>
                //     <View style={styles.reportDownLineView} />
                //     <View style={styles.emailView}>
                //         <Image style={styles.downReportSearchImage} resizeMode={'contain'} source={require('../../../assets/icons/ic_search.png')} />
                //         <TextInput
                //             placeholder='What are you trying to report?'
                //             inlineImagePadding={100}
                //             value={reportRemark}
                //             keyboardType="default"
                //             fontFamily='Nunito-Regular'
                //             underlineColor='transparent'
                //             activeUnderlineColor="#000000"
                //             placeholderTextColor="#8A8A8A"
                //             onChangeText={(text) => this.setState({ reportRemark: text })}
                //             style={styles.aboutMeTextInput}
                //             allowFontScaling={false}
                //         />
                //     </View>
                //     {isErrorReportRemark === true && <Text style={styles.validPostcode} allowFontScaling={false}>Enter What are you trying to report?</Text>}
                //     <TouchableOpacity style={styles.loginButton} onPress={() => {
                //         this.SubmitReport();
                //     }}>
                //         <ImageBackground source={require('../../../assets/icons/ic_button_positve.png')}
                //             resizeMode='cover'>
                //             <Text style={styles.submitButtonText} allowFontScaling={false}>Submit Report</Text>
                //         </ImageBackground>
                //     </TouchableOpacity>
                // </TouchableOpacity>
              }
            </TouchableOpacity>
          }
          ContentModalStyle={styles.Modal}
          onClose={() => {
            this.closeRepostDialog();
          }}
        />
        {isViewFullVideo && (
          <Provider>
            <Portal>
              <Modal
                style={styles.fullModalView}
                visible={isViewFullVideo}
                onDismiss={() => this.closeFullVideoView()}
                onRequestClose={() => {
                  this.closeFullVideoView();
                }}>
                <TouchableOpacity
                  activeOpacity={1}
                  style={styles.fullViewClickButton}
                  onPress={() => {
                    this.handleDoubleTapFull(selectedPostId, selectedPostLike);
                  }}>
                  <AvView
                    type={'video'}
                    source={selectedVideoName}
                    poster={selectedVideoThumbnail}
                    description={selectedDescription}
                    isVideoPlay={false}
                  />
                </TouchableOpacity>
                {selectedDescription !== '' && (
                  <View style={styles.postDescListRowView2}>
                    <Text
                      style={styles.fullViewUserDescTextTitle}
                      numberOfLines={1}
                      ellipsizeMode="tail"
                      allowFontScaling={false}>
                      {selectedDescription}
                    </Text>
                  </View>
                )}
                <View style={styles.postDescListRowView2}>
                  <Text
                    style={[
                      styles.fullViewDescText,
                      { marginTop: selectedDescription !== '' ? -10 : 10 },
                    ]}
                    allowFontScaling={false}>
                    {selectedHashTags !== '' &&
                      '#' + selectedHashTags.toString().replace(/,/g, ', #')}
                  </Text>
                </View>
                <View style={styles.postDescListRowView2}>
                  <Image
                    style={styles.fullViewUserPostLikeImage1}
                    resizeMode={'contain'}
                    source={require('../../../assets/icons/ic_like_icon.png')}
                  />
                  <Text
                    style={styles.fullViewUserLikeCountText1}
                    allowFontScaling={false}>
                    {selectedPostLikeCount}
                  </Text>
                  <Text
                    style={styles.fullViewUserCommentCountText1}
                    allowFontScaling={false}>
                    {selectedPostCommentCount}
                  </Text>
                  <Text
                    style={styles.fullViewUserCommentTitle1}
                    allowFontScaling={false}>
                    Comments
                  </Text>
                </View>
                <View style={styles.fullViewRowView1}>
                  <TouchableOpacity
                    style={styles.fullViewLikeButton}
                    onPress={() => {
                      this.LikeUnLikePost(selectedPostId, selectedPostLike);
                    }}>
                    <Image
                      style={styles.userPostLikeImage1}
                      resizeMode={'contain'}
                      source={
                        selectedPostLike === 0
                          ? require('../../../assets/icons/ic_like_icon.png')
                          : require('../../../assets/icons/ic_select_like.png')
                      }
                    />
                    <Text style={styles.userLikeTitle} allowFontScaling={false}>
                      Like
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.fullViewLikeButton}
                    onPress={() => {
                      this.closeFullVideoView();
                      this.props.navigation.navigate('Comments', {
                        postId: selectedPostId,
                        username: this.state.username,
                      });
                    }}>
                    <Image
                      style={styles.userPostLikeImage1}
                      resizeMode={'contain'}
                      source={require('../../../assets/icons/ic_post_comment.png')}
                    />
                    <Text style={styles.userLikeTitle} allowFontScaling={false}>
                      Comment
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.fullViewLikeButton}
                    onPress={() => {
                      this.onShare(
                        selectedDescription,
                        selectedVideoName,
                        selectedImages,
                      );
                    }}>
                    <Image
                      style={styles.userPostLikeImage1}
                      resizeMode={'contain'}
                      source={require('../../../assets/icons/ic_post_share.png')}
                    />
                    <Text style={styles.userLikeTitle} allowFontScaling={false}>
                      Share
                    </Text>
                  </TouchableOpacity>
                </View>
                <View style={styles.fullViewHeaderRowView}>
                  <TouchableOpacity
                    style={styles.fullViewHeaderBackButton}
                    onPress={() => {
                      this.closeFullVideoView();
                    }}>
                    <Image
                      style={styles.fullViewHeaderBackImage}
                      resizeMode="contain"
                      source={require('../../../assets/icons/ic_arrow_left.png')}
                    />
                  </TouchableOpacity>
                  <Text
                    style={styles.fullViewHeaderTitleText}
                    allowFontScaling={false}>
                    {this.state.username}
                  </Text>
                </View>
              </Modal>
            </Portal>
          </Provider>
        )}
        {isViewFullImages && (
          <Provider>
            <Portal>
              <Modal
                style={styles.fullImageModalView}
                visible={isViewFullImages}
                onDismiss={() => this.closeFullImageView()}
                onRequestClose={() => {
                  this.closeFullImageView();
                }}>
                <TouchableOpacity
                  activeOpacity={1}
                  style={styles.fullViewClickButton}
                  onPress={() => {
                    this.handleDoubleTapFull(selectedPostId, selectedPostLike);
                  }}>
                  <Carousel
                    ref={c => {
                      this.Selectedslider1Ref = c;
                    }}
                    data={selectedImages}
                    renderItem={this.renderSelectedPostedImage}
                    sliderWidth={viewportWidth}
                    itemWidth={viewportWidth}
                    inactiveSlideScale={1}
                    inactiveSlideOpacity={1}
                    firstItem={0}
                    pagingEnabled
                    loop={false}
                    autoplay={false}
                    // autoplayDelay={500}
                    // autoplayInterval={3000}
                    onSnapToItem={index =>
                      this.setState({ selectedActiveSlide: index })
                    }
                  />
                  <Pagination
                    dotsLength={selectedImages.length}
                    activeDotIndex={selectedActiveSlide}
                    containerStyle={styles.fullViewPaginationContainer}
                    dotColor="#3229BF"
                    dotStyle={styles.paginationDot}
                    inactiveDotColor="white"
                    inactiveDotOpacity={1}
                    inactiveDotScale={1}
                    carouselRef={this.Selectedslider1Ref}
                    tappableDots={!!this.Selectedslider1Ref}
                  />
                  {selectedDescription !== '' && (
                    <Text
                      style={styles.fullViewUserDescTextTitle}
                      numberOfLines={1}
                      ellipsizeMode="tail"
                      allowFontScaling={false}>
                      {selectedDescription}
                    </Text>
                  )}
                  <Text
                    style={[
                      styles.fullViewDescText,
                      {
                        marginTop: selectedDescription !== '' ? -10 : 10,
                      },
                    ]}
                    allowFontScaling={false}>
                    {selectedHashTags !== '' &&
                      '#' + selectedHashTags.toString().replace(/,/g, ', #')}
                  </Text>
                  <View style={styles.postDescListRowView1}>
                    <Image
                      style={styles.fullViewUserPostLikeImage}
                      resizeMode={'contain'}
                      source={require('../../../assets/icons/ic_like_icon.png')}
                    />
                    <Text
                      style={styles.fullViewUserLikeCountText}
                      allowFontScaling={false}>
                      {selectedPostLikeCount}
                    </Text>
                    <Text
                      style={styles.fullViewUserCommentCountText}
                      allowFontScaling={false}>
                      {selectedPostCommentCount}
                    </Text>
                    <Text
                      style={styles.fullViewUserCommentTitle}
                      allowFontScaling={false}>
                      Comments
                    </Text>
                  </View>
                  <View style={styles.fullViewRowView}>
                    <TouchableOpacity
                      style={styles.fullViewLikeButton}
                      onPress={() => {
                        this.LikeUnLikePost(selectedPostId, selectedPostLike);
                      }}>
                      <Image
                        style={styles.userPostLikeImage1}
                        resizeMode={'contain'}
                        source={
                          selectedPostLike === 0
                            ? require('../../../assets/icons/ic_like_icon.png')
                            : require('../../../assets/icons/ic_select_like.png')
                        }
                      />
                      <Text
                        style={styles.userLikeTitle}
                        allowFontScaling={false}>
                        Like
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={styles.fullViewLikeButton}
                      onPress={() => {
                        this.closeFullImageView();
                        this.props.navigation.navigate('Comments', {
                          postId: selectedPostId,
                          username: this.state.username,
                        });
                      }}>
                      <Image
                        style={styles.userPostLikeImage1}
                        resizeMode={'contain'}
                        source={require('../../../assets/icons/ic_post_comment.png')}
                      />
                      <Text
                        style={styles.userLikeTitle}
                        allowFontScaling={false}>
                        Comment
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={styles.fullViewLikeButton}
                      onPress={() => {
                        this.onShare(
                          selectedDescription,
                          selectedVideoName,
                          selectedImages,
                        );
                      }}>
                      <Image
                        style={styles.userPostLikeImage1}
                        resizeMode={'contain'}
                        source={require('../../../assets/icons/ic_post_share.png')}
                      />
                      <Text
                        style={styles.userLikeTitle}
                        allowFontScaling={false}>
                        Share
                      </Text>
                    </TouchableOpacity>
                  </View>
                  <View style={styles.fullViewHeaderRowView}>
                    <TouchableOpacity
                      style={styles.fullViewHeaderBackButton}
                      onPress={() => {
                        this.closeFullImageView();
                      }}>
                      <Image
                        style={styles.fullViewHeaderBackImage}
                        resizeMode="contain"
                        source={require('../../../assets/icons/ic_arrow_left.png')}
                      />
                    </TouchableOpacity>
                    <Text
                      style={styles.fullViewHeaderTitleText}
                      allowFontScaling={false}>
                      {this.state.username}
                    </Text>
                  </View>
                </TouchableOpacity>
              </Modal>
            </Portal>
          </Provider>
        )}
      </SafeAreaView>
    );
  }
}
