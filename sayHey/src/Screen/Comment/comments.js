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
  SafeAreaView,
  Dimensions,
  BackHandler,
  StatusBar,
  ScrollView,
  FlatList,
  TextInput,
  ToastAndroid,
  AlertIOS,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import ScreenAnalytics from '../../data/ScreenAnalytics';
import { MaterialIndicator } from 'react-native-indicators';
import SwipeUpDownModal from 'react-native-swipe-modal-up-down';
import { Dialog, Portal, Provider } from 'react-native-paper';
import Moment from 'moment';
import common from '../../data/common';
import styles from './style';

const { width, height } = Dimensions.get('window');

export default class Comments extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      showAlert: false,
      sessionId: '',
      profilePhoto: '',
      postId: 0,
      discussionChatResponseList: [],
      replayText: '',
      replaySubCommaintText: '',
      isReplayTextError: false,
      isSubmitReplay: false,
      isSubmitCommentReplay: false,
      isReplayCommentTextError: false,
      selectedParentPostCommentId: 0,
      isReply: false,
      selectedUserName: '',
      placeholderTitle: '',
      notificationCount: 0,
      notificationList: [],
      selectedDescription: '',
      selectedProfilePic: '',
      isMoreReplayComments: false,
      isCommentClick: false,
      userLikeList: [],
      isSelectType: '',
      userId: 0,
      isRemoveBuddies: false,
      selectedUserId: 0,
      selectedUserFollow: 0,
      openMorePostId: 0,
      selectedPostId: 0,
      isDeleteComment: false,
      isRepostDialog: false,
      reportMasterId: 0,
      isRepostNextDialog: 0,
      reportDesc: '',
      reportRemark: '',
      isErrorReportRemark: false,
      postReportMaster: [],
      selecedPostId: 0,
      selectPostCommentId: 0,
    };
    this.back_Button_Press = this.back_Button_Press.bind(this);
  }

  componentDidMount() {
    ScreenAnalytics('Comments');

    BackHandler.addEventListener('hardwareBackPress', this.back_Button_Press);
    AsyncStorage.getItem('accessToken').then(session => {
      AsyncStorage.getItem('profilePhoto').then(profilePhoto => {
        AsyncStorage.getItem('userId').then(userId => {
          this.setState({
            isSelectType:
              this.props.route.params.selectType === 1 ? 'like' : 'comment',
          });
          this.getPostCommentDetail(session, profilePhoto, userId, true);
          this.getPostLikeUserList(session);
          this.getNotificationList(session);
          this.getPostReportMaster(session);
        });
      });
    });
    this.ref.focus();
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
    this.props.navigation.goBack(null);
    return true;
  };

  closeRepostDialog() {
    this.setState({
      isRepostDialog: false,
    });
  }

  closeRemoveBuddyDailog() {
    this.setState({
      isRemoveBuddies: false,
    });
  }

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

  getPostCommentDetail(session, profilePhoto, userId, isShowAlert) {
    {
      isShowAlert && this.showAlert();
    }
    axios
      .get(
        `${common.getURL()}sayhey/getPostCommentList/${this.props.route.params.postId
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
          this.setState({
            sessionId: session,
            profilePhoto: profilePhoto,
            showAlert: false,
            postId: this.props.route.params.postId,
            selectedUserName: this.props.route.params.username,
            discussionChatResponseList: res.data.data,
            isSubmitReplay: false,
            replayText: '',
            replaySubCommaintText: '',
            isSubmitCommentReplay: false,
            selectedParentPostCommentId: 0,
            isReply: false,
            placeholderTitle: `Comment as ${this.props.route.params.username}...`,
            selectedDescription: this.props.route.params.selectedDescription,
            selectedProfilePic: this.props.route.params.selectedProfilePic,
            userId: parseInt(userId),
            isCommentClick: this.state.isSelectType === 'like' ? true : false,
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

  getPostLikeUserList(session) {
    axios
      .get(
        `${common.getURL()}sayhey/getPostLikeUserList/${this.props.route.params.postId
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
          this.setState({
            userLikeList: res.data.data,
            isRemoveBuddies: false,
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
  }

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

  saveAllReplay(type) {
    const params = {
      postId: this.props.route.params.postId,
      parentPostCommentId: this.state.selectedParentPostCommentId,
      comments: this.state.replaySubCommaintText,
      isReply: this.state.isReply,
    };
    axios
      .post(`${common.getURL()}sayhey/savePostComment`, params, {
        headers: {
          'content-type': 'application/json',
          Authorization: `Bearer ${this.state.sessionId}`,
        },
      })
      .then(res => {
        if (res.data.success === true) {
          this.getPostCommentDetail(
            this.state.sessionId,
            this.state.profilePhoto,
            this.state.userId,
            false,
          );
          // this.notifyMessage(`${res.data.message}`)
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

  LikeUnLikeComment(postCommentId, like) {
    const params = {
      postCommentId: postCommentId,
      like: like ? false : true,
    };
    axios
      .post(`${common.getURL()}sayhey/likeUnLikePostComment`, params, {
        headers: {
          'content-type': 'application/json',
          Authorization: `Bearer ${this.state.sessionId}`,
        },
      })
      .then(res => {
        if (res.data.success === true) {
          this.getPostCommentDetail(
            this.state.sessionId,
            this.state.profilePhoto,
            this.state.userId,
            false,
          );
          // this.notifyMessage(`You have ${like === 1 ? 'unlike' : 'like'}`)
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

  SubmitReport() {
    const params = {
      postId: this.state.selectedPostId,
      reportMasterId: this.state.reportMasterId,
      remark: this.state.selectUserTypeReport + ' ' + this.state.reportRemark,
      postCommentId: this.state.selectPostCommentId,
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

  deletePostComment() {
    axios
      .delete(
        `${common.getURL()}sayhey/deletePostComment/${this.state.selectPostCommentId
        }`,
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
          this.getPostCommentDetail(
            this.state.sessionId,
            this.state.profilePhoto,
            this.state.userId,
            false,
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
          // this.notifyMessage(`You have ${userFollow === 1 ? 'Unfollowed' : 'followed'} ` + username);
          this.getPostLikeUserList(this.state.sessionId);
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

  clickLikeNComment(isClick, title) {
    this.setState({
      isCommentClick: isClick,
      isSelectType: title,
    });
  }

  renderComment = ({ item, index }) => (
    <View
      style={[
        styles.postDescListColumnView,
        {
          backgroundColor:
            item.postCommentId === this.state.selectPostCommentId
              ? '#FFFAA0'
              : 'transparent',
        },
      ]}>
      <View style={styles.postDescListRowView}>
        <Image
          style={styles.userPostDescProfilePic}
          resizeMode={'contain'}
          source={
            item.profilePhoto === ''
              ? require('../../../assets/icons/ic_profile_pic.png')
              : { uri: item.profilePhoto }
          }
        />
        <View style={styles.postDescListColumnView}>
          <View style={styles.userTitleRowView1}>
            <Text
              style={styles.userDescText}
              allowFontScaling={false}
              onPress={() => {
                this.state.userId === item.userId
                  ? this.props.navigation.navigate('UserProfile')
                  : this.props.navigation.navigate('OtherUserProfile', {
                    userId: item.userId,
                    userFollow: item.isUserFollow === false ? 0 : 1,
                  });
              }}>
              {item.userName}
            </Text>
            {item.isBrandAmbassador && (
              <Image
                style={styles.userActiveImage}
                resizeMode="contain"
                source={require('../../../assets/icons/ic_verified_user.png')}
              />
            )}
            <Text style={styles.userTimeText} allowFontScaling={false}>
              {this.convertDate(item.createdDateTime)}
            </Text>
          </View>
          <Text
            style={styles.userDescTextTitle}
            ellipsizeMode="tail"
            allowFontScaling={false}
            onPress={() => {
              this.setState({
                isDeleteComment: true,
                selectedUserId: item.userId,
                selectPostCommentId:
                  this.state.selectPostCommentId !== item.postCommentId
                    ? item.postCommentId
                    : this.state.selectPostCommentId === 0
                      ? item.postCommentId
                      : 0,
                selectedPostId: item.postId,
              });
            }}>
            {item.comments}
          </Text>
          <TouchableOpacity
            style={styles.discussionDetailReplyButton}
            onPress={() => {
              this.setState({
                selectedParentPostCommentId: item.postCommentId,
                isReply: true,
                selectedUserName: item.userName,
                placeholderTitle: `Comment as ${item.userName}...`,
              });
              this.ref.focus();
            }}>
            <Text style={styles.replayTitleText} allowFontScaling={false}>
              Reply
            </Text>
          </TouchableOpacity>
          {item.postCommentListRepliedList.length >= 1 &&
            this.state.openMorePostId !== item.postCommentId && (
              <TouchableOpacity
                style={styles.moreReplayButton}
                onPress={() => {
                  this.setState({
                    isMoreReplayComments: true,
                    openMorePostId: item.postCommentId,
                  });
                }}>
                <View style={styles.moreReplayLine} />
                <Text style={styles.moreReplayText}>
                  View {item.postCommentListRepliedList.length} more replies
                </Text>
              </TouchableOpacity>
            )}
          {this.state.isMoreReplayComments && (
            <FlatList
              data={item.postCommentListRepliedList}
              renderItem={imageItem =>
                this.renderCommentReplay(imageItem, item)
              }
              windowSize={10}
              removeClippedSubviews={true}
              maxToRenderPerBatch={10}
              updateCellsBatchingPeriod={100}
              keyExtractor={items => `${items.createdDateTime}`}
              style={styles.moreReplayFlatListView}
              showsVerticalScrollIndicator={false}
            />
          )}
          {this.state.isMoreReplayComments &&
            item.postCommentListRepliedList.length >= 1 &&
            this.state.openMorePostId === item.postCommentId && (
              <TouchableOpacity
                style={styles.moreReplayButton}
                onPress={() => {
                  this.setState({
                    isMoreReplayComments: false,
                    openMorePostId: 0,
                  });
                }}>
                <View style={styles.moreReplayLine} />
                <Text style={styles.moreReplayText}>Hide replies</Text>
              </TouchableOpacity>
            )}
        </View>
        {/* <TouchableOpacity style={styles.discussionDetailLikeButton} onPress={() => {
                this.LikeUnLikeComment(item.postCommentId, true);
            }}>
                <Image style={styles.userPostLikeImage1}
                    resizeMode={'contain'} source={require('../../../assets/icons/ic_like_icon.png')} />
                <Text style={styles.userLikeTitle} allowFontScaling={false}>Like</Text>
            </TouchableOpacity>
            <View style={styles.postDescListRowView1} >
                <Text style={styles.userLikeCountText} allowFontScaling={false}>{item.likeCount}</Text>
                <Text style={styles.userLikeCountText} allowFontScaling={false}> likes</Text>
                <View style={styles.renderCommentView} />
                <Text style={styles.userCommentCountText} allowFontScaling={false}>{item.postCommentListRepliedList.length}</Text>
                <Text style={styles.userCommentTitle} allowFontScaling={false}>replies</Text>

            </View>
            <View style={styles.flexCommentView} /> */}
        <TouchableOpacity
          style={styles.discussionDetailLikeButton}
          onPress={() => {
            this.LikeUnLikeComment(item.postCommentId, item.isUserLike);
          }}>
          <Image
            style={styles.userPostLikeImage1}
            resizeMode={'contain'}
            source={
              item.isUserLike
                ? require('../../../assets/icons/ic_select_like.png')
                : require('../../../assets/icons/ic_comment_like_icon.png')
            }
          />
          <Text style={styles.userLikeTitle} allowFontScaling={false}>
            {item.likeCount}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  renderCommentReplay = ({ item, index }, mainPost) => {
    return (
      <View>
        {mainPost.postCommentId === this.state.openMorePostId && (
          <View
            style={[
              styles.commentReplayRowView,
              {
                backgroundColor:
                  item.postCommentId === this.state.selectPostCommentId
                    ? '#FFFAA0'
                    : 'transparent',
              },
            ]}>
            <Image
              style={styles.userPostDescProfilePic1}
              resizeMode={'contain'}
              source={
                item.profilePhoto === ''
                  ? require('../../../assets/icons/ic_profile_pic.png')
                  : { uri: item.profilePhoto }
              }
            />
            <View style={styles.userTitleRowView}>
              <View style={styles.postDescListColumnView}>
                <View style={styles.userTitleRowView}>
                  <Text
                    style={styles.commentReplayText}
                    allowFontScaling={false}>
                    {item.userName}
                  </Text>
                  {item.isBrandAmbassador && (
                    <Image
                      style={styles.userActiveImage}
                      resizeMode="contain"
                      source={require('../../../assets/icons/ic_verified_user.png')}
                    />
                  )}
                  <Text
                    style={styles.commentReplayTimeText}
                    allowFontScaling={false}>
                    {this.convertDate(item.createdDateTime)}
                  </Text>
                </View>
                <Text
                  style={styles.commentReplayTextTitle}
                  ellipsizeMode="tail"
                  allowFontScaling={false}
                  onPress={() => {
                    this.setState({
                      isDeleteComment: true,
                      selectedUserId: item.userId,
                      selectPostCommentId:
                        this.state.selectPostCommentId !== item.postCommentId
                          ? item.postCommentId
                          : this.state.selectPostCommentId === 0
                            ? item.postCommentId
                            : 0,
                      selectedPostId: item.postId,
                    });
                  }}>
                  {item.comments}
                </Text>
                <TouchableOpacity
                  style={styles.discussionDetailReplyButton}
                  onPress={() => {
                    this.setState({
                      selectedParentPostCommentId: item.parentPostCommentId,
                      isReply: true,
                      selectedUserName: item.userName,
                      placeholderTitle: `Comment as ${item.userName}...`,
                    });
                    this.ref.focus();
                  }}>
                  <Text
                    style={styles.commentReplayLikeTitle}
                    allowFontScaling={false}>
                    Reply
                  </Text>
                </TouchableOpacity>
              </View>
              <TouchableOpacity
                style={styles.discussionDetailLikeButton1}
                onPress={() => {
                  this.LikeUnLikeComment(item.postCommentId, item.isUserLike);
                }}>
                <Image
                  style={styles.userPostLikeImage1}
                  resizeMode={'contain'}
                  source={
                    item.isUserLike
                      ? require('../../../assets/icons/ic_select_like.png')
                      : require('../../../assets/icons/ic_comment_like_icon.png')
                  }
                />
                <Text
                  style={styles.commentReplayLikeTitle}
                  allowFontScaling={false}>
                  {item.likeCount}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      </View>
    );
  };

  renderFollower = ({ item, index }) => {
    return (
      <View style={styles.followFollowingListColumnView}>
        <View style={styles.likeUserListRowView}>
          <View style={styles.likeUserRowView}>
            <Image
              style={styles.likeUserProfilePic}
              resizeMode={'contain'}
              source={
                item.profilePhoto === ''
                  ? require('../../../assets/icons/ic_profile_pic.png')
                  : { uri: item.profilePhoto }
              }
            />
            <View style={styles.flexUserNameView}>
              {this.state.userId === item.userId.toString() ? (
                <Text style={styles.userSubTitleText} allowFontScaling={false}>
                  Self
                </Text>
              ) : (
                <Text style={styles.userSubTitleText} allowFontScaling={false}>
                  {item.username}
                </Text>
              )}
              {item.isBrandAmbassador && (
                <Image
                  style={styles.userActiveImage}
                  resizeMode="contain"
                  source={require('../../../assets/icons/ic_verified_user.png')}
                />
              )}
            </View>
          </View>
          {this.state.userId !== item.userId.toString() && (
            <TouchableOpacity
              style={styles.likeUserFollowButton1}
              onPress={() => {
                item.userFollow === true
                  ? this.setState({
                    isRemoveBuddies: true,
                    selectedUserName: item.username,
                    selectedUserId: item.userId,
                    selectedUserFollow: item.userFollow,
                  })
                  : this.followUnFollowUser(
                    item.userId,
                    item.username,
                    item.userFollow,
                  );
              }}>
              <Text style={styles.userFollowText} allowFontScaling={false}>
                {item.userFollow === true ? 'Buddies' : '+Buddy'}
              </Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    );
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
        {item.reportDesc}
      </Text>
    </TouchableOpacity>
  );

  render() {
    let {
      showAlert,
      replaySubCommaintText,
      placeholderTitle,
      discussionChatResponseList,
      notificationCount,
      selectedDescription,
      selectedProfilePic,
      selectedUserName,
      isCommentClick,
      userLikeList,
      isSelectType,
      isRemoveBuddies,
      selectedUserId,
      selectedUserFollow,
      isRepostDialog,
      isRepostNextDialog,
      postReportMaster,
      isDeleteComment,
      userId,
    } = this.state;

    console.log("first")
    return (
      <SafeAreaView style={styles.safeAreaViewConainer}>
        <StatusBar backgroundColor={'#2E1730'} />
        <View style={styles.detailHeaderRowView}>
          <TouchableOpacity
            style={styles.openCloseDrawerButton}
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
            style={styles.detailTitleText}
            numberOfLines={1}
            ellipsizeMode="tail"
            allowFontScaling={false}>
            Like & Comments
          </Text>
        </View>
        <View style={styles.flexRowView}>
          <TouchableOpacity
            style={[
              styles.likeUnlikeButton,
              {
                borderColor: isCommentClick ? 'transparent' : 'white',
                backgroundColor: isCommentClick ? 'white' : 'transparent',
              },
            ]}
            onPress={() => {
              this.clickLikeNComment(true, ' like');
            }}>
            <Image
              style={[
                styles.likeNCommentImage,
                { tintColor: isCommentClick ? '#2E1730' : 'white' },
              ]}
              resizeMode={'contain'}
              source={require('../../../assets/icons/ic_like_icon.png')}
            />
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.likeUnlikeButton,
              {
                borderColor: isCommentClick ? 'white' : 'transparent',
                backgroundColor: isCommentClick ? 'transparent' : 'white',
              },
            ]}
            onPress={() => {
              this.clickLikeNComment(false, 'comment');
            }}>
            <Image
              style={[
                styles.likeNCommentImage,
                { tintColor: isCommentClick ? 'white' : '#2E1730' },
              ]}
              resizeMode={'contain'}
              source={require('../../../assets/icons/ic_post_comment.png')}
            />
          </TouchableOpacity>
          <View style={styles.flexView} />
          {isDeleteComment && userId === selectedUserId && (
            <TouchableOpacity
              style={[
                styles.likeUnlikeButton,
                { borderColor: 'white', backgroundColor: 'transparent' },
              ]}
              onPress={() => {
                this.deletePostComment();
              }}>
              <Image
                style={[styles.likeNCommentImage, { tintColor: 'white' }]}
                resizeMode={'contain'}
                source={require('../../../assets/icons/ic_delete.png')}
              />
            </TouchableOpacity>
          )}
          {isDeleteComment && (
            <TouchableOpacity
              style={[
                styles.headerReportButton,
                { borderColor: 'white', backgroundColor: 'transparent' },
              ]}
              onPress={() => {
                this.setState({
                  isRepostDialog: true,
                  // showPopover: false,
                });
              }}>
              <Image
                style={[
                  styles.likeNReportImage,
                  { tintColor: 'white', marginTop: 8 },
                ]}
                resizeMode={'contain'}
                source={require('../../../assets/icons/ic_post_report.png')}
              />
            </TouchableOpacity>
          )}
        </View>
        <View style={styles.userRegisterCardView}>
          {selectedDescription !== '' && (
            <View style={styles.headerDescriptionTitleView}>
              <Image
                style={styles.headerDescUserPicImage}
                resizeMode={'contain'}
                source={
                  selectedProfilePic === ''
                    ? require('../../../assets/icons/ic_profile_pic.png')
                    : { uri: selectedProfilePic }
                }
              />
              <View style={{ marginLeft: 10 }}>
                <Text
                  style={styles.selectedUserNameText}
                  numberOfLines={1}
                  ellipsizeMode="tail"
                  allowFontScaling={false}>
                  {selectedUserName}
                </Text>
                <Text
                  style={styles.selectedDescriptionText}
                  allowFontScaling={false}>
                  {selectedDescription}
                </Text>
              </View>
            </View>
          )}
          {selectedDescription !== '' && (
            <View style={styles.headerViewLineView} />
          )}
          {isCommentClick ? (
            <FlatList
              data={userLikeList}
              renderItem={this.renderFollower}
              windowSize={10}
              removeClippedSubviews={true}
              maxToRenderPerBatch={10}
              updateCellsBatchingPeriod={100}
              // keyExtractor={(item) => `${item.postCommentId}`}
              style={styles.flatlistStyle}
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
          ) : (
            <FlatList
              data={discussionChatResponseList}
              renderItem={this.renderComment}
              windowSize={10}
              removeClippedSubviews={true}
              maxToRenderPerBatch={10}
              updateCellsBatchingPeriod={100}
              // keyExtractor={(item) => `${item.postCommentId}`}
              style={styles.flatlistStyle}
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
          {/* <View style={styles.buttonFlexView} /> */}
          {!isCommentClick && (
            <View style={styles.userRegisterView}>
              <TextInput
                ref={ref => (this.ref = ref)}
                placeholder={placeholderTitle}
                value={replaySubCommaintText}
                keyboardType="default"
                autoFocus={false}
                // fontFamily="Nunito-Regular"
                fontFamily="Nunito Sans"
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
                style={styles.discussionDetailReplyButton1}
                onPress={() => {
                  this.userNewReplay('comment');
                }}>
                <Image
                  style={styles.sendMessageImage}
                  source={require('../../../assets/icons/ic_sent_message.png')}
                  resizeMode={'contain'}
                />
              </TouchableOpacity>
            </View>
          )}
        </View>
        {isRemoveBuddies && (
          <View style={styles.dailogContainer}>
            <Provider>
              <Portal>
                <Dialog
                  onDismiss={() => {
                    this.closeRemoveBuddyDailog();
                  }}
                  visible={true}
                  style={{ backgroundColor: 'white' }}>
                  <Dialog.Title
                    style={styles.dailogTitle}
                    allowFontScaling={false}>
                    Remove Buddy
                  </Dialog.Title>
                  <Dialog.Content>
                    <ImageBackground
                      style={styles.dailogImageBackground}
                      source={require('../../../assets/icons/ic_dailog_bg.png')}>
                      <Text
                        style={styles.dailogTextMessageTitle}
                        allowFontScaling={false}>
                        Are you sure you want to remove{' '}
                        <Text
                          style={styles.dailogNameMessageTitle}
                          allowFontScaling={false}>
                          {selectedUserName}
                        </Text>{' '}
                        as your buddy?
                      </Text>
                      <View style={{ flexDirection: 'row' }}>
                        <TouchableOpacity
                          style={styles.loginButton}
                          onPress={() => {
                            this.followUnFollowUser(
                              selectedUserId,
                              selectedUserName,
                              selectedUserFollow,
                            );
                          }}>
                          <Text
                            style={styles.avtarButtonText}
                            allowFontScaling={false}>
                            confirm
                          </Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                          style={styles.loginButton}
                          onPress={() => {
                            this.closeRemoveBuddyDailog();
                          }}>
                          <Text
                            style={styles.avtarButtonText}
                            allowFontScaling={false}>
                            no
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
        {/* <ScrollView showsVerticalScrollIndicator={false}> */}

        {/* </ScrollView> */}
      </SafeAreaView>
    );
  }
}
