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
  ScrollView,
  Alert,
  Share,
  BackHandler,
  Modal,
  ToastAndroid,
  AlertIOS,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Dialog, Portal, Provider } from 'react-native-paper';
import SwipeUpDownModal from 'react-native-swipe-modal-up-down';
import ImageZoom from 'react-native-image-pan-zoom';
import axios from 'axios';
import Carousel, { Pagination } from 'react-native-snap-carousel';
import ScreenAnalytics from '../../data/ScreenAnalytics';
import common from '../../data/common';
import ProgressDialog from '../../component/progress_dialog';
import styles from './style';
import SelectedAvView from '../../component/SelectedAvView';
import DataDeleteDailog from '../../component/data_delete_dailog';
import AvView from '../../component/AvView';

const { width, height } = Dimensions.get('window');

export default class UserSavedPost extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      showAlert: false,
      sessionId: '',
      isSelectType: 'gallery',
      postList: [],
      postImageList: [],
      postVideoList: [],
      userId: 1,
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
      isViewFullImages: false,
      isViewFullVideo: false,
      isDeletePost: false,
      selectedImages: [],
      isUserPostDeletePopover: false,
      lastTap: '',
      selectedActiveSlide: 0,
      selectedPostLikeCount: '',
      selectedPostCommentCount: '',
      selecedPostId: 0,
      selectedPostLike: 0,
      selectedDescription: '',
      selectedHashTags: '',
      selectedVideoName: '',
      selectedVideoThumbnail: '',
    };
    this.back_Button_Press = this.back_Button_Press.bind(this);
  }

  componentDidMount() {
    ScreenAnalytics('UserSavedPost');

    BackHandler.addEventListener('hardwareBackPress', this.back_Button_Press);
    AsyncStorage.getItem('accessToken').then(session => {
      AsyncStorage.getItem('username').then(username => {
        this.setState({
          sessionId: session,
          username: username,
        });
        this.getSavedPostList(session, true);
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

  getSavedPostList(session, isShowAlert) {
    {
      isShowAlert && this.showAlert();
    }
    axios
      .get(`${common.getURL()}sayhey/getSavedPostList`, {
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
              });
            }
            // if (item.imageRequestList != null) {
            //     if (item.imageRequestList.length !== 0) {
            //         imageList.push(item)
            //     }
            // }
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
            isDeletePost: false,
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

  closeUserPopover() {
    this.setState({
      isUserPostDeletePopover: false,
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

  closeDeleteDailog() {
    this.setState({
      isDeletePost: false,
    });
  }

  openDeleteDailg(postId) {
    this.setState({
      selecedPostId: postId,
      isDeletePost: true,
      isUserPostDeletePopover: false,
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
      selectedStatus: item.status,
    });
  }

  deletePostByPostId(postId) {
    // this.showAlert();
    axios
      .delete(`${common.getURL()}sayhey/deleteSavedPost/${postId}`, {
        headers: {
          'content-type': 'application/json',
          Authorization: `Bearer ${this.state.sessionId}`,
        },
      })
      .then(res => {
        if (res.data.success === true) {
          this.getSavedPostList(this.state.sessionId, false);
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
      keyExtractor={item => `${item.imageName}`}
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
    index === 0 && (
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
          <View style={styles.flexViewer} />
          <TouchableOpacity
            style={styles.postDeleteButton}
            activeOpacity={0.7}
            onPress={() => {
              this.openDeleteDailg(items.postId);
            }}>
            <Image
              style={styles.postedDeleteImageTag}
              source={require('../../../assets/icons/ic_delete.png')}
            />
          </TouchableOpacity>
        </ImageBackground>
      </TouchableOpacity>
    );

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
        <View style={styles.flexViewer} />
        <View style={styles.videoListRowView}>
          <Image
            style={styles.videoPlayImage}
            resizeMode={'contain'}
            source={require('../../../assets/icons/ic_profile_video.png')}
          />
          <Text style={styles.videoViewCountText}>0</Text>
          <TouchableOpacity
            style={styles.postDeleteButton}
            activeOpacity={0.7}
            onPress={() => {
              this.openDeleteDailg(item.postId);
            }}>
            <Image
              style={styles.postedDeleteImageTag}
              source={require('../../../assets/icons/ic_delete.png')}
            />
          </TouchableOpacity>
        </View>
      </ImageBackground>
    </TouchableOpacity>
  );

  notifyMessage(msg) {
    if (Platform.OS === 'android') {
      ToastAndroid.show(msg, ToastAndroid.LONG, ToastAndroid.BOTTOM);
    } else {
      // AlertIOS.alert(msg);
    }
  }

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
          this.getSavedPostList(this.state.sessionId, false);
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

  renderPostDescription = ({ item, index }) => (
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
        <Text style={styles.userDescText} allowFontScaling={false}>
          {item.username}
        </Text>
        <TouchableOpacity
          onPress={() => {
            this.setState({
              isUserPostDeletePopover: true,
              selecedPostId: item.postId,
            });
          }}>
          <Image
            style={styles.userPostMenuOptionImage}
            resizeMode={'contain'}
            source={require('../../../assets/icons/ic_post_menu_option.png')}
          />
        </TouchableOpacity>
      </View>
      <Text
        style={styles.userDescTextTitle}
        numberOfLines={3}
        ellipsizeMode="tail"
        allowFontScaling={false}>
        {item.description}
      </Text>
      <Text style={styles.hashTagsTextTitle} allowFontScaling={false}>
        {item.hashtag !== '' &&
          '#' + item.hashtag.toString().replace(/,/g, ', #')}
      </Text>
      <View style={styles.postDescListRowView1}>
        <Image
          style={styles.userPostLikeImage}
          resizeMode={'contain'}
          source={require('../../../assets/icons/ic_like_icon.png')}
        />
        <Text style={styles.userLikeCountText} allowFontScaling={false}>
          {item.postLikeCount}
        </Text>
        <Text style={styles.userCommentCountText} allowFontScaling={false}>
          {item.postCommentCount}
        </Text>
        <Text style={styles.userCommentTitle} allowFontScaling={false}>
          Comments
        </Text>
      </View>
      <View
        style={{
          borderColor: '#EAEAEA',
          elevation: 0,
          borderWidth: 1,
          width: width,
          marginBottom: 5,
          marginTop: 15,
          height: 1,
        }}
      />
      <View style={styles.postCommentRowView}>
        <TouchableOpacity
          style={{ flex: 1, alignContent: 'center', alignSelf: 'center' }}
          onPress={() => {
            this.LikeUnLikePost(item.postId, item.postLike);
          }}>
          <Image
            style={styles.userPostLikeImage1}
            resizeMode={'contain'}
            source={
              item.postLike === false
                ? require('../../../assets/icons/ic_like_icon.png')
                : require('../../../assets/icons/ic_select_like.png')
            }
          />
          <Text style={styles.userLikeTitle} allowFontScaling={false}>
            Like
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={{ flex: 1, alignContent: 'center', alignSelf: 'center' }}
          onPress={() => {
            this.props.navigation.navigate('Comments', {
              postId: item.postId,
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
          style={{ flex: 1, alignContent: 'center', alignSelf: 'center' }}
          onPress={() => {
            this.onShare(
              item.description,
              item.videoName,
              item.imageRequestList,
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
      descriptionPostData,
      isViewFullImages,
      selecedPostId,
      selectedPostLike,
      selectedImages,
      selectedActiveSlide,
      selectedDescription,
      selectedHashTags,
      selectedPostLikeCount,
      selectedPostCommentCount,
      selectedVideoName,
      isViewFullVideo,
      selectedVideoThumbnail,
      isDeletePost,
      isUserPostDeletePopover,
    } = this.state;
    return (
      <SafeAreaView style={styles.safeAreaViewConainer}>
        <StatusBar backgroundColor={'#2E1730'} />
        <View style={styles.ViewHeaderContainer}>
          <TouchableOpacity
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
            style={styles.HeaderTitleTextTag}
            numberOfLines={1}
            ellipsizeMode="tail"
            allowFontScaling={false}>
            Saved
          </Text>
        </View>
        <View style={styles.savedRegisterCardView}>
          <FlatList
            data={postImageList}
            renderItem={this.renderPostImageList}
            windowSize={10}
            removeClippedSubviews={true}
            maxToRenderPerBatch={10}
            updateCellsBatchingPeriod={100}
            numColumns={3}
            style={{
              marginRight: 5,
              marginTop: 20,
              marginBottom: 5,
            }}
            showsVerticalScrollIndicator={false}
            ListEmptyComponent={
              <View style={styles.noRecordFound}>
                <Image
                  style={styles.noRecordNNoIntImageView}
                  source={require('../../../assets/icons/ic_norecord_found.png')}
                  resizeMode={'contain'}
                />
              </View>
            }
          />
          {showAlert && (
            <ProgressDialog
              onDismiss={() => {
                this.setState({ showAlert: false });
              }}
              color={'#2E1730'}
            />
          )}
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
                        style={styles.backImageTag}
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
                      style={styles.backImageTag}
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
        {isDeletePost && (
          <View style={styles.dailogContainer}>
            <DataDeleteDailog
              onDismiss={() => {
                this.closeDeleteDailog();
              }}
              titleMsg={'Warning'}
              imagePath={require('../../../assets/icons/ic_cancel.gif')}
              responseMessage={'Do you want to delete saved post?'}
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
          modalVisible={isUserPostDeletePopover}
          onRequestClose={() => {
            this.closeUserPopover();
          }}
          ContentModal={
            <TouchableOpacity
              activeOpacity={0.7}
              style={styles.containerContent}
              onPress={() => {
                this.closeUserPopover();
              }}>
              <View style={styles.flexViewer} />
              <View style={styles.flexViewer} />
              <TouchableOpacity
                activeOpacity={1}
                style={styles.containerHeader}>
                <View style={styles.downLineView} />
                <TouchableOpacity
                  style={styles.downRowView}
                  onPress={() => {
                    this.openDeleteDailg(selecedPostId);
                  }}>
                  <Image
                    style={styles.downGlogImage}
                    resizeMode={'contain'}
                    source={require('../../../assets/icons/ic_delete.png')}
                  />
                  <View style={styles.downAnyoneView}>
                    <Text style={styles.anyoneTitle} allowFontScaling={false}>
                      {'Delete'}
                    </Text>
                  </View>
                </TouchableOpacity>
              </TouchableOpacity>
            </TouchableOpacity>
          }
          ContentModalStyle={styles.Modal}
          onClose={() => {
            this.closeUserPopover();
          }}
        />
      </SafeAreaView>
    );
  }
}
