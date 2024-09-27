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
  FlatList,
  TextInput,
  Alert,
  Share,
  BackHandler,
  Modal,
  ToastAndroid,
  AlertIOS,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  Paragraph,
  Dialog,
  Portal,
  Provider,
  RadioButton,
} from 'react-native-paper';
import axios from 'axios';
import Moment from 'moment';
import SwipeUpDownModal from 'react-native-swipe-modal-up-down';
import Carousel, { Pagination } from 'react-native-snap-carousel';
import ImageZoom from 'react-native-image-pan-zoom';
import ScreenAnalytics from '../../data/ScreenAnalytics';
import common from '../../data/common';
import SelectedAvView from '../../component/SelectedAvView';
import AvView from '../../component/AvView';
import ProgressDialog from '../../component/progress_dialog';
import styles from './style';
import Header from '../../component/header';
import NoRecordFound from '../../component/no_record_found';
const { width, height } = Dimensions.get('window');

export default class OtherUserProfile extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      showAlert: false,
      sessionId: '',
      isSelectType: 'posts',
      postList: [],
      postImageList: [],
      postVideoList: [],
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
      descriptionPostData: [],
      isLikeByUser: false,
      userFollow: false,
      isBrandAmbassador: false,
      otherUserFollowedByString: '',
      isUserPostDeletePopover: false,
      isRepostDialog: false,
      isRepostNextDialog: 0,
      selectedUserId: 0,
      selectedPostSaved: 0,
      selectedUserFavourite: 0,
      selectedUserFollow: 0,
      selectedPostId: 0,
      selectedUserName: '',
      isErrorReportRemark: false,
      selectUserTypeReport: '',
      reportMasterId: 0,
      reportDesc: '',
      reportRemark: '',
      postReportMaster: [],
      selectedImages: [],
      isViewFullImages: false,
      selectedActiveSlide: 0,
      selectedPostLikeCount: '',
      selectedPostCommentCount: '',
      selecedPostId: 0,
      selectedPostLike: 0,
      selectedDescription: '',
      selectedHashTags: '',
      selectedVideoName: '',
      selectedVideoThumbnail: '',
      isViewFullVideo: false,
      profileActivityList: [],
      notificationList: [],
      notificationCount: 0,
      isClickOption: false,
      totalPoints: 0,
      mainUserId: 0,
    };
    this.back_Button_Press = this.back_Button_Press.bind(this);
  }

  componentDidMount() {
    ScreenAnalytics('OtherUserProfile');

    BackHandler.addEventListener('hardwareBackPress', this.back_Button_Press);
    AsyncStorage.getItem('accessToken').then(session => {
      AsyncStorage.getItem('userId').then(userId => {
        this.setState({
          sessionId: session,
          userId: this.props.route.params.userId,
          userFollow: this.props.route.params.userFollow,
          mainUserId: userId,
        });
        this.getUserProfile(session, this.props.route.params.userId);
        this.getPostReportMaster(session);
      });
    });
  }

  showAlert = () => {
    this.setState({
      showAlert: true,
    });
  };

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

  hideAlert = () => {
    this.setState({
      showAlert: false,
    });
  };

  closeUserPopover() {
    this.setState({
      isUserPostDeletePopover: false,
    });
  }

  closeRepostDialog() {
    this.setState({
      isRepostDialog: false,
      isRepostNextDialog: 0,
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

  handleDoubleTap = (postId, postLike) => {
    const now = Date.now();
    const DOUBLE_PRESS_DELAY = 300;
    if (this.state.lastTap && now - this.state.lastTap < DOUBLE_PRESS_DELAY) {
      this.LikeUnLikePost(postId, postLike);
    } else {
      this.state.lastTap = now;
    }
  };

  notifyMessage(msg) {
    if (Platform.OS === 'android') {
      ToastAndroid.show(msg, ToastAndroid.LONG, ToastAndroid.BOTTOM);
    } else {
      // AlertIOS.alert(msg);
    }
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

  getUserProfile(session, userId) {
    this.showAlert();
    axios
      .get(`${common.getURL()}sayhey/getOtherUserProfile/${userId}`, {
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
            isBrandAmbassador: res.data.data.userData.isBrandAmbassador,
            totalPoints: res.data.data.userData.totalPoints,
            userAge: age_now,
            otherUserFollowedByString:
              res.data.data.userData.otherUserFollowedByString,
            showAlert: false,
          });
          this.getNotificationList(session);
          this.getAllPostList(session, res.data.data.userData.userId);
          this.getProfileActivity(session, res.data.data.userData.userId);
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

  getAllPostList(session, userId) {
    this.showAlert();
    axios
      .get(`${common.getURL()}sayhey/getOtherUserAllPostList/${userId}`, {
        headers: {
          'content-type': 'application/json',
          Authorization: `Bearer ${session}`,
        },
      })
      .then(res => {
        if (res.data.success === true) {
          let imageList = [],
            postVideoList = [],
            descriptionPostData = [];
          res.data.data.forEach(item => {
            // if (item.videoName !== '') {
            //     postVideoList.push({
            //         videoName: item.videoName,
            //         videoThumbnail: item.videoThumbnail,
            //         postLikeCount: item.postLikeCount,
            //         postCommentCount: item.postCommentCount,
            //         postId: item.postId,
            //         postLike: item.postLike,
            //         description: item.description,
            //         hashtag: item.hashtag,
            //     })
            // }
            if (item.imageRequestList != null || item.videoName !== '') {
              if (item.imageRequestList.length !== 0 || item.videoName !== '') {
                imageList.push({
                  ageGroup: item.ageGroup,
                  bio: item.bio,
                  createdDateTime: item.createdDateTime,
                  description: item.description,
                  dob: item.dob,
                  emailId: item.emailId,
                  fullname: item.fullname,
                  gender: item.gender,
                  hashtag: item.hashtag,
                  imageRequestList:
                    item.imageRequestList.length !== 0
                      ? item.imageRequestList
                      : [
                          {
                            imageName: '',
                            videoName: item.videoName,
                            videoThumbnail: item.videoThumbnail,
                          },
                        ],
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
                });
              }
            }
            if (
              item.description !== '' &&
              item.videoName === '' &&
              item.imageRequestList === null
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
              });
            }
            if (this.state.selecedPostId === item.postId) {
              this.setState({
                selecedPostId: item.postId,
                selectedPostLikeCount: item.postLikeCount,
                selectedPostCommentCount: item.postCommentCount,
                selectedPostLike: item.postLike,
              });
            }
          });
          this.setState({
            postList: res.data.data,
            postImageList: imageList,
            postVideoList: postVideoList,
            descriptionPostData: descriptionPostData,
            showAlert: false,
          });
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

  getProfileActivity(session, userId) {
    // this.showAlert();
    axios
      .get(`${common.getURL()}sayhey/getProfileActivity/${userId}`, {
        headers: {
          'content-type': 'application/json',
          Authorization: `Bearer ${session}`,
        },
      })
      .then(res => {
        if (res.data.success === true) {
          this.setState({
            profileActivityList: res.data.data,
            showAlert: false,
          });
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
            isRepostDialog: false,
            isUserPostDeletePopover: false,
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
          this.getAllPostList(this.state.sessionId, this.state.userId);
          this.notifyMessage(
            `You have ${postLike === true ? 'unlike' : 'like'}`,
          );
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

  followUnFollowUser(userId, userFollow) {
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
          this.setState({
            userFollow: userFollow === true ? false : true,
          });
          this.getUserProfile(this.state.sessionId, userId);
          setTimeout(() => {
            this.hideAlert();
          }, 1000);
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
          // this.getPostForDashboard(this.state.sessionId, false);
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

  viewFullVideo(item) {
    this.setState({
      selectedVideoName: item.videoName,
      selectedVideoThumbnail: item.videoThumbnail,
      isViewFullVideo: true,
      selectedPostLikeCount: item.postLikeCount,
      selectedPostCommentCount: item.postCommentCount,
      selecedPostId: item.postId,
      selectedPostLike: item.postLike,
      selectedDescription: item.description,
      selectedHashTags: item.hashtag,
    });
  }

  viewFullImage(imageRequestList, items) {
    this.setState({
      selectedImages: imageRequestList,
      isViewFullImages: true,
      selectedPostLikeCount: items.postLikeCount,
      selectedPostCommentCount: items.postCommentCount,
      selecedPostId: items.postId,
      selectedPostLike: items.postLike,
      selectedDescription: items.description,
      selectedHashTags: items.hashtag,
      selectedStatus: items.status,
      selectedVideoName: items.videoName,
    });
  }
  clickFeedNTalk(isClick) {
    this.setState({
      isClickOption: isClick,
      isSelectType: isClick ? 'posts' : 'gallery',
    });
  }
  renderPostImageList = ({ item, index }) => (
    <FlatList
      data={item.imageRequestList}
      renderItem={imageItem =>
        this.renderImageList(
          imageItem,
          item.imageRequestList === null ? 0 : item.imageRequestList.length,
          item.imageRequestList,
          item,
        )
      }
      // keyExtractor={(item) => `${item.categoryId}`}
      windowSize={10}
      removeClippedSubviews={true}
      maxToRenderPerBatch={10}
      updateCellsBatchingPeriod={100}
      numColumns={3}
      style={{}}
      showsVerticalScrollIndicator={false}
    />
  );

  renderImageList = ({ item, index }, totalCount, imageRequestList, items) =>
    index === 0 ? (
      <TouchableOpacity
        style={styles.postedImagesListView}
        onPress={() => {
          item.imageName === ''
            ? this.viewFullVideo(items)
            : this.viewFullImage(imageRequestList, items);
        }}>
        <ImageBackground
          style={styles.postedImagesList}
          resizeMode={'contain'}
          source={{
            uri: item.imageName == '' ? item.videoThumbnail : item.imageName,
          }}>
          {totalCount > 1 && (
            <Image
              style={styles.postedMultiImagesTag}
              resizeMode={'contain'}
              source={require('../../../assets/icons/ic_post_multiimage.png')}
            />
          )}
        </ImageBackground>
      </TouchableOpacity>
    ) : null;

  renderVideoList = ({ item, index }) => (
    <TouchableOpacity
      style={styles.postedImagesListView}
      onPress={() => {
        this.viewFullVideo(item);
      }}>
      <ImageBackground
        style={styles.postedImagesList}
        resizeMode={'contain'}
        source={{ uri: item.videoThumbnail }}>
        <View style={{ flex: 1 }} />
        <View
          style={{
            marginLeft: 8,
            flexDirection: 'row',
            alignContent: 'flex-start',
            alignSelf: 'flex-start',
            marginBottom: 8,
          }}>
          <Image
            style={{ width: 15, height: 15 }}
            resizeMode={'contain'}
            source={require('../../../assets/icons/ic_profile_video.png')}
          />
          <Text
            style={{
              marginLeft: 2,
              fontFamily: 'Nunito-Regular',
              color: 'black',
              fontSize: 12,
            }}>
            0
          </Text>
        </View>
        {/* <Image source={{ uri: item.videoName }} /> */}
        {/* <Image style={styles.postedMultiImagesTag} resizeMode={'contain'} source={require('../../../assets/icons/ic_post_multi_image.png')} /> */}
      </ImageBackground>
    </TouchableOpacity>
  );

  onShare = async (description, videoName, imageRequestList) => {
    try {
      let msg = '';
      if (imageRequestList === undefined) {
        msg = videoName === '' ? description : videoName;
      } else {
        msg =
          videoName === ''
            ? imageRequestList.length > 0
              ? imageRequestList[0].imageName
              : description
            : videoName;
      }
      const option = {
        title: 'SayHey',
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

  renderPostReport = ({ item, index }) => (
    <TouchableOpacity
      style={{ height: 40, width: width }}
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

  renderPostDescription = ({ item, index }) => (
    <TouchableOpacity
      activeOpacity={0.7}
      style={styles.postDescListColumnView}
      onPress={() => {
        this.props.navigation.navigate('DiscussionDetail', {
          postId: item.postId,
          userId: this.state.mainUserId,
          selectedUserPic: item.profilePhoto,
          selectedUserName: item.username,
          selectedDescription: item.description,
          postUserId: item.userId,
          postData: item,
        });
      }}>
      <Text
        style={styles.userDescTextTitle}
        ellipsizeMode="tail"
        allowFontScaling={false}>
        {item.description}
      </Text>
      <View
        style={{ backgroundColor: '#EEEEEE', height: 1, width: width - 30 }}
      />
      <View style={styles.talkCommentRowView}>
        {/* <Text style={styles.talkLikeTitle} allowFontScaling={false}>{item.postLikeCount} members</Text> */}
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
        {/* <Text style={styles.talkLikeTitle} allowFontScaling={false}>{item.postCommentCount} messages</Text> */}
        <TouchableOpacity
          style={styles.roportButton}
          onPress={() => {
            // this.onShare(item.description, item.videoName, item.imageRequestList);
            this.setState({
              isRepostDialog: true,
              selectedPostId: item.postId,
              // showPopover: false,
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
      </View>
    </TouchableOpacity>
  );

  renderActivityList = ({ item, index }) => (
    <View style={styles.postDescListColumnView}>
      <View style={styles.postDescListRowView}>
        <ImageBackground style={styles.postUserDescImageBg}>
          <Image
            style={styles.userPostDescProfilePic}
            resizeMode={'contain'}
            source={
              item.profilePhoto === ''
                ? require('../../../assets/icons/ic_profile_pic.png')
                : { uri: item.profilePhoto }
            }
          />
        </ImageBackground>
        <View>
          <Text style={styles.userDescText1} allowFontScaling={false}>
            {item.byUsername}
          </Text>
          <View style={styles.rowViewContainer}>
            <Text style={styles.activityfollowText} allowFontScaling={false}>
              {item.followersCount > 1
                ? item.followersCount + ' followers'
                : ' follower'}
            </Text>
            <Text style={styles.activityPostDescText} allowFontScaling={false}>
              {item.postDesc}
            </Text>
          </View>
        </View>
      </View>
      <Text
        style={styles.userDescTextTitle}
        ellipsizeMode="tail"
        allowFontScaling={false}>
        {item.activityDesc}
      </Text>
    </View>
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

  render() {
    const {
      showAlert,
      isSelectType,
      postList,
      postImageList,
      postVideoList,
      otherUserFollowedByString,
      userId,
      mobileNo,
      emailId,
      fullName,
      dob,
      gender,
      username,
      userFollow,
      profilePhoto,
      status,
      bio,
      postCount,
      followersCount,
      followingCount,
      userAge,
      descriptionPostData,
      isUserPostDeletePopover,
      isRepostDialog,
      isRepostNextDialog,
      selectedUserId,
      selectedPostSaved,
      selectedUserFavourite,
      selectedUserFollow,
      selectedPostId,
      selectedUserName,
      isErrorReportRemark,
      selectUserTypeReport,
      reportRemark,
      postReportMaster,
      isViewFullImages,
      selectedActiveSlide,
      selectedPostLikeCount,
      selectedPostCommentCount,
      selecedPostId,
      selectedPostLike,
      selectedDescription,
      selectedVideoName,
      isViewFullVideo,
      selectedImages,
      selectedVideoThumbnail,
      profileActivityList,
      selectedHashTags,
      notificationCount,
      notificationList,
      isBrandAmbassador,
      isClickOption,
      totalPoints,
    } = this.state;
    return (
      <SafeAreaView style={styles.safeAreaViewConainer}>
        <StatusBar backgroundColor={'#2E1730'} />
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
            {'Profile'}
          </Text>
          {showAlert && (
            <ProgressDialog
              onDismiss={() => {
                this.setState({ showAlert: false });
              }}
              color={'#fff'}
            />
          )}
          <View style={styles.headerMenuIconView}>
            <TouchableOpacity
              style={styles.headerTalkTouchableOpacity}
              onPress={() => {
                // this.followUnFollowUser(userId, userFollow);
              }}>
              {/* {userFollow === 1 ? <Image style={styles.headerMenuTalkImage} resizeMode={'contain'} source={require('../../../assets/icons/ic_user_unfollow.png')} /> :
                                <Text style={styles.headerBuudyTitle}
                                    ellipsizeMode='tail' allowFontScaling={false}>+ buddy</Text>
                            } */}
            </TouchableOpacity>
          </View>
          {/* {userFollow === 1 && <View style={styles.headerMenuIconView}>
                        <TouchableOpacity style={styles.headerTalkTouchableOpacity}>
                            <Image style={styles.headerMenuTalkImage}
                                resizeMode={'contain'} source={require('../../../assets/icons/ic_chat_icon.png')} />
                        </TouchableOpacity>
                    </View>} */}
        </View>
        <View style={styles.userRegisterCardView}>
          {/* <ScrollView showsVerticalScrollIndicator={false}> */}
          <View style={styles.userCardMainRowView}>
            <View style={styles.flexViewer}>
              <Text style={styles.cardTitelText} allowFontScaling={false}>
                sayHey Community Card
              </Text>
              <Text
                style={[styles.cardNameTitelText, { width: '90%' }]}
                allowFontScaling={false}
                numberOfLines={1}
                ellipsizeMode="tail">
                {username}
              </Text>
              <View style={styles.userPostNBuddiesRowView}>
                <Text style={styles.cardPostCount} allowFontScaling={false}>
                  {descriptionPostData.length <= 9
                    ? '00' + descriptionPostData.length
                    : descriptionPostData.length <= 99
                    ? '0' + descriptionPostData.length
                    : descriptionPostData.length}
                  <Text style={styles.cardPostTitle}> talks</Text>
                </Text>
                <TouchableOpacity
                  onPress={() => {
                    // this.props.navigation.navigate('FollowerFollowingList', {
                    //     userName: username,
                    //     userId: userId,
                    //     isSelectType: 'Follower'
                    // })
                  }}>
                  {/* <Text style={styles.cardPostCount} allowFontScaling={false}>{followersCount <= 9 ? '00' + followersCount : followersCount <= 99 ? '0' + followersCount : followersCount}<Text style={styles.cardPostTitle}> buddies</Text></Text> */}
                </TouchableOpacity>
              </View>
            </View>
            <ImageBackground
              style={styles.cardImageBg}
              resizeMode="contain"
              source={require('../../../assets/icons/card_point_bg_icon.png')}>
              <ImageBackground
                style={{
                  width: 75,
                  height: 75,

                  alignItems: 'center',
                  justifyContent: 'center',
                  position: 'absolute',
                  bottom: 20,
                }}
                resizeMode="contain"
                source={require('../../../assets/icons/icUserProfileEmoji.png')}></ImageBackground>
              {/* <Text style={styles.cardPointCount} allowFontScaling={false}>{totalPoints === '' ? 0 : totalPoints}</Text> */}
            </ImageBackground>
          </View>
          {/* <View style={styles.feedNTalkRowView}>
                        <TouchableOpacity style={{
                            alignContent: 'center',
                            alignSelf: 'center',
                            alignItems: 'center',
                            justifyContent: 'center',
                            backgroundColor: isClickOption ? 'transparent' : '#2E1730',
                            borderRadius: 40,
                            height: 40,
                            flex: 1
                        }} onPress={() => {
                            this.clickFeedNTalk(false);
                        }}>
                            <Text style={{
                                fontFamily: 'Nunito-Regular',
                                fontSize: 18,
                                color: isClickOption ? 'black' : 'white',
                                alignContent: 'center',
                                alignItems: 'center',
                                alignSelf: 'center',
                                textAlign: 'center'
                            }} allowFontScaling={false}>Feed</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={{
                            alignContent: 'center',
                            alignSelf: 'center',
                            alignItems: 'center',
                            justifyContent: 'center',
                            backgroundColor: isClickOption ? '#2E1730' : 'transparent',
                            borderRadius: 40,
                            height: 40,
                            flex: 1
                        }} onPress={() => {
                            this.clickFeedNTalk(true);
                        }}>
                            <Text style={{
                                fontFamily: 'Nunito-Regular',
                                fontSize: 15,
                                color: isClickOption ? 'white' : 'black',
                                alignContent: 'center',
                                alignItems: 'center',
                                alignSelf: 'center',
                                textAlign: 'center'
                            }} allowFontScaling={false}>Forum</Text>
                        </TouchableOpacity>
                    </View> */}

          {isSelectType === 'gallery' && (
            <FlatList
              data={postImageList}
              renderItem={this.renderPostImageList}
              windowSize={10}
              removeClippedSubviews={true}
              maxToRenderPerBatch={10}
              updateCellsBatchingPeriod={100}
              numColumns={3}
              style={styles.profileDataFlatlist}
              ListEmptyComponent={
                <View style={styles.noRecordFound}>
                  <Image
                    style={styles.noRecordNNoIntImageView}
                    source={require('../../../assets/icons/ic_norecord_found.png')}
                    resizeMode={'contain'}
                  />
                </View>
              }
              showsVerticalScrollIndicator={false}
            />
          )}
          {isSelectType === 'video' && (
            <FlatList
              data={postVideoList}
              renderItem={this.renderVideoList}
              // keyExtractor={(item) => `${item.categoryId}`}
              windowSize={10}
              removeClippedSubviews={true}
              maxToRenderPerBatch={10}
              updateCellsBatchingPeriod={100}
              numColumns={3}
              ListEmptyComponent={
                <View style={styles.noRecordFound}>
                  <Image
                    style={styles.noRecordNNoIntImageView}
                    source={require('../../../assets/icons/ic_norecord_found.png')}
                    resizeMode={'contain'}
                  />
                </View>
              }
              style={styles.profileDataFlatlist}
              showsVerticalScrollIndicator={false}
            />
          )}
          {isSelectType === 'posts' && descriptionPostData.length !== 0 && (
            <Text style={styles.talkTitleText} allowFontScaling={false}>
              TALKS
            </Text>
          )}
          {isSelectType === 'posts' && (
            <FlatList
              data={descriptionPostData}
              renderItem={this.renderPostDescription}
              // keyExtractor={(item) => `${item.categoryId}`}
              windowSize={10}
              removeClippedSubviews={true}
              maxToRenderPerBatch={10}
              updateCellsBatchingPeriod={100}
              style={styles.profilePostDescFlatlist}
              ListEmptyComponent={
                <View style={styles.noRecordFound}>
                  <Image
                    style={styles.noRecordNNoIntImageView}
                    source={require('../../../assets/icons/ic_norecord_found.png')}
                    resizeMode={'contain'}
                  />
                </View>
              }
              showsVerticalScrollIndicator={false}
            />
          )}
          {isSelectType === 'activity' && (
            <FlatList
              data={profileActivityList}
              renderItem={this.renderActivityList}
              // keyExtractor={(item) => `${item.categoryId}`}
              windowSize={10}
              removeClippedSubviews={true}
              maxToRenderPerBatch={10}
              updateCellsBatchingPeriod={100}
              style={{
                alignContent: 'center',
                alignSelf: 'center',
                marginBottom: 140,
              }}
              ListEmptyComponent={
                <View style={styles.noRecordFound}>
                  <Image
                    style={styles.noRecordNNoIntImageView}
                    source={require('../../../assets/icons/ic_norecord_found.png')}
                    resizeMode={'contain'}
                  />
                </View>
              }
              showsVerticalScrollIndicator={false}
            />
          )}
          {/* </ScrollView> */}
        </View>
        {isViewFullImages && (
          <Provider>
            <Portal>
              <Modal
                style={{
                  backgroundColor: 'black',
                  alignContent: 'center',
                  alignItems: 'center',
                  justifyContent: 'center',
                  alignSelf: 'center',
                  height: height,
                }}
                animationType={'slide'}
                visible={isViewFullImages}
                onDismiss={() => this.closeFullImageView()}
                onRequestClose={() => {
                  this.closeFullImageView();
                }}>
                <TouchableOpacity
                  activeOpacity={1}
                  style={{
                    width: width,
                    height: height / 2,
                    alignContent: 'center',
                    alignItems: 'center',
                    alignSelf: 'center',
                    justifyContent: 'center',
                    backgroundColor: 'black',
                    flex: 1,
                    // justifyContent: 'center',
                  }}
                  onPress={() => {
                    this.handleDoubleTap(selecedPostId, selectedPostLike);
                  }}>
                  <Carousel
                    ref={c => {
                      this.Selectedslider1Ref = c;
                    }}
                    data={selectedImages}
                    renderItem={this.renderSelectedPostedImage}
                    sliderWidth={width}
                    itemWidth={width}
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
                    containerStyle={styles.paginationContainer1}
                    dotColor="#3229BF"
                    dotStyle={styles.paginationDot}
                    inactiveDotColor="white"
                    inactiveDotOpacity={1}
                    inactiveDotScale={1}
                    carouselRef={this.Selectedslider1Ref}
                    tappableDots={!this.Selectedslider1Ref}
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
                    style={{
                      color: 'white',
                      fontFamily: 'Nunito-Regular',
                      fontSize: 12,
                      lineHeight: 18,
                      marginLeft: 20,
                      marginRight: 20,
                      marginTop: selectedDescription !== '' ? -10 : 10,
                      marginBottom: 10,
                      alignContent: 'flex-start',
                      alignItems: 'flex-start',
                      alignSelf: 'flex-start',
                      textAlign: 'left',
                    }}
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
                      style={{
                        flex: 1,
                        marginBottom: 10,
                        marginTop: 10,
                        alignContent: 'center',
                        alignSelf: 'center',
                      }}
                      onPress={() => {
                        this.LikeUnLikePost(selecedPostId, selectedPostLike);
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
                      style={{
                        flex: 1,
                        marginBottom: 10,
                        marginTop: 10,
                        alignContent: 'center',
                        alignSelf: 'center',
                      }}
                      onPress={() => {
                        this.closeFullImageView();
                        this.props.navigation.navigate('Comments', {
                          postId: selecedPostId,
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
                      style={{
                        flex: 1,
                        marginBottom: 10,
                        marginTop: 10,
                        alignContent: 'center',
                        alignSelf: 'center',
                      }}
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
                  <View
                    style={{
                      marginLeft: 20,
                      position: 'absolute',
                      marginRight: 20,
                      width: width,
                      height: height,
                      alignContent: 'flex-start',
                      flexDirection: 'row',
                      justifyContent: 'flex-start',
                      alignItems: 'flex-start',
                      alignSelf: 'flex-start',
                    }}>
                    <TouchableOpacity
                      style={{
                        alignContent: 'flex-start',
                        justifyContent: 'flex-start',
                        alignItems: 'flex-start',
                        alignSelf: 'flex-start',
                        marginRight: 20,
                        marginTop: 10,
                      }}
                      onPress={() => {
                        this.closeFullImageView();
                      }}>
                      <Image
                        style={{ width: 30, height: 30 }}
                        resizeMode="contain"
                        source={require('../../../assets/icons/ic_arrow_left.png')}
                      />
                    </TouchableOpacity>
                    <Text
                      style={{
                        fontFamily: 'Nunito-Regular',
                        fontSize: 16,
                        marginLeft: 5,
                        marginRight: 20,
                        color: 'white',
                        textAlign: 'left',
                        marginTop: 15,
                      }}
                      allowFontScaling={false}>
                      {this.state.username}
                    </Text>
                  </View>
                </TouchableOpacity>
              </Modal>
            </Portal>
          </Provider>
        )}
        {isViewFullVideo && (
          <Provider>
            <Portal>
              <Modal
                style={{
                  backgroundColor: 'black',
                  alignContent: 'center',
                  alignItems: 'center',
                  justifyContent: 'center',
                  alignSelf: 'center',
                  flex: 1,
                  width: width,
                  height: height / 2,
                }}
                visible={isViewFullVideo}
                onDismiss={() => this.closeFullVideoView()}
                onRequestClose={() => {
                  this.closeFullVideoView();
                }}>
                <TouchableOpacity
                  activeOpacity={1}
                  style={{
                    width: width,
                    height: height / 2,
                    alignContent: 'center',
                    alignItems: 'center',
                    alignSelf: 'center',
                    justifyContent: 'center',
                    backgroundColor: 'black',
                    flex: 1,
                    // justifyContent: 'center',
                  }}
                  onPress={() => {
                    this.handleDoubleTap(selecedPostId, selectedPostLike);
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
                    style={{
                      color: 'white',
                      fontFamily: 'Nunito-Regular',
                      fontSize: 12,
                      lineHeight: 18,
                      marginLeft: 20,
                      marginRight: 20,
                      marginTop: selectedDescription !== '' ? -10 : 10,
                      marginBottom: 10,
                      alignContent: 'flex-start',
                      alignItems: 'flex-start',
                      alignSelf: 'flex-start',
                      textAlign: 'left',
                    }}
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
                    style={{
                      flex: 1,
                      marginBottom: 10,
                      marginTop: 10,
                      alignContent: 'center',
                      alignSelf: 'center',
                    }}
                    onPress={() => {
                      this.LikeUnLikePost(selecedPostId, selectedPostLike);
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
                    style={{
                      flex: 1,
                      marginBottom: 10,
                      marginTop: 10,
                      alignContent: 'center',
                      alignSelf: 'center',
                    }}
                    onPress={() => {
                      this.closeFullVideoView();
                      this.props.navigation.navigate('Comments', {
                        postId: selecedPostId,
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
                    style={{
                      flex: 1,
                      marginBottom: 10,
                      marginTop: 10,
                      alignContent: 'center',
                      alignSelf: 'center',
                    }}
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
                <View
                  style={{
                    marginLeft: 20,
                    position: 'absolute',
                    marginRight: 20,
                    width: width,
                    height: height,
                    alignContent: 'flex-start',
                    flexDirection: 'row',
                    justifyContent: 'flex-start',
                    alignItems: 'flex-start',
                    alignSelf: 'flex-start',
                  }}>
                  <TouchableOpacity
                    style={{
                      alignContent: 'flex-start',
                      justifyContent: 'flex-start',
                      alignItems: 'flex-start',
                      alignSelf: 'flex-start',
                      marginRight: 20,
                      marginTop: 10,
                    }}
                    onPress={() => {
                      this.closeFullVideoView();
                    }}>
                    <Image
                      style={{ width: 30, height: 30 }}
                      resizeMode="contain"
                      source={require('../../../assets/icons/ic_arrow_left.png')}
                    />
                  </TouchableOpacity>
                  <Text
                    style={{
                      fontFamily: 'Nunito-Regular',
                      fontSize: 16,
                      marginLeft: 5,
                      marginRight: 20,
                      color: 'white',
                      textAlign: 'left',
                      marginTop: 15,
                    }}
                    allowFontScaling={false}>
                    {this.state.username}
                  </Text>
                </View>
              </Modal>
            </Portal>
          </Provider>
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
      </SafeAreaView>
    );
  }
}
