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
  Alert,
  BackHandler,
  ToastAndroid,
  AlertIOS,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import common from '../../data/common';
import ProgressDialog from '../../component/progress_dialog';
import styles from './style';
const { width, height } = Dimensions.get('window');

export default class Notification extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      showAlert: false,
      sessionId: '',
      notificationList: [],
      userId: 0,
    };
    this.back_Button_Press = this.back_Button_Press.bind(this);
  }

  componentDidMount() {
    BackHandler.addEventListener('hardwareBackPress', this.back_Button_Press);
    AsyncStorage.getItem('accessToken').then(session => {
      AsyncStorage.getItem('userId').then(userId => {
        this.setState({
          sessionId: session,
          userId: userId,
          // notificationList: this.props.route.params.notificationList,
        });
        this.getNotificationList(session);
      });
    });
  }

  back_Button_Press = () => {
    this.props.navigation.goBack(null);
    return true;
  };

  componentWillUnmount() {
    BackHandler.removeEventListener(
      'hardwareBackPress',
      this.back_Button_Press,
    );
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
            showAlert: false,
            notificationList: res.data.data,
          });
        }
      })
      .catch(err => {
        setTimeout(() => {
          this.hideAlert();
        }, 1000);
        Alert.alert(
          'Error',
          // err.response.data.message,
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
          this.getNotificationList(this.state.sessionId);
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

  notifyMessage(msg) {
    if (Platform.OS === 'android') {
      ToastAndroid.show(msg, ToastAndroid.LONG, ToastAndroid.BOTTOM);
    } else {
      // AlertIOS.alert(msg);
    }
  }

  removeNotification(userActivityId, removeAll) {
    // this.showAlert();
    const params = {
      userActivityId: userActivityId,
      removeAll: removeAll,
    };
    axios
      .post(`${common.getURL()}sayhey/removeNotification`, params, {
        headers: {
          'content-type': 'application/json',
          Authorization: `Bearer ${this.state.sessionId}`,
        },
      })
      .then(res => {
        if (res.data.success === true) {
          this.getNotificationList(this.state.sessionId);
        }
      })
      .catch(err => {
        setTimeout(() => {
          this.hideAlert();
        }, 1000);
        Alert.alert(
          'Error',
          // err.response.data.message,
          [{ text: 'OK', onPress: () => null }],
          { cancelable: false },
        );
      });
  }

  renderActivityList = ({ item, index }) => (
    <View style={styles.postDescListColumnView}>
      <View style={styles.postDescListRowView1}>
        <View
          style={[
            styles.postDescListRowView,
            { marginBottom: item.byAdmin === 1 ? 10 : 0 },
          ]}>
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
          <View style={{ flex: 1 }}>
            <Text
              style={styles.userDescTextTitle}
              ellipsizeMode="tail"
              allowFontScaling={false}>
              {item.activityDesc}
            </Text>
            {/* <Text style={styles.userDescText1} allowFontScaling={false}>{item.byUsername}</Text> */}
            {/* <View style={styles.rowViewContainer}>
                            <Text style={styles.activityfollowText} allowFontScaling={false}>{item.followersCount > 1 ? item.followersCount + " followers" : ' follower'}</Text>
                            <Text style={styles.activityPostDescText} allowFontScaling={false}>{item.postDesc}</Text>
                        </View> */}
          </View>
        </View>
        {item.byAdmin === false && (
          <View
            style={[
              styles.rowViewContainer,
              {
                marginBottom: 10,
                alignContent: 'flex-start',
                alignItems: 'flex-start',
                alignSelf: 'flex-start',
                marginLeft: 70,
              },
            ]}>
            {/* {parseInt(this.state.userId) !== item.byUserId && <TouchableOpacity style={{
                            // width: width / 5,
                            height: 30,
                            alignContent: 'center',
                            alignItems: 'center',
                            justifyContent: 'center',
                            marginRight: 10,
                            marginBottom: 20
                        }} onPress={() => {
                            this.followUnFollowUser(item.byUserId, item.byUsername, item.selfFollow)
                        }}>
                            <Text style={styles.userFollowText} allowFontScaling={false}>{item.selfFollow === 1 ? "Unfollow" : 'Follow'}</Text>
                        </TouchableOpacity>} */}
            <TouchableOpacity
              style={{
                width: width / 3,
                height: 30,
                alignContent: 'center',
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: 20,
                // marginRight: 10,
                alignSelf: 'flex-start',
                backgroundColor: '#2E1730',
              }}
              activeOpacity={0.8}
              onPress={() => {
                // this.removeNotification(item.userActivityId, false)
                this.state.sessionId !== null
                  ? this.props.navigation.navigate('DiscussionDetail', {
                      className: 'home',
                      postId: item.postId,
                      userId: this.state.userId,
                      selectedUserPic: item.profilePhoto,
                      selectedUserName: item.username,
                      selectedDescription: item.description,
                      postUserId: item.userId,
                      categoryId: item.categoryId,
                      categoryName: item.categoryName,
                      postData: item,
                    })
                  : this.props.navigation.navigate('UserMobileRegister');
              }}>
              {/* <Image style={{ width: 16, height: 16, tintColor: '#8A8A8A' }} resizeMode={'contain'} source={require('../../../assets/icons/ic_post_close.png')} /> */}
              <Text style={styles.userFollowText} allowFontScaling={false}>
                {'Message'}
              </Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </View>
  );

  render() {
    const { showAlert, notificationList } = this.state;
    return (
      <>
        <StatusBar backgroundColor={'#2E1730'} />
        <ImageBackground style={styles.userMobileRegisterImageBg}>
          <View style={styles.ViewHeaderContainer}>
            <TouchableOpacity
              onPress={() => {
                this.back_Button_Press();
              }}>
              <Image
                style={styles.editProfileBackImageTag}
                source={require('../../../assets/icons/ic_arrow_left.png')}
                resizeMode={'contain'}
              />
            </TouchableOpacity>
            <Text
              style={styles.editProfileHeaderTitleTextTag}
              numberOfLines={1}
              ellipsizeMode="tail"
              allowFontScaling={false}>
              Notifications
            </Text>
            {showAlert && (
              <ProgressDialog
                onDismiss={() => {
                  this.setState({ showAlert: false });
                }}
                color={'white'}
              />
            )}
            <TouchableOpacity
              onPress={() => {
                this.removeNotification(0, true);
              }}>
              <Text
                style={styles.cleanAllTitleText}
                numberOfLines={1}
                ellipsizeMode="tail"
                allowFontScaling={false}>
                Clean All
              </Text>
            </TouchableOpacity>
          </View>
          <View
            style={{
              flexDirection: 'column',
              backgroundColor: '#EEEEEE',
              flex: 1,
              // marginTop: 30,
              borderTopLeftRadius: 20,
              borderTopRightRadius: 20,
              paddingBottom: Platform.OS == 'ios' ? '10%' : '2%',
              //height: height,
            }}>
            <FlatList
              data={notificationList}
              showsHorizontalScrollIndicator={false}
              windowSize={10}
              removeClippedSubviews={true}
              maxToRenderPerBatch={10}
              updateCellsBatchingPeriod={100}
              renderItem={this.renderActivityList}
              style={{
                marginRight: 5,
                marginTop: 5,

                alignSelf: 'center',
              }}
              ListEmptyComponent={
                <View style={styles.noRecordFound}>
                  <Image
                    style={styles.noRecordNNoIntImageView}
                    source={require('../../../assets/icons/ic_empty_notification.png')}
                    resizeMode={'contain'}
                  />
                  <Text
                    style={{
                      textAlign: 'center',
                      alignSelf: 'center',
                      justifyContent: 'flex-start',
                      fontSize: 24,
                      marginTop: 40,
                      fontFamily: 'Nunito-Bold',
                      color: 'black',
                      lineHeight: 30,
                    }}>
                    No Notifications Found
                  </Text>
                  <Text
                    style={{
                      textAlign: 'center',
                      alignSelf: 'center',
                      justifyContent: 'flex-start',
                      fontSize: 15,
                      marginTop: 20,
                      lineHeight: 20,
                      fontFamily: 'Nunito-SemiBold',
                      color: 'black',
                    }}>
                    You have currently no notifications. We’ll notify{'\n'}you
                    when something new arrives!
                  </Text>
                  {/* <TouchableOpacity style={styles.loginButton} onPress={() => {
                                    this.props.navigation.goBack(null)
                                }}>
                                    <ImageBackground source={require('../../../assets/icons/ic_button_positve.png')}
                                        style={styles.loginButtonContainer}
                                        resizeMode='cover'>

                                        <Text style={styles.loginButtonText} allowFontScaling={false}>return to home page</Text>
                                    </ImageBackground>
                                </TouchableOpacity> */}
                </View>
              }
              showsVerticalScrollIndicator={false}
            />
          </View>
        </ImageBackground>
      </>
    );
  }
}
