import 'react-native-gesture-handler';
import React from 'react';
import {
  SafeAreaView,
  Platform,
  Text,
  TextInput,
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
import axios from 'axios';
import ImageZoom from 'react-native-image-pan-zoom';
import { Dialog, Portal, Provider } from 'react-native-paper';
import SwipeUpDownModal from 'react-native-swipe-modal-up-down';
import Carousel, { Pagination } from 'react-native-snap-carousel';
import { MaterialIndicator } from 'react-native-indicators';
import ScreenAnalytics from '../../data/ScreenAnalytics';
import SelectedAvView from '../../component/SelectedAvView';
import AvView from '../../component/AvView';
import common from '../../data/common';
import ProgressDialog from '../../component/progress_dialog';
import styles from './style';
const { width, height } = Dimensions.get('window');

export default class SearchPost extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      showAlert: false,
      sessionId: '',
      searchCategory: [],
      isSelectType: 'gallery',
      postList: [],
      postImageList: [],
      postVideoList: [],
      userId: 1,
      username: '',
      descriptionPostData: [],
      isLikeByUser: false,
      searchText: '',
      isSeachTextLenght: false,
      profilePhoto: '',
      isShowCategoryList: false,
      isViewFullImages: false,
      isViewFullVideo: false,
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
    ScreenAnalytics('SearchPost');

    BackHandler.addEventListener('hardwareBackPress', this.back_Button_Press);
    AsyncStorage.getItem('accessToken').then(session => {
      this.setState({
        sessionId: session,
      });
      this.ref.focus();
    });
  }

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
      username: items.username,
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
      username: item.username,
    });
  }

  getSearchPost(session, searchText) {
    // { isShowAlert && this.showAlert() }
    if (searchText.length > 2) {
      this.setState({ searchText: searchText, isSeachTextLenght: true });
      axios
        .get(`${common.getURL()}sayhey/searchPost/${searchText}`, {
          headers: {
            'content-type': 'application/json',
            Authorization: `Bearer ${session}`,
          },
        })
        .then(res => {
          if (res.data.success === true) {
            this.setState({
              searchCategory: res.data.data,
              isSeachTextLenght: false,
              isShowCategoryList: true,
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
    } else {
      this.setState({ searchText: searchText });
    }
  }

  getPostSearchResultByKeyword(session, searchText) {
    this.setState({
      isShowCategoryList: false,
      showAlert: true,
    });
    axios
      .get(
        `${common.getURL()}sayhey/getPostSearchResultByKeyword/${searchText}`,
        {
          headers: {
            'content-type': 'application/json',
            Authorization: `Bearer ${session}`,
          },
        },
      )
      .then(res => {
        if (res.data.success === true) {
          let imageList = [],
            postVideoList = [],
            descriptionPostData = [];
          res.data.data.forEach(item => {
            if (item.videoName !== '') {
              postVideoList.push({
                videoName: item.videoName,
                videoThumbnail: item.videoThumbnail,
                postLikeCount: item.postLikeCount,
                postCommentCount: item.postCommentCount,
                postId: item.postId,
                postLike: item.postLike,
                description: item.description,
                hashtag: item.hashtag,
                username: item.username,
              });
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
            if (item.imageRequestList != null) {
              if (item.imageRequestList.length !== 0) {
                imageList.push(item);
              }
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
            searchText: searchText,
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
          this.getPostSearchResultByKeyword(
            this.state.sessionId,
            this.state.searchText,
          );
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

  renderSeachCategory = ({ item, index }) => (
    <TouchableOpacity
      style={styles.commentReplayRowView}
      onPress={() => {
        this.getPostSearchResultByKeyword(this.state.sessionId, item.hasTag);
      }}>
      <Text style={styles.commentReplayText} allowFontScaling={false}>
        {item.hasTag}{' '}
        <Text style={styles.categoryCountText} allowFontScaling={false}>
          {' '}
          ({item.hasTagCount})
        </Text>
      </Text>
    </TouchableOpacity>
  );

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
    index === 0 && (
      <TouchableOpacity
        style={styles.postedImagesListView}
        onPress={() => {
          this.viewFullImage(imageRequestList, items);
        }}>
        <ImageBackground
          style={styles.postedImagesList}
          resizeMode={'contain'}
          source={{ uri: item.imageName }}>
          {totalCount > 1 && (
            <Image
              style={styles.postedMultiImagesTag}
              resizeMode={'contain'}
              source={require('../../../assets/icons/ic_post_multiimage.png')}
            />
          )}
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
        </View>
      </ImageBackground>
    </TouchableOpacity>
  );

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
        {/* <TouchableOpacity>
                    <Image style={styles.userPostMenuOptionImage}
                        resizeMode={'contain'} source={require('../../../assets/icons/ic_post_menu_option.png')} />
                </TouchableOpacity> */}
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
      userId,
      username,
      searchText,
      isSeachTextLenght,
      descriptionPostData,
      searchCategory,
      isShowCategoryList,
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
    } = this.state;
    return (
      <>
        <StatusBar backgroundColor={'#2E1730'} />
        <View style={{ flex: 1 }}>
          <ImageBackground
            style={styles.userMobileRegisterImageBg}
            resizeMode="stretch"
            source={require('../../../assets/icons/ic_register_header_bg.png')}>
            <View style={styles.userRegisterView}>
              <ImageBackground style={styles.commentReplayImageBg}>
                <Image
                  style={styles.commentReplayProfilePic}
                  resizeMode={'contain'}
                  source={require('../../../assets/icons/ic_search.png')}
                />
              </ImageBackground>
              <TextInput
                ref={ref => (this.ref = ref)}
                placeholder={'Enter text'}
                value={searchText}
                keyboardType="default"
                autoFocus={false}
                fontFamily="Nunito-Regular"
                underlineColor="transparent"
                activeUnderlineColor="#0000000"
                placeholderTextColor="#8A8A8A"
                onChangeText={text =>
                  this.getSearchPost(this.state.sessionId, text)
                }
                style={styles.userMobileRegisterTextInput1}
                allowFontScaling={false}
              />
              {isSeachTextLenght && (
                <View style={{ marginRight: 15 }}>
                  <MaterialIndicator size={20} color="#3229BF" />
                </View>
              )}
            </View>
            <View style={styles.userRegisterCardView}>
              <View style={styles.userProfileSubMenuView}>
                <View style={styles.userProfileSubMenuColumnView}>
                  <TouchableOpacity
                    activeOpacity={0.7}
                    style={styles.userProfileSubMenuButton}
                    onPress={() => {
                      this.setState({
                        isSelectType: 'gallery',
                      });
                    }}>
                    <Image
                      style={styles.userProfileSubMenuImage}
                      resizeMode={'contain'}
                      source={require('../../../assets/icons/ic_profile_gallery.png')}></Image>
                  </TouchableOpacity>
                  {isSelectType === 'gallery' ? (
                    <View style={styles.userProfileSubMenuSelecedIndicat} />
                  ) : (
                    <View style={styles.userProfileSubMenuUnSelecedIndicat} />
                  )}
                </View>
                <View style={styles.userProfileSubMenuColumnView}>
                  <TouchableOpacity
                    activeOpacity={0.7}
                    style={styles.userProfileSubMenuButton}
                    onPress={() => {
                      this.setState({
                        isSelectType: 'video',
                      });
                    }}>
                    <Image
                      style={styles.userProfileSubMenuImage}
                      resizeMode={'contain'}
                      source={require('../../../assets/icons/ic_profile_video.png')}></Image>
                  </TouchableOpacity>
                  {isSelectType === 'video' ? (
                    <View style={styles.userProfileSubMenuSelecedIndicat} />
                  ) : (
                    <View style={styles.userProfileSubMenuUnSelecedIndicat} />
                  )}
                </View>
                <View style={styles.userProfileSubMenuColumnView}>
                  <TouchableOpacity
                    activeOpacity={0.7}
                    style={styles.userProfileSubMenuButton}
                    onPress={() => {
                      this.setState({
                        isSelectType: 'posts',
                      });
                    }}>
                    <Image
                      style={styles.userProfileSubMenuImage}
                      resizeMode={'contain'}
                      source={require('../../../assets/icons/ic_profile_post.png')}></Image>
                  </TouchableOpacity>
                  {isSelectType === 'posts' ? (
                    <View style={styles.userProfileSubMenuSelecedIndicat} />
                  ) : (
                    <View style={styles.userProfileSubMenuUnSelecedIndicat} />
                  )}
                </View>
                {/* <View style={styles.userProfileSubMenuColumnView}>
                                    <TouchableOpacity onPress={() => {
                                        this.setState({
                                            isSelectType: 'postsList'
                                        })
                                    }}>
                                        <Image style={styles.userProfileSubMenuImage} resizeMode={'contain'} source={require('../../../assets/icons/ic_profile_post_list.png')}></Image>
                                    </TouchableOpacity>
                                    {isSelectType === 'postsList' ? <View style={styles.userProfileSubMenuSelecedIndicat} /> : <View style={styles.userProfileSubMenuUnSelecedIndicat} />}
                                </View> */}
              </View>
              {isSelectType === 'gallery' && (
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
                    marginTop: 10,
                    marginBottom: 5,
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
                  style={{
                    // flex: 1,

                    marginRight: 5,
                    marginTop: 10,
                    marginBottom: 5,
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
              {isSelectType === 'posts' && (
                <FlatList
                  data={descriptionPostData}
                  renderItem={this.renderPostDescription}
                  // keyExtractor={(item) => `${item.categoryId}`}
                  windowSize={10}
                  removeClippedSubviews={true}
                  maxToRenderPerBatch={10}
                  updateCellsBatchingPeriod={100}
                  style={{
                    alignContent: 'center',
                    alignSelf: 'center',
                    marginBottom: 150,
                    // height: height - 100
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
          </ImageBackground>
          {isShowCategoryList && (
            <View
              style={{
                backgroundColor: 'rgba(0, 0, 0, 0.2)',
                marginTop: 110,
                position: 'absolute',
                height: height,
              }}>
              <View
                style={{
                  backgroundColor: 'white',
                  width: width,
                  alignContent: 'center',
                  alignSelf: 'center',
                  justifyContent: 'center',
                  borderRadius: 10,
                }}>
                <Text
                  style={{
                    fontFamily: 'Nunito-SemiBold',
                    fontSize: 16,
                    color: 'black',
                    margin: 10,
                  }}
                  allowFontScaling={false}>
                  Trending
                </Text>
                <FlatList
                  data={searchCategory}
                  renderItem={this.renderSeachCategory}
                  keyExtractor={item => `${item.hasTag}`}
                  windowSize={10}
                  removeClippedSubviews={true}
                  maxToRenderPerBatch={10}
                  updateCellsBatchingPeriod={100}
                  numColumns={3}
                  style={{
                    alignContent: 'center',
                    alignSelf: 'center',
                    marginBottom: 50,
                    width: width,
                    marginRight: 15,
                    backgroundColor: 'transparent',
                  }}
                  showsVerticalScrollIndicator={false}
                />
              </View>
            </View>
          )}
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
      </>
    );
  }
}
