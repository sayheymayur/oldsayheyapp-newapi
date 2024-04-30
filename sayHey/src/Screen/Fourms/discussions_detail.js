import 'react-native-gesture-handler';
import React from 'react';
import {
  View,
  ImageBackground,
  Platform,
  Text,
  Image,
  TouchableOpacity,
  AsyncStorage,
  Alert,
  SafeAreaView,
  Dimensions,
  BackHandler,
  StatusBar,
  Clipboard,
  FlatList,
  TextInput,
  ToastAndroid,
  AlertIOS,
  Animated,
  RefreshControl,
  KeyboardAvoidingView,
} from 'react-native';
import axios from 'axios';
import ReadMore from 'react-native-read-more-text';
import { MaterialIndicator } from 'react-native-indicators';

import Moment from 'moment';
import SwipeUpDownModal from 'react-native-swipe-modal-up-down';
import ScreenAnalytics from '../../data/ScreenAnalytics';
import common from '../../data/common';
import ProgressDialog from '../../component/progress_dialog';
import styles from './style';

import {
  fontName,
  colorName,
  sizeMmatters,
  fontSize,
  icons,
} from '../../theme';
import { ApiUrl } from '../../services';
const { width, height } = Dimensions.get('screen');
const screenWidth = Dimensions.get('screen').width;
const screenHeight = Dimensions.get('screen').height;

