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
  ToastAndroid,
  ActivityIndicator,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import Moment from 'moment';
import { Paragraph, Dialog, Portal, Provider } from 'react-native-paper';
import Carousel, { Pagination } from 'react-native-snap-carousel';
import SwipeUpDownModal from 'react-native-swipe-modal-up-down';
import ImageZoom from 'react-native-image-pan-zoom';
import Video from 'react-native-video';
import ScreenAnalytics from '../../data/ScreenAnalytics';
import common from '../../data/common';
import ProgressDialog from '../../component/progress_dialog';
import styles from './style';
import DataDeleteDailog from '../../component/data_delete_dailog';

const { height: SCREEN_HEIGHT } = Dimensions.get('window');
const { width: viewportWidth, width, height } = Dimensions.get('window');
const IS_IPHONE_X = SCREEN_HEIGHT === 812 || SCREEN_HEIGHT === 896;
const STATUS_BAR_HEIGHT = Platform.OS === 'ios' ? (IS_IPHONE_X ? 44 : 20) : 0;
const HEADER_HEIGHT = Platform.OS === 'ios' ? (IS_IPHONE_X ? 88 : 64) : 64;
const NAV_BAR_HEIGHT = HEADER_HEIGHT - STATUS_BAR_HEIGHT;

export default class PostFullView extends React.Component {
  constructor(props) {
    super(props);
    this.likeCount = 0;
    this.onLoad = this.onLoad.bind(this);
    this.onProgress = this.onProgress.bind(this);
    this.onBuffer = this.onBuffer.bind(this);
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
      imageHeight: 0,
      activeSlide: 0,
      showPopover: false,
      selectedUserId: 0,
      selectedPostSaved: 0,
      selectedUserFavourite: 0,
      selectedUserFollow: 0,
      selectedPostId: 0,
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
      selecedPostId: 0,
      rate: 1,
      volume: 1,
      muted: true,
      resizeMode: 'contain',
      duration: 0.0,
      currentTime: 0.0,
      controls: false,
      paused: this.props.isVideoPlay,
      skin: 'custom',
      ignoreSilentSwitch: null,
      isBuffering: false,
      imageHeight: 0,
      opacity: 0,
      isReplay: false,
      poster: this.props.poster,
    };
    this.back_Button_Press = this.back_Button_Press.bind(this);
  }

  componentDidMount() {
    ScreenAnalytics('PostDetails');

    BackHandler.addEventListener('hardwareBackPress', this.back_Button_Press);
    AsyncStorage.getItem('accessToken').then(session => {
      this.setState({
        sessionId: session,
      });

      this.getPostForDashboard(session, true);
      this.getPostReportMaster(session);
      this.getUserProfile(session);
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
    this.props.navigation.replace('SayHey');
    return true;
  };

  onLoad(data) {
    this.setState({ duration: data.duration, opacity: 0, isReplay: false });
  }

  onLoadStart = data => {
    // const { width, height } = data.naturalSize;
    // const heightScaled = height * (this.state.screenWidth / width);
    this.setState({ duration: data.duration, opacity: 1 });
  };

  onProgress(data) {
    this.setState({ currentTime: data.currentTime, poster: this.props.poster });
  }

  onBuffer({ isBuffering }) {
    this.setState({ isBuffering, poster: this.props.poster });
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
          let postForDashboardList = [];
          res.data.data.forEach(item => {
            // if (item.imageRequestList != null || item.videoName !== '') {
            if (item.videoName !== '') {
              // if (item.imageRequestList.length !== 0 || item.videoName !== '') {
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
                // imageRequestList: item.imageRequestList,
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
              // }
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
      follow: userFollow === 1 ? false : true,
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
            `You have ${userFollow === 1 ? 'Unfollowed' : 'followed'} ` +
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

  deletePostByPostId(postId) {
    // this.showAlert();
    this.setState({
      isDeletePost: false,
      showAlert: true,
    });
    axios
      .delete(`${common.getURL()}sayhey/deletePost/${postId}`, {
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

  onShare = async (description, videoName, imageRequestList) => {
    let msg =
      videoName === ''
        ? imageRequestList.length > 0
          ? imageRequestList[0].imageName
          : description
        : videoName;
    try {
      const option = {
        title:
          'This post caught my eye on sayHey application, and I thought you might find it intersting.',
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

  notifyMessage(msg) {
    if (Platform.OS === 'android') {
      ToastAndroid.show(msg, ToastAndroid.LONG, ToastAndroid.BOTTOM);
    } else {
      // AlertIOS.alert(msg);
    }
  }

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

  onRefresh() {
    this.setState({ isFetching: true }, () => {
      this.getPostForDashboard(this.state.sessionId, false);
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
        - {item.reportDesc}
      </Text>
    </TouchableOpacity>
  );

  renderPostedImage = ({ item, index }, postItem) => (
    <ImageZoom
      cropWidth={width}
      cropHeight={height}
      imageWidth={width}
      imageHeight={height}>
      <Image
        source={{ uri: item.imageName }}
        style={{
          width: width,
          overflow: 'hidden',
          height: height,
          alignSelf: 'center',
          alignItems: 'center',
          justifyContent: 'center',
          alignContent: 'center',
        }}
        // style={{ width, height: this.state.imageHeight, alignSelf: 'center', alignItems: 'center', justifyContent: 'center', alignContent: 'center' }}
        resizeMode={'contain'}
      />
    </ImageZoom>
  );

  renderDashboardPost = ({ item, index }) => (
    <View style={styles.postFullViewListColumnView}>
      {/* <View style={styles.postDescListRowView} >
                <TouchableOpacity style={styles.clickUserDetailButton} onPress={() => {
                    this.state.sessionId !== null ?
                        this.state.userId === item.userId ? this.props.navigation.navigate('UserProfile') : this.props.navigation.navigate('OtherUserProfile', {
                            userId: item.userId,
                            userFollow: item.userFollow === null ? 0 : item.userFollow
                        }) : this.props.navigation.navigate('UserMobileRegister');
                }}>
                    <Image style={styles.userPostDescProfilePic}
                        resizeMode={'contain'} source={item.profilePhoto === '' ? require('../../../assets/icons/ic_profile_pic.png') : { uri: item.profilePhoto }} />
                    <Text style={styles.userDescText} allowFontScaling={false}>{item.username}</Text>
                    {item.userStatus === 1 && <Image style={styles.userActiveImage} resizeMode='contain' source={require('../../../assets/icons/ic_verified_user.png')} />}
                </TouchableOpacity>
                {(this.state.userId !== item.userId && item.userFollow === 0) && <TouchableOpacity onPress={() => {
                    this.state.sessionId !== null ?
                        this.followUnFollowUser(item.userId, item.username, item.userFollow) : this.props.navigation.navigate('UserMobileRegister');
                }}>
                    <Text style={styles.userFollowText} allowFontScaling={false}>+ Buddy</Text>
                </TouchableOpacity>}
                <TouchableOpacity style={styles.menuOpstionButton} onPress={() => {
                    this.state.sessionId !== null ? this.setState({
                        showPopover: true,
                        selectedUserId: item.userId,
                        selectedPostSaved: item.postSave,
                        selectedUserFavourite: item.userFavourite,
                        selectedUserFollow: item.userFollow,
                        selectedPostId: item.postId,
                        selectedUserName: item.username,
                    }) : this.props.navigation.navigate('UserMobileRegister');
                }}>
                    <Image style={styles.userPostMenuOptionImage}
                        resizeMode={'contain'} source={require('../../../assets/icons/ic_post_menu_option.png')} />
                </TouchableOpacity>
            </View> */}
      {
        // item.imageRequestList.length > 0 ?
        //     <TouchableOpacity activeOpacity={.8} style={[styles.fullViewImageButton, {
        //         marginTop: item.description === '' ? 5 : 0
        //     }]} onPress={() => {
        //         this.state.sessionId !== null ?
        //             this.handleDoubleTap(item, 'image') : this.props.navigation.navigate('UserMobileRegister');
        //     }}>
        //         <Carousel
        //             ref={c => {
        //                 this.slider1Ref = c;
        //             }}
        //             data={item.imageRequestList}
        //             renderItem={(imageItem) => this.renderPostedImage(imageItem, item)}
        //             sliderWidth={viewportWidth}
        //             itemWidth={viewportWidth}
        //             inactiveSlideScale={1}
        //             inactiveSlideOpacity={1}
        //             firstItem={0}
        //             pagingEnabled
        //             loop={false}
        //             autoplay={false}
        //             onSnapToItem={index => this.setState({ activeSlide: index })}
        //         />
        //     </TouchableOpacity> :
        item.videoName !== '' ? (
          <TouchableOpacity
            onPress={() => {
              // this.state.sessionId !== null ?
              // this.handleDoubleTap(item, 'video') : this.props.navigation.navigate('UserMobileRegister');
              this.setState({ muted: !this.state.muted });
            }}>
            <ImageBackground
              // activeOpacity={0.8}
              style={{
                width: width,
                height: height,
                backgroundColor: 'white',
              }}>
              <Video
                source={{ uri: item.videoName }}
                style={{ width: width, height: height }}
                rate={this.state.rate}
                paused={this.state.paused}
                volume={this.state.volume}
                muted={this.state.muted}
                ignoreSilentSwitch={this.state.ignoreSilentSwitch}
                resizeMode={'cover'}
                onLoad={this.onLoad}
                onLoadStart={this.onLoadStart}
                onBuffer={isBuffering =>
                  this.setState({ isBuffering, poster: item.videoThumbnail })
                }
                onProgress={data =>
                  this.setState({
                    currentTime: data.currentTime,
                    poster: item.videoThumbnail,
                  })
                }
                onEnd={data =>
                  this.setState({
                    isReplay: true,
                    poster: this.props.poster,
                    paused: !this.state.paused,
                    //     paused: !this.state.paused,
                  })
                }
                repeat={false}
                poster={item.videoThumbnail}
                posterResizeMode={'cover'}
              />
              <TouchableOpacity
                style={[
                  styles.fullViewVideoMuteButton,
                  {
                    marginTop: width - 60,
                  },
                ]}
                onPress={() => {
                  this.setState({ muted: !this.state.muted });
                }}>
                {this.state.muted === true ? (
                  <Image
                    style={styles.videoMuteImage}
                    resizeMode={'contain'}
                    source={require('../../../assets/icons/ic_mute_video.png')}
                  />
                ) : (
                  <Image
                    style={styles.videoMuteImage}
                    resizeMode={'contain'}
                    source={require('../../../assets/icons/ic_unmute_video.png')}
                  />
                )}
              </TouchableOpacity>
              <ActivityIndicator
                animating
                size="large"
                color={'black'}
                style={[
                  {
                    position: 'absolute',
                    alignContent: 'center',
                    alignItems: 'center',
                    alignSelf: 'center',
                    top: width / 2,
                    height: 50,
                  },
                  { opacity: this.state.opacity },
                ]}
              />
              {this.state.isReplay && (
                <TouchableOpacity
                  activeOpacity={0.8}
                  style={[
                    styles.videoRepeatButton,
                    {
                      height: width / 7.5,
                    },
                  ]}
                  onPress={() => {
                    this.setState({
                      paused: !this.state.paused,
                      isReplay: false,
                    });
                  }}>
                  <Image
                    style={styles.videoRepeatImage}
                    resizeMode={'contain'}
                    source={require('../../../assets/icons/ic_video_replay.png')}
                  />
                </TouchableOpacity>
              )}
            </ImageBackground>
          </TouchableOpacity>
        ) : null
      }
      {/* {item.imageRequestList.length > 0 && <Pagination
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
            />} */}
      {/* <View style={styles.postCommentRowView} >
                <TouchableOpacity style={styles.postFooterButton} activeOpacity={1} onPress={() => {
                    this.state.sessionId !== null ?
                        this.LikeUnLikePost(item.postId, item.postLike) : this.props.navigation.navigate('UserMobileRegister');
                }}>
                    <Image style={styles.postFooterLikeImage}
                        resizeMode={'contain'} source={item.postLike === 0 ? require('../../../assets/icons/ic_like_icon.png') : require('../../../assets/icons/ic_select_like.png')} />
                    <Text style={styles.userLikeTitle} allowFontScaling={false}>{item.postLikeCount}</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.postFooterButton} activeOpacity={1} onPress={() => {
                    this.state.sessionId !== null ?
                        this.props.navigation.navigate('Comments', { selectType: 2, postId: item.postId, username: this.state.username, selectedDescription: item.description, selectedProfilePic: item.profilePhoto }) : this.props.navigation.navigate('UserMobileRegister');
                }}>
                    <Image style={styles.postFooterLikeImage}
                        resizeMode={'contain'} source={require('../../../assets/icons/ic_post_comment.png')} />
                    <Text style={styles.userLikeTitle} allowFontScaling={false}>{item.postCommentCount}</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.postFooterButton} activeOpacity={1} onPress={() => {
                    this.state.sessionId !== null ?
                        this.onShare(item.description, item.videoName, item.imageRequestList) : this.props.navigation.navigate('UserMobileRegister');
                }}>
                    <Image style={styles.postFooterLikeImage}
                        resizeMode={'contain'} source={require('../../../assets/icons/ic_post_chat_icon.png')} />
                </TouchableOpacity>
                <View style={styles.flexView} />
            </View> */}
      {/* {item.postLikeCount !== 0 && <TouchableOpacity style={styles.viewAllLikeNCommentButton} activeOpacity={.8} onPress={() => {
                this.state.sessionId !== null ? this.props.navigation.navigate('Comments', { selectType: 1, postId: item.postId, username: item.username, selectedDescription: item.description, selectedProfilePic: item.profilePhoto }) : this.props.navigation.navigate('UserMobileRegister');
            }}>
                <Text style={styles.viewAllLikeNCommentTitle} allowFontScaling={false}>{item.postLikeCount} likes</Text>
            </TouchableOpacity>}
            <Text style={styles.createdDateTimeText} allowFontScaling={false}>{this.convertDate(item.createdDateTime)}</Text>
            {item.description !== '' && <Text style={styles.userDescTextTitle} numberOfLines={this.state.textShown === index ? undefined : 1} ellipsizeMode='tail' allowFontScaling={false}><Text style={styles.userDescWithUserNameText} ellipsizeMode='tail' allowFontScaling={false}>
                {item.username} </Text>{item.description}</Text>} */}
    </View>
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
      selectedPostId,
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
      showTabBar,
      selecedPostId,
      isDeletePost,
    } = this.state;

    return (
      <>
        <StatusBar backgroundColor={'#2E1730'} hidden />
        <FlatList
          ref={ref => (this.flatList = ref)}
          data={postForDashboardList}
          renderItem={this.renderDashboardPost}
          onScroll={e => this.onScroll(e)}
          // keyExtractor={(item) => `${item.postId}`}
          refreshing={isFetching}
          onRefresh={() => this.onRefresh()}
          onViewableItemsChanged={this.onViewableItemsChanged}
          initialNumToRender={1}
          showsVerticalScrollIndicator={false}
          windowSize={10}
          pagingEnabled
          scrollEventThrottle={16}
          removeClippedSubviews={true}
          maxToRenderPerBatch={10}
          updateCellsBatchingPeriod={100}
          style={styles.postFullViewFlatList}
        />
        {showAlert && (
          <ProgressDialog
            onDismiss={() => {
              this.setState({ showAlert: false });
            }}
            color={'#2E1730'}
          />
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
                <View style={styles.downLineView} />
                <TouchableOpacity
                  style={styles.downRowView}
                  onPress={() => {
                    this.savePostByUser(selectedPostId);
                  }}>
                  <Image
                    style={styles.downGlogImage}
                    resizeMode={'contain'}
                    source={
                      selectedPostSaved === 0
                        ? require('../../../assets/icons/ic_save_post.png')
                        : require('../../../assets/icons/ic_menu_save.png')
                    }
                  />
                  <View style={styles.downAnyoneView}>
                    <Text style={styles.anyoneTitle} allowFontScaling={false}>
                      {selectedPostSaved === 0
                        ? 'Save to your collection'
                        : 'Saved'}
                    </Text>
                  </View>
                </TouchableOpacity>
                {this.state.userId !== selectedUserId && (
                  <TouchableOpacity
                    style={styles.downRowView}
                    onPress={() => {
                      this.followUnFollowUser(
                        selectedUserId,
                        selectedUserName,
                        selectedUserFollow,
                      );
                    }}>
                    <Image
                      style={[styles.downGlogImage, { tintColor: '#2E1730' }]}
                      resizeMode={'contain'}
                      source={
                        selectedUserFollow === 0
                          ? require('../../../assets/icons/ic_add_post_icon.png')
                          : require('../../../assets/icons/ic_user_unfollow.png')
                      }
                    />
                    <View style={styles.downAnyoneView}>
                      <Text style={styles.anyoneTitle} allowFontScaling={false}>
                        {selectedUserFollow === 0 ? 'Buddy' : 'Remove buddy'}
                      </Text>
                    </View>
                  </TouchableOpacity>
                )}
                <TouchableOpacity
                  style={styles.lastDownRowView}
                  onPress={() => {
                    this.setState({
                      isRepostDialog: true,
                      showPopover: false,
                    });
                  }}>
                  <Image
                    style={styles.reportDownGlogImage}
                    resizeMode={'contain'}
                    source={require('../../../assets/icons/ic_post_report.png')}
                  />
                  <View style={styles.downAnyoneView}>
                    <Text style={styles.reportTitle} allowFontScaling={false}>
                      Report
                    </Text>
                  </View>
                </TouchableOpacity>
              </TouchableOpacity>
            </TouchableOpacity>
          }
          ContentModalStyle={styles.Modal}
          onClose={() => {
            this.closeShowPopover();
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
                  <Text style={styles.repostSubTitle} allowFontScaling={false}>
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
      </>
    );
  }
}
