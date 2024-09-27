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
  RefreshControl,
  SafeAreaView,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import Moment from 'moment';
import { Paragraph, Dialog, Portal, Provider } from 'react-native-paper';
import Carousel, { Pagination } from 'react-native-snap-carousel';
import SwipeUpDownModal from 'react-native-swipe-modal-up-down';
import ImageZoom from 'react-native-image-pan-zoom';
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

export default class CommunityCatoegoryList extends React.Component {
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
      notificationList: [],
      notificationCount: 0,
      categoryDataList: [],
      categoryIndex: 0,
      trandingCategoryList: [],
      refreshing: false,
    };
    this.back_Button_Press = this.back_Button_Press.bind(this);
  }

  componentDidMount() {
    try {
      ScreenAnalytics('CommunityCategoryList');

      BackHandler.addEventListener('hardwareBackPress', this.back_Button_Press);
      AsyncStorage.getItem('accessToken').then(session => {
        this.setState({
          sessionId: session,
          showAlert: true,
        });
        if (session !== null) {
          this.getUserProfile(session);
          this.getTopTrendingCategoryForHomepage(session);
        } else {
          this.getTopTrendingCategoryForHomepage(session);
          // this.getAllPostList_For_Guest(true)
        }
      });
    } catch (e) {}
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

  getTopTrendingCategoryForHomepage(session) {
    // this.showAlert();
    axios
      .get(`${common.getURL()}sayhey/getTopTrendingCategoryForHomepage`, {
        headers: {
          'content-type': 'application/json',
          // "Authorization": `Bearer ${session}`,
        },
      })
      .then(res => {
        if (res.data.success === true) {
          let trandingCategoryList = [];
          // res.data.data.forEach(item => {
          for (let i = 0; i < 3; i++) {
            trandingCategoryList.push({
              categoryCount: res.data.data[i].categoryCount,
              categoryDesc: res.data.data[i].categoryDesc,
              categoryId: res.data.data[i].categoryId,
              categoryImage: res.data.data[i].categoryImage,
              categoryName: res.data.data[i].categoryName,
              commentCount: res.data.data[i].commentCount,
              createdDateTime: res.data.data[i].createdDateTime,
            });
          }
          // })
          this.setState({
            trandingCategoryList: trandingCategoryList,
          });
          this.getCategoryList(session);
        }
      })
      .catch(err => {
        this.getCategoryList(session);
        // setTimeout(() => { this.hideAlert(); }, 1000);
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
          res.data.data.forEach((items, index) => {
            // if (!this.state.trandingCategoryList.some(o => o.categoryId === items.categoryId)) {
            categoryDataList.push({
              categoryDesc: items.categoryDesc,
              categoryId: items.categoryId,
              categoryImage: items.categoryImage,
              categoryName: items.categoryName,
              lastUpdatedDateTime: items.lastUpdatedDateTime,
              status: items.status,
              commentCount: items.commentCount,
              tags: items.tags,
              isSelected: false,
            });
            // }
          });
          this.setState({
            categoryDataList: categoryDataList,
            showAlert: false,
          });
        }
      })
      .catch(err => {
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

  _onRefresh = () => {
    this.setState({ isFetching: true }, () => {
      // this.getPostForDashboard(this.state.sessionId, false);
      this.getTopTrendingCategoryForHomepage(this.state.sessionId);
    });
  };

  renderTopCategory = ({ item, index }) => (
    <TouchableOpacity
      style={{
        flexDirection: 'column',
        flex: 1,
        justifyContent: 'center',
        alignSelf: 'center',
        alignItems: 'center',
        alignContent: 'center',
      }}
      activeOpacity={0.8}
      onPress={() => {
        this.props.navigation.navigate('CommunityList', {
          isClickOption: false,
          categoryId: item.categoryId,
          categoryName: item.categoryName,
          categoryImage: item.categoryImage,
          categoryDesc: item.categoryDesc,
        });
      }}>
      <Image
        source={{ uri: item.categoryImage }}
        style={styles.trendCategoryListImage}
        resizeMode="contain"
      />
      <Text style={styles.trendCategoryTitleText} allowFontScaling={false}>
        {item.categoryName}
      </Text>
    </TouchableOpacity>
  );

  renderCategory = ({ item, index }) => (
    <TouchableOpacity
      activeOpacity={0.8}
      style={[styles.categoryListButton]}
      onPress={() => {
        this.props.navigation.navigate('CommunityList', {
          isClickOption: false,
          categoryId: item.categoryId,
          categoryName: item.categoryName,
          categoryImage: item.categoryImage,
          categoryDesc: item.categoryDesc,
        });
      }}>
      <Image
        source={{ uri: item.categoryImage }}
        style={styles.categoryListImage}
        resizeMode="contain"
      />
      <View style={[styles.flexView, { marginTop: 10 }]}>
        <Text style={[styles.categoryListTitleText]} allowFontScaling={false}>
          {item.categoryName}
        </Text>
        <Text
          style={[styles.categoryListDescriptionText]}
          numberOfLines={2}
          allowFontScaling={false}>
          {item.categoryDesc}
        </Text>
        <View style={{ flexDirection: 'row', marginTop: 10, marginBottom: 15 }}>
          <Text
            style={[
              styles.conversationsCountText,
              { color: item.commentCount !== 0 ? '#303030' : '#3185FC' },
            ]}
            allowFontScaling={false}>
            {item.commentCount !== 0
              ? item.commentCount + ' Conversations'
              : 'Start talking'}{' '}
          </Text>
          <View
            style={{
              flexDirection: 'row',
              alignSelf: 'flex-end',
              marginRight: 15,
            }}>
            <Text
              style={[styles.viewConversationsCountText]}
              allowFontScaling={false}>
              View{' '}
            </Text>
            <Image
              source={require('../../../assets/icons/ic_next_month_icon.png')}
              style={{
                width: 10,
                height: 10,
                marginTop: 2,
                tintColor: '#3185FC',
                alignSelf: 'center',
              }}
              resizeMode="contain"
            />
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );

  render() {
    let {
      sessionId,
      categoryDataList,
      showAlert,
      username,
      notificationCount,
      notificationList,
      profilePhoto,
      trandingCategoryList,
      refreshing,
    } = this.state;
    return (
      <SafeAreaView style={styles.safeAreaViewConainer}>
        <StatusBar backgroundColor={'#2E1730'} />
        <>
          <View style={styles.ViewHeaderContainer}>
            <View style={styles.headerRowView}>
              <Image
                style={styles.logoImage}
                resizeMode="contain"
                source={require('../../../assets/icons/splash_logo.png')}
              />
              <View style={styles.flexView} />
              {/*  <View style={styles.headerRightSideRowView}>
                                {/* {showAlert &&
                                    <ProgressDialog
                                        onDismiss={() => {
                                            this.setState({ showAlert: false, })
                                        }} color={'#fff'} />
                                } //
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
                                    this.props.navigation.navigate('UserProfile');
                                    // sessionId !== null ? this.props.navigation.navigate('ChatUserList') : this.props.navigation.navigate('UserMobileRegister');
                                }}>
                                    <Image style={styles.headerRightSideTalkImage}
                                        resizeMode={Platform.OS === 'ios' ? 'cover' : 'contain'} source={profilePhoto === '' ? require('../../../assets/icons/ic_user_dash_profile.png') : { uri: profilePhoto }} />
                                </TouchableOpacity>
                            </View>*/}
            </View>
          </View>
          <View style={styles.userRegisterCardView}>
            {/* {trandingCategoryList.length !== 0 && <Text style={styles.trendingTopicTitleText} allowFontScaling={false}>TRENDING TOPICS</Text>}
                        {trandingCategoryList.length !== 0 && <FlatList
                            data={trandingCategoryList}
                            renderItem={this.renderTopCategory}
                            keyExtractor={(item) => `${item.categoryId} `}
                            showsVerticalScrollIndicator={false}
                            windowSize={10}
                            numColumns={3}
                            scrollEventThrottle={16}
                            removeClippedSubviews={true}
                            maxToRenderPerBatch={10}
                            updateCellsBatchingPeriod={100}
                            style={[styles.flatListView, { marginBottom: 10, height: width / 2.5 }]} />} */}
            {/* <Text style={styles.trendingTopicTitleText} allowFontScaling={false}>FOR YOU</Text> */}
            <FlatList
              data={categoryDataList}
              renderItem={this.renderCategory}
              keyExtractor={item => `${item.categoryId} `}
              showsVerticalScrollIndicator={false}
              windowSize={10}
              scrollEventThrottle={16}
              removeClippedSubviews={true}
              maxToRenderPerBatch={10}
              ListEmptyComponent={
                <View style={styles.noRecordFound}>
                  <Image
                    style={styles.noRecordNNoIntImageView}
                    source={require('../../../assets/icons/loader.gif')}
                    resizeMode={'contain'}
                  />
                </View>
              }
              refreshControl={
                <RefreshControl
                  refreshing={refreshing}
                  onRefresh={this._onRefresh}
                />
              }
              updateCellsBatchingPeriod={100}
              style={[
                styles.flatListView,
                {
                  marginTop: 20,
                  marginBottom: Platform.OS === 'ios' ? 50 : 10,
                },
              ]}
            />
          </View>
        </>
        <Footer
          imageSource={profilePhoto}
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
      </SafeAreaView>
    );
  }
}