export default class DiscussionDetail extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      showAlert: false,
      sessionId: '',
      profilePhoto: '',
      postId: this.props.route.params.postId,
      discussionChatResponseList: [],
      replayText: '',
      replaySubCommaintText: '',
      isReplayTextError: false,
      isSubmitReplay: false,
      isSubmitCommentReplay: false,
      isReplayCommentTextError: false,
      selectedParentPostCommentId: 0,
      isReply: false,
      placeholderTitle: 'Type your message here...',
      notificationCount: 0,
      notificationList: [],
      // userId: 0,
      selectedUserPic: '',
      selectedUserName: '',
      selectedDescription: '',
      isViewPostDetail: false,
      isOpenOptions: false,
      isRepostDialog: false,
      isRepostNextDialog: 0,
      postReportMaster: [],
      reportMasterId: 0,
      reportDesc: '',
      reportRemark: '',
      copyComment: '',
      isUserFollow: false,
      selectedUserId: 0,
      selectedPostCommentId: 0,
      today: '',
      refreshing: false,
      postData: '',
      postDataCount: 0,
      userId: '',
    };
    this.back_Button_Press = this.back_Button_Press.bind(this);
  }

  componentDidMount() {
    ScreenAnalytics('DiscussionDetail');

    BackHandler.addEventListener('hardwareBackPress', this.back_Button_Press);
    AsyncStorage.getItem('accessToken').then(session => {
      AsyncStorage.getItem('profilePhoto').then(profilePhoto => {
        AsyncStorage.getItem('userId').then(userId => {
          this.setState({ userId: userId });

          if (session !== null) {
            this.getPostReportMaster(session);
            this.getNotificationList(session);
          }

          this.getPostCommentDetail(session, this.props.route.params.postId);
        });
      });
    });
    //this.ref.focus();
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

  closeOpenOptions() {
    this.setState({
      isOpenOptions: false,
    });
  }

  closeRepostDialog() {
    this.setState({
      isRepostDialog: false,
      isRepostNextDialog: 0,
    });
  }

  back_Button_Press = () => {
    // { this.props.route.params.className === 'home' ? this.props.navigation.push('CommunityCatoegoryList') : this.props.navigation.goBack(null) }

    //2023-09-14 Comment by Rpatel
    // {
    //   this.props.route.params.className === 'home'
    //     ? this.props.navigation.replace('CommunityList', {
    //         isClickOption: false,
    //         categoryId: this.props.route.params.categoryId,
    //         categoryName: this.props.route.params.categoryName,
    //         categoryImage: this.props.route.params.categoryImage,
    //         categoryDesc: this.props.route.params.categoryDesc,
    //       })
    //     : this.props.navigation.goBack(null);
    // }
    // return true;

    this.props.navigation.goBack();
    return true;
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

  getPostCommentDetail(session, postId) {
    // {
    //   isShowAlert && this.showAlert();
    // }

    console.log('postId--', postId);

    axios
      .get(ApiUrl.GetPostCommentListDeepLinking + postId, {
        headers: {
          'content-type': 'application/json',
          Authorization: `Bearer ${session}`,
        },
      })
      .then(res => {
        if (res.data.success === true) {
          let discussionChatResponseList = [];
          let todayCount = 0,
            yesterdayCount = 0,
            allDates = '';

          // console.log(' res.data.data----', res.data.data.postCommentList);

          this.setState({
            discussionChatResponseList: res.data.data.postCommentList,
            postData: res.data.data.postDetail,
            sessionId: session,
          });

          // comment by Rp 2024-04-04
          // res.data.data.forEach(item => {
          //   const now = Moment();
          //   var date = new Date();
          //   let yesterday = new Date(
          //     new Date().setDate(new Date().getDate() - 1),
          //   );
          //   let msDiff = Moment(yesterday).format('DD/MM/YYYY');
          //   if (msDiff === Moment(item.createdDateTime).format('DD/MM/YYYY')) {
          //     discussionChatResponseList.push({
          //       comments: item.comments,
          //       createdDateTime: item.createdDateTime,
          //       emailId: item.emailId,
          //       isAvatar: item.isAvatar,
          //       isBrandAmbassador: item.isBrandAmbassador,
          //       isReply: item.isReply,
          //       isUserFollow: item.isUserFollow,
          //       isUserLike: item.isUserLike,
          //       likeCount: item.likeCount,
          //       mobileNo: item.mobileNo,
          //       parentPostCommentId: item.parentPostCommentId,
          //       postCommentId: item.postCommentId,
          //       postId: item.postId,
          //       profilePhoto: item.profilePhoto,
          //       userId: item.userId,
          //       userName: item.userName,
          //       userStatus: item.userStatus,
          //       days: yesterdayCount === 0 ? 'Yesterday' : '',
          //       isListener: item.isListener,
          //     });
          //     yesterdayCount = 1;
          //   } else if (
          //     Moment(date).format('DD/MM/YYYY') ===
          //     Moment(item.createdDateTime).format('DD/MM/YYYY')
          //   ) {
          //     discussionChatResponseList.push({
          //       comments: item.comments,
          //       createdDateTime: item.createdDateTime,
          //       emailId: item.emailId,
          //       isAvatar: item.isAvatar,
          //       isBrandAmbassador: item.isBrandAmbassador,
          //       isReply: item.isReply,
          //       isUserFollow: item.isUserFollow,
          //       isUserLike: item.isUserLike,
          //       likeCount: item.likeCount,
          //       mobileNo: item.mobileNo,
          //       parentPostCommentId: item.parentPostCommentId,
          //       postCommentId: item.postCommentId,
          //       postId: item.postId,
          //       profilePhoto: item.profilePhoto,
          //       userId: item.userId,
          //       userName: item.userName,
          //       userStatus: item.userStatus,
          //       days: todayCount === 0 ? 'Today' : '',
          //       isListener: item.isListener,
          //     });
          //     todayCount = 1;
          //   } else {
          //     discussionChatResponseList.push({
          //       comments: item.comments,
          //       createdDateTime: item.createdDateTime,
          //       emailId: item.emailId,
          //       isAvatar: item.isAvatar,
          //       isBrandAmbassador: item.isBrandAmbassador,
          //       isReply: item.isReply,
          //       isUserFollow: item.isUserFollow,
          //       isUserLike: item.isUserLike,
          //       likeCount: item.likeCount,
          //       mobileNo: item.mobileNo,
          //       parentPostCommentId: item.parentPostCommentId,
          //       postCommentId: item.postCommentId,
          //       postId: item.postId,
          //       profilePhoto: item.profilePhoto,
          //       userId: item.userId,
          //       userName: item.userName,
          //       userStatus: item.userStatus,
          //       isListener: item.isListener,
          //       days:
          //         allDates !== Moment(item.createdDateTime).format('DD/MM/YYYY')
          //           ? Moment(item.createdDateTime).format('DD/MM/YYYY')
          //           : '',
          //     });
          //     allDates = Moment(item.createdDateTime).format('DD/MM/YYYY');
          //   }
          // });

          // comment by Rp 2024-04-04

          // this.setState({
          //   sessionId: session,
          //   profilePhoto: profilePhoto,
          //   showAlert: false,
          //   postId: this.props.route.params.postId,
          //   selectedUserPic: this.props.route.params.selectedUserPic,
          //   selectedUserName: this.props.route.params.selectedUserName,
          //   selectedDescription: this.props.route.params.selectedDescription,
          //   postData: this.props.route.params.postData,
          //   discussionChatResponseList: discussionChatResponseList,
          //   isSubmitReplay: false,
          //   replayText: '',
          //   replaySubCommaintText: '',
          //   isSubmitCommentReplay: false,
          //   selectedParentPostCommentId: 0,
          //   isReply: false,
          //   placeholderTitle: `Type your message here...`,
          //   userId: parseInt(userId),
          //   isOpenOptions: false,
          //   postDataCount: res.data.data.length,
          // });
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
  getPostCommentDetailByRefersh(session, isShowAlert) {
    axios
      .get(
        ApiUrl.GetPostCommentListDeepLinking + this.props.route.params.postId,
        {
          headers: {
            'content-type': 'application/json',
            Authorization: `Bearer ${session}`,
          },
        },
      )
      .then(res => {
        if (res.data.success === true) {
          let discussionChatResponseList = [];
          let todayCount = 0,
            yesterdayCount = 0,
            allDates = '';

          this.setState({
            discussionChatResponseList: res.data.data.postCommentList,
            postData: res.data.data.postDetail,
          });

          this.setState({ postDataCount: res.data.data.length });

          // comment by Rp 2024-04-04
          // res.data.data.forEach(item => {
          //   const now = Moment();
          //   var date = new Date();
          //   let yesterday = new Date(
          //     new Date().setDate(new Date().getDate() - 1),
          //   );
          //   let msDiff = Moment(yesterday).format('DD/MM/YYYY');
          //   if (msDiff === Moment(item.createdDateTime).format('DD/MM/YYYY')) {
          //     discussionChatResponseList.push({
          //       comments: item.comments,
          //       createdDateTime: item.createdDateTime,
          //       emailId: item.emailId,
          //       isAvatar: item.isAvatar,
          //       isBrandAmbassador: item.isBrandAmbassador,
          //       isReply: item.isReply,
          //       isUserFollow: item.isUserFollow,
          //       isUserLike: item.isUserLike,
          //       likeCount: item.likeCount,
          //       mobileNo: item.mobileNo,
          //       parentPostCommentId: item.parentPostCommentId,
          //       postCommentId: item.postCommentId,
          //       postId: item.postId,
          //       profilePhoto: item.profilePhoto,
          //       userId: item.userId,
          //       userName: item.userName,
          //       userStatus: item.userStatus,
          //       days: yesterdayCount === 0 ? 'Yesterday' : '',
          //     });
          //     yesterdayCount = 1;
          //   } else if (
          //     Moment(date).format('DD/MM/YYYY') ===
          //     Moment(item.createdDateTime).format('DD/MM/YYYY')
          //   ) {
          //     discussionChatResponseList.push({
          //       comments: item.comments,
          //       createdDateTime: item.createdDateTime,
          //       emailId: item.emailId,
          //       isAvatar: item.isAvatar,
          //       isBrandAmbassador: item.isBrandAmbassador,
          //       isReply: item.isReply,
          //       isUserFollow: item.isUserFollow,
          //       isUserLike: item.isUserLike,
          //       likeCount: item.likeCount,
          //       mobileNo: item.mobileNo,
          //       parentPostCommentId: item.parentPostCommentId,
          //       postCommentId: item.postCommentId,
          //       postId: item.postId,
          //       profilePhoto: item.profilePhoto,
          //       userId: item.userId,
          //       userName: item.userName,
          //       userStatus: item.userStatus,
          //       days: todayCount === 0 ? 'Today' : '',
          //     });
          //     todayCount = 1;
          //   } else {
          //     discussionChatResponseList.push({
          //       comments: item.comments,
          //       createdDateTime: item.createdDateTime,
          //       emailId: item.emailId,
          //       isAvatar: item.isAvatar,
          //       isBrandAmbassador: item.isBrandAmbassador,
          //       isReply: item.isReply,
          //       isUserFollow: item.isUserFollow,
          //       isUserLike: item.isUserLike,
          //       likeCount: item.likeCount,
          //       mobileNo: item.mobileNo,
          //       parentPostCommentId: item.parentPostCommentId,
          //       postCommentId: item.postCommentId,
          //       postId: item.postId,
          //       profilePhoto: item.profilePhoto,
          //       userId: item.userId,
          //       userName: item.userName,
          //       userStatus: item.userStatus,
          //       days:
          //         allDates !== Moment(item.createdDateTime).format('DD/MM/YYYY')
          //           ? Moment(item.createdDateTime).format('DD/MM/YYYY')
          //           : '',
          //     });
          //     allDates = Moment(item.createdDateTime).format('DD/MM/YYYY');
          //   }
          // });
          // this.setState({
          //   discussionChatResponseList: discussionChatResponseList,
          //   isSubmitReplay: false,
          //   replayText: '',
          //   replaySubCommaintText: '',
          //   isSubmitCommentReplay: false,
          //   selectedParentPostCommentId: 0,
          //   isReply: false,
          //   placeholderTitle: `Type your message here...`,
          //   isOpenOptions: false,
          // });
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

  handlerLongClick = (
    item,
    comments,
    isUserFollow,
    selectedUserId,
    postCommentId,
  ) => {
    this.setState({
      isOpenOptions: true,
      copyComment: comments,
      isUserFollow: isUserFollow ? 1 : 0,
      selectedUserId: selectedUserId,
      selectedPostCommentId: postCommentId,
    });
  };

  userNewReplay(type) {
    if (type === 'comment') {
      if (this.state.replaySubCommaintText === '') {
        this.notifyMessage('Enter comment...');
        this.ref.focus();
      } else {
        this.saveAllReplay(type);
      }
    }
  }

  onToggleSnackBar(referralCode) {
    this.setState({
      inSnackBar: true,
      isOpenOptions: false,
    });
    Clipboard.setString(referralCode);
    this.notifyMessage(`Copy message`);
  }

  SubmitReport() {
    const params = {
      postId: this.props.route.params.postId,
      reportMasterId: this.state.reportMasterId,
      remark: this.state.reportDesc + ' ' + this.state.reportRemark,
      postCommentId: this.state.selectedPostCommentId,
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

  deletePostComment() {
    const params = {};
    axios
      .post(
        `${common.getURL()}sayhey/deletePostComment/${
          this.state.selectedPostCommentId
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
          // this.getPostForDashboard(this.state.sessionId, false);
          this.notifyMessage(res.data.message);
          this.getPostCommentDetail(this.state.sessionId, this.state.postId);
          this.closeOpenOptions();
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

  saveAllReplay(type) {
    const params = {
      postId: this.state.postId,
      parentPostCommentId: this.state.selectedParentPostCommentId,
      comments: this.state.replaySubCommaintText,
      isReply: this.state.isReply,
    };
    this.setState({ replaySubCommaintText: '' });

    // console.log(
    //   '`${common.getURL()}sayhey/savePostComment`, params,----',
    //   `${common.getURL()}sayhey/savePostComment`,
    //   params,
    // );
    axios
      .post(`${common.getURL()}sayhey/savePostComment`, params, {
        headers: {
          'content-type': 'application/json',
          Authorization: `Bearer ${this.state.sessionId}`,
        },
      })
      .then(res => {
        if (res.data.success === true) {
          this.setState({ replaySubCommaintText: '' });

          this.getPostCommentDetail(this.state.sessionId, this.state.postId);
          // this.notifyMessage(`${ res.data.message }`)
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
          this.getPostCommentDetail(this.state.sessionId, postId);
          // this.setState({
          //     isRepostNextDialog: 1,
          //     reportMasterId: reportMasterId,
          //     reportDesc: reportDesc
          // })
          Alert.alert(
            'You blocked this user',
            '',
            [{ text: 'OK', onPress: () => null }],
            { cancelable: false },
          );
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
      msDiff = '1 month ago';
    } else if (msDiff === 'a year ago') {
      msDiff = '1 year ago';
    }
    return msDiff;
  };

  getCommentDate = (chatDateTime, index) => {
    const now = Moment();
    var date = new Date();
    let msDiff = '';
    if (now.isBefore(chatDateTime)) {
      msDiff = 'Yesterday';
    } else if (
      Moment(date).format('DD/MM/YYYY') ===
      Moment(chatDateTime).format('DD/MM/YYYY')
    ) {
      msDiff = 'Today';
    } else {
      msDiff = Moment(chatDateTime).format('DD/MM/YYYY');
    }
    return msDiff;
  };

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

  renderComment = ({ item, index }) => {
    // console.log('item---', item);
    return (
      <TouchableOpacity
        activeOpacity={1}
        onLongPress={() =>
          this.handlerLongClick(
            item,
            item.comments,
            item.isUserFollow,
            item.userId,
            item.postCommentId,
          )
        }
        onPress={() =>
          this.props.navigation.navigate('OtherUserProfile', {
            userId: item.userId,
            userFollow: item.userFollow === null ? 0 : item.userFollow,
          })
        }
        style={[
          styles.buttonTalkDetail,
          { marginTop: 0, borderBottomWidth: 0.6, borderColor: '#E5E7EB' },
        ]}>
        {/* {isViewPostDetail && ( */}
        <View style={styles.mainViewTalkDetail}>
          <View style={styles.mainRowViewTalkDetail}>
            <Image
              style={styles.userPostDescProfilePic}
              resizeMode={'cover'}
              source={
                item.profilePhoto === ''
                  ? require('../../../assets/icons/ic_profile_pic.png')
                  : { uri: item.profilePhoto }
              }
            />
            <Text
              style={[
                styles.commentReplayText,
                {
                  marginLeft: 5,
                  height: 40,
                  color: colorName.greyColor61,
                  fontSize: fontSize.font_2_0,
                  fontWeight: '900',
                  fontFamily: fontName.Nunito_Bold,
                },
              ]}
              allowFontScaling={false}>
              {item.userName}
            </Text>

            {item.isListener && (
              <View
                style={{
                  height: 20,
                  justifyContent: 'center',
                  marginLeft: 5,
                }}>
                <Image
                  style={{ width: 10, height: 10 }}
                  resizeMode={'contain'}
                  source={icons.icVerifiedTick}
                />
              </View>
            )}
          </View>

          <View
            style={{
              width: screenWidth - 30,
              paddingLeft: 45,
              marginTop: -15,
              // backgroundColor: colorName.errorColor,
            }}>
            {item.comments == null ? null : (
              <ReadMore
                numberOfLines={3}
                renderTruncatedFooter={this._renderTruncatedFooter}
                renderRevealedFooter={this._renderRevealedFooter}
                // onReady={this._handleTextReady}
              >
                <Text style={[styles.commentReplayTextTitle]}>
                  {item.comments}
                </Text>
              </ReadMore>
            )}
          </View>

          {/* <View
            style={[
              styles.childRepliesView,
              {
                width: '90%',
                justifyContent: 'space-between',
                paddingLeft: 40,
                marginTop: 10,
              },
            ]}>
            <View style={[styles.childRepliesView, { marginRight: 5 }]}>
              <Image
                source={require('../../../assets/icons/icLike.png')}
                resizeMode="contain"
                style={{ width: 18, height: 16 }}></Image>
              <Text
                style={[styles.seeAllText, { marginLeft: 5 }]}
                allowFontScaling={false}>
                {item.postLikeCount}
              </Text>
            </View>
          </View> */}
        </View>
      </TouchableOpacity>

      // <View>
      //   {/* {item.days !== '' && (
      //     <View style={styles.postDateView}>
      //       <Text style={styles.postDateText}>{item.days}</Text>
      //     </View>
      //   )} */}
      //   <TouchableOpacity
      //     onLongPress={() =>
      //       this.handlerLongClick(
      //         item,
      //         item.comments,
      //         item.isUserFollow,
      //         item.userId,
      //         item.postCommentId,
      //       )
      //     }
      //     activeOpacity={0.8}
      //     style={[
      //       styles.postDescListColumnView,
      //       {
      //         // marginTop: item.days !== '' ? 5 : 5,
      //         // backgroundColor:
      //         //   this.state.userId !== item.userId ? 'white' : '#2E1730',
      //         // alignSelf:
      //         //   this.state.userId !== item.userId ? 'flex-start' : 'flex-end',
      //         // borderTopRightRadius: this.state.userId === item.userId ? 0 : 10,
      //         // borderTopLeftRadius: this.state.userId === item.userId ? 10 : 0,
      //         // borderBottomLeftRadius: 10,
      //         // borderBottomRightRadius: 10,
      //         marginTop: item.days !== '' ? 5 : 5,
      //         backgroundColor: 'white',
      //       },
      //     ]}>
      //     <View style={styles.postDescListRowView}>
      //       {/* {this.state.userId !== item.userId &&  */}
      //       <Text
      //         style={[
      //           styles.userDescText,
      //           {
      //             // color:
      //             //   this.state.userId !== item.userId ? '#616161' : 'white',
      //             color: 'black',
      //           },
      //         ]}
      //         allowFontScaling={false}>
      //         -{item.userName}
      //       </Text>
      //       {/* } */}
      //       {/* {this.state.userId !== item.userId && item.isBrandAmbassador && */}
      //       {item.isBrandAmbassador && (
      //         <Image
      //           style={styles.userActiveImage}
      //           resizeMode="contain"
      //           source={require('../../../assets/icons/ic_verified_user.png')}
      //         />
      //       )}
      //       {/* } */}
      //     </View>
      //     <Text
      //       style={[
      //         styles.userDescTextTitle,
      //         {
      //           // color: this.state.userId !== item.userId ? '#2E1730' : 'white',
      //           color: 'black',
      //         },
      //       ]}
      //       ellipsizeMode="tail"
      //       allowFontScaling={false}>
      //       {item.comments}
      //     </Text>
      //     {/* <Text
      //       style={[
      //         styles.userTimeText,
      //         {
      //           color: this.state.userId !== item.userId ? '#616161' : 'white',
      //         },
      //       ]}
      //       allowFontScaling={false}>
      //       {Moment(item.createdDateTime).format('hh:mm A')}
      //     </Text> */}
      //   </TouchableOpacity>
      // </View>
    );
  };

  _onRefresh = () => {
    this.setState({ isFetching: true }, () => {
      this.getPostCommentDetailByRefersh(this.state.sessionId, true);
      this.getNotificationList(this.state.sessionId);
    });
  };

  // user block confirm Alert
  userBlockAlert = () => {
    Alert.alert(
      'Are you sure want to block user ?',
      '',
      [
        { text: 'No', onPress: () => '' },
        { text: 'Yes', onPress: () => this.callUserBlock() },
      ],
      { cancelable: false },
    );
  };

  // See all text function
  _renderTruncatedFooter = handlePress => {
    return (
      <Text style={{ color: '#3185FC', marginTop: 0 }} onPress={handlePress}>
        Read more
      </Text>
    );
  };
  // See all text function
  _renderRevealedFooter = handlePress => {
    return (
      <Text style={{ color: '#3185FC', marginTop: 0 }} onPress={handlePress}>
        Show less
      </Text>
    );
  };

  // ================ LikeUnLikePost APi call Function  ================
  LikeUnLikePostApiCall(postId, postLike) {
    let { postData } = this.state;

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
          const UpdatepostData = {
            ...postData, // spread the existing state
            postLike: postLike === true ? false : true,
            postLikeCount:
              postLike === true
                ? postData.postLikeCount - 1
                : postData.postLikeCount + 1,
          };
          this.setState({
            postData: UpdatepostData,
          });
        }
      })
      .catch(err => {
        // setTimeout(() => { this.hideAlert(); }, 1000);

        Alert.alert(
          'Error',
          JSON.stringify(err),
          [{ text: 'OK', onPress: () => null }],
          {
            cancelable: false,
          },
        );
      });
  }

  render() {
    let {
      showAlert,
      replaySubCommaintText,
      placeholderTitle,
      discussionChatResponseList,
      notificationCount,
      selectedUserPic,
      selectedUserName,
      selectedDescription,
      isViewPostDetail,
      notificationList,
      isOpenOptions,
      isRepostDialog,
      postReportMaster,
      isRepostNextDialog,
      copyComment,
      isUserFollow,
      selectedUserId,
      refreshing,
      postData,
      postDataCount,
      userId,
    } = this.state;
    return (
      <SafeAreaView style={styles.safeAreaViewConainer}>
        <StatusBar backgroundColor={'#2E1730'} />
        <View style={styles.detailHeaderRowView}>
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
            Discussion Thread
          </Text>
          {showAlert && (
            <ProgressDialog
              onDismiss={() => {
                this.setState({ showAlert: false });
              }}
              color={'#fff'}
            />
          )}
          {/* <View style={styles.headerRightSideRowView}>
                        <TouchableOpacity style={styles.headerRightSideTalkButton} onPress={() => {
                            this.state.sessionId !== null ? this.props.navigation.navigate('Notification', { notificationList: notificationList }) : this.props.navigation.replace('UserMobileRegister');
                        }}>
                            <ImageBackground>
                                <Image style={styles.headerRightSideTalkImage}
                                    resizeMode={'contain'} source={require('../../../assets/icons/ic_bell_notification.png')} />
                                <View style={styles.notificationView}>
                                    <Text style={styles.notificationCountText} numberOfLines={1} ellipsizeMode={'tail'}>{notificationCount.toString()}</Text>
                                </View>
                            </ImageBackground>
                        </TouchableOpacity>
                    </View> */}
          {/* <View style={styles.headerRightSideRowView}>
                        <TouchableOpacity style={styles.headerRightSideTalkButton} activeOpacity={.7} onPress={() => {
                            // this.props.navigation.replace('UserProfile');
                            this.props.navigation.navigate('ChatUserList')
                        }}>
                            <Image style={styles.headerRightSideTalkImage}
                                resizeMode={'contain'} source={require('../../../assets/icons/ic_chat_icon.png')} />
                        </TouchableOpacity>
                    </View> */}
        </View>
        <View style={styles.userRegisterCardView}>
          <TouchableOpacity
            activeOpacity={1}
            style={styles.buttonTalkDetail}
            onPress={() => {
              // this.setState({
              //   isViewPostDetail: isViewPostDetail ? false : true,
              // });
            }}>
            {/* {!isViewPostDetail && (
              <Image
                style={styles.downReportImage}
                resizeMode={'contain'}
                source={require('../../../assets/icons/ic_info_report.png')}
              />
            )}
           {!isViewPostDetail && (
              <Text style={styles.downReportTextTitle} allowFontScaling={false}>
                Description: Tap here to expand...
              </Text>
            )} */}
            {/* {isViewPostDetail && ( */}

            <View style={styles.mainViewTalkDetail}>
              <View style={[styles.mainRowViewTalkDetail, { width: '90%' }]}>
                <Image
                  style={styles.userPostDescProfilePic}
                  resizeMode={'cover'}
                  source={
                    postData?.profilePhoto === ''
                      ? require('../../../assets/icons/ic_profile_pic.png')
                      : { uri: postData?.profilePhoto }
                  }
                />
                <Text
                  style={[
                    styles.commentReplayText,
                    { marginLeft: 5, height: 40 },
                  ]}
                  allowFontScaling={false}>
                  {postData?.username}
                </Text>
                <Text
                  style={[
                    styles.commentReplayText,
                    { color: '#F5B700', height: 40 },
                  ]}
                  allowFontScaling={false}>
                  {postData?.hashtag}
                </Text>

                <TouchableOpacity
                  style={{
                    height: 30,
                    width: 30,
                    position: 'absolute',
                    right: 0,
                    top: 0,
                  }}
                  onPress={() => {
                    this.handlerLongClick(
                      postData,
                      postData?.description,
                      0,
                      postData?.userId,
                      postData?.postId,
                    );
                  }}>
                  <Image
                    style={styles.icThreeDotStyle}
                    resizeMode={'contain'}
                    source={require('../../../assets/icons/ic_post_menu_option.png')}
                  />
                </TouchableOpacity>
              </View>

              <View style={{ width: '87%', paddingLeft: 43, marginTop: -8 }}>
                {postData?.description == null ? null : (
                  <ReadMore
                    numberOfLines={3}
                    renderTruncatedFooter={this._renderTruncatedFooter}
                    renderRevealedFooter={this._renderRevealedFooter}
                    // onReady={this._handleTextReady}
                  >
                    <Text style={styles.commentReplayTextTitle}>
                      {postData.description}
                    </Text>
                  </ReadMore>
                )}
              </View>

              <View
                style={[
                  styles.childRepliesView,
                  {
                    width: '90%',
                    justifyContent: 'space-between',
                    paddingLeft: 40,
                    marginTop: 10,
                  },
                ]}>
                <TouchableOpacity
                  style={[styles.childRepliesView, { marginRight: 5 }]}
                  onPress={() => {
                    this.LikeUnLikePostApiCall(
                      postData?.postId,
                      postData?.postLike,
                    );
                  }}>
                  <Image
                    source={
                      postData.postLike == true
                        ? require('../../../assets/icons/ic_select_like.png')
                        : require('../../../assets/icons/icLike.png')
                    }
                    resizeMode="contain"
                    style={{ width: 18, height: 16 }}></Image>
                  <Text
                    style={[styles.seeAllText, { marginLeft: 5 }]}
                    allowFontScaling={false}>
                    {postData?.postLikeCount}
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
                    {postData?.viewCount}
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
                    {postDataCount == 0
                      ? postData?.postCommentCount
                      : postDataCount}
                  </Text>
                </View>
              </View>
            </View>
          </TouchableOpacity>
          {/* {discussionChatResponseList.length === 0 && } */}
          <>
            <Text
              numberOfLines={1}
              ellipsizeMode="tail"
              style={{
                textAlignVertical: 'top',
                fontFamily: fontName.Nunito_Regular,
                fontWeight: '900',
                fontSize: sizeMmatters.font_1_8,
                color: colorName.greyColor61,
                paddingHorizontal: '3%',
                paddingBottom: '1%',
                paddingTop: '2%',
              }}>
              Comments
            </Text>

            <Animated.FlatList
              data={discussionChatResponseList}
              renderItem={this.renderComment}
              windowSize={10}
              inverted
              contentContainerStyle={{ flexDirection: 'column-reverse' }}
              removeClippedSubviews={true}
              maxToRenderPerBatch={10}
              refreshControl={
                <RefreshControl
                  refreshing={refreshing}
                  onRefresh={this._onRefresh}
                />
              }
              updateCellsBatchingPeriod={100}
              keyExtractor={item => `${item.postCommentId}`}
              style={[styles.flatlistStyle, { marginTop: '1%' }]}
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
            <View style={styles.userRegisterView}>
              <TextInput
                ref={ref => (this.ref = ref)}
                placeholder={placeholderTitle}
                value={replaySubCommaintText}
                keyboardType="default"
                multiline
                autoFocus={false}
                fontFamily="Nunito-Regular"
                underlineColor="transparent"
                activeUnderlineColor="#0000000"
                placeholderTextColor="#8A8A8A"
                onChangeText={text =>
                  this.setState({ replaySubCommaintText: text })
                }
                style={styles.userMobileRegisterTextInput}
                allowFontScaling={false}
              />
              {this.state.isSubmitCommentReplay && (
                <MaterialIndicator size={20} color="#3229BF" />
              )}
              <TouchableOpacity
                style={[styles.discussionDetailReplyButton1]}
                onLayout={({ nativeEvent }) =>
                  this.setState({ height: nativeEvent.layout.height })
                }
                onPress={() => {
                  this.state.sessionId !== null
                    ? this.userNewReplay('comment')
                    : this.props.navigation.replace('UserMobileRegister');
                }}>
                <Image
                  style={styles.sendMessageImage}
                  source={require('../../../assets/icons/ic_sent_message.png')}
                  resizeMode={'contain'}
                />
              </TouchableOpacity>
            </View>
          </>
        </View>
        {Platform.OS == 'ios' && <KeyboardAvoidingView behavior={'padding'} />}
        <SwipeUpDownModal
          modalVisible={isOpenOptions}
          // PressToanimate={true}
          PressToanimate={false}
          onRequestClose={() => {
            this.closeOpenOptions();
          }}
          // DisableHandAnimation={false}
          ContentModal={
            <TouchableOpacity
              activeOpacity={1}
              style={styles.containerContent}
              onPress={() => {
                this.closeOpenOptions();
              }}>
              <View style={styles.flexView} />
              <View style={styles.flexView} />
              <View activeOpacity={1} style={styles.containerHeader}>
                <Text
                  style={styles.messageOptionTitle}
                  allowFontScaling={false}>
                  Message Options
                </Text>
                {postData?.userId != userId ? (
                  <TouchableOpacity
                    style={styles.lastDownRowView}
                    onPress={() => {
                      this.state.sessionId !== null
                        ? this.setState({
                            isRepostDialog: true,
                            isOpenOptions: false,
                          })
                        : this.props.navigation.replace('UserMobileRegister');
                    }}>
                    <Text style={styles.reportTitle} allowFontScaling={false}>
                      Report Comment
                    </Text>
                  </TouchableOpacity>
                ) : null}
                <TouchableOpacity
                  style={[styles.lastDownRowView1, { marginTop: 20 }]}
                  onPress={() => {
                    this.state.sessionId !== null
                      ? parseInt(this.state.userId) === selectedUserId
                        ? this.props.navigation.navigate('UserProfile')
                        : this.props.navigation.navigate('OtherUserProfile', {
                            userId: selectedUserId,
                            userFollow:
                              isUserFollow === null ? 0 : isUserFollow,
                          })
                      : this.props.navigation.replace('UserMobileRegister');
                    this.setState({ isOpenOptions: false });
                  }}>
                  <Text
                    style={styles.reportViewProfileTitle}
                    allowFontScaling={false}>
                    View profile
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.lastDownRowView1}
                  onPress={() => {
                    this.onToggleSnackBar(copyComment);
                  }}>
                  <Text
                    style={styles.reportViewProfileTitle}
                    allowFontScaling={false}>
                    Copy message
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.lastDownRowView1}
                  onPress={() => {
                    this.closeOpenOptions(),
                      //   this.callUserBlock(),
                      this.userBlockAlert();
                  }}>
                  <Text
                    style={styles.reportViewProfileTitle}
                    allowFontScaling={false}>
                    Block User
                  </Text>
                </TouchableOpacity>
                {this.state.userId == selectedUserId && (
                  // parseInt(this.state.userId) === selectedUserId &&
                  <TouchableOpacity
                    style={styles.lastDownRowView1}
                    onPress={() => {
                      this.state.sessionId !== null
                        ? this.deletePostComment()
                        : this.props.navigation.replace('UserMobileRegister');
                    }}>
                    <Text
                      style={styles.reportViewProfileTitle}
                      allowFontScaling={false}>
                      Delete message
                    </Text>
                  </TouchableOpacity>
                )}
              </View>
            </TouchableOpacity>
          }
          ContentModalStyle={styles.Modal}
          onClose={() => {
            this.closeOpenOptions();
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
      </SafeAreaView>
    );
  }
}
