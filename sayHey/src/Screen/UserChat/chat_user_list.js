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
  TextInput,
  ToastAndroid,
  AlertIOS,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import SwipeUpDownModal from 'react-native-swipe-modal-up-down';
import axios from 'axios';
import Moment from 'moment';
import ScreenAnalytics from '../../data/ScreenAnalytics';
import common from '../../data/common';
import ProgressDialog from '../../component/progress_dialog';
import styles from './style';
import Header from '../../component/header';
import NoRecordFound from '../../component/no_record_found';
const { width, height } = Dimensions.get('window');

export default class ChatUserList extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      showAlert: false,
      userName: '',
      userId: 0,
      sessionId: '',
      isSelectType: 'Follower',
      followerList: [],
      filteredFollowerList: [],
      followingList: [],
      filterdFollowingList: [],
      shortBy: '',
      followerCount: 0,
      followingCount: 0,
      searchText: '',
      isShortDailog: false,
      isShortSelected: 0,
      selfUserId: 0,
    };
  }

  componentDidMount() {
    ScreenAnalytics('ChatUserList');

    AsyncStorage.getItem('accessToken').then(session => {
      AsyncStorage.getItem('userId').then(userId => {
        this.setState({
          sessionId: session,
          userId: userId,
          // userId: this.props.route.params.userId,
          // userName: this.props.route.params.userName,
          // isSelectType: this.props.route.params.isSelectType,
          // isSelectType: this.props.route.params.isSelectType,
          selfUserId: parseInt(userId),
        });
        this.getFollowerList(session, userId);
        // this.getFollowingList(session, this.props.route.params.userId);
      });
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

  closeShortDailog() {
    this.setState({
      isShortDailog: false,
    });
  }

  notifyMessage(msg) {
    if (Platform.OS === 'android') {
      ToastAndroid.show(msg, ToastAndroid.LONG, ToastAndroid.BOTTOM);
    } else {
      // AlertIOS.alert(msg);
    }
  }

  getFollowerList(session, userId) {
    axios
      .get(`${common.getURL()}sayhey/getFollowersList/${userId}`, {
        headers: {
          'content-type': 'application/json',
          Authorization: `Bearer ${session}`,
        },
      })
      .then(res => {
        if (res.data.success === true) {
          this.setState({
            followerList: res.data.data,
            filteredFollowerList: res.data.data,
            showAlert: false,
            followerCount: res.data.data.length,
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

  getFollowingList(session, userId) {
    this.showAlert();
    axios
      .get(`${common.getURL()}sayhey/getFollowingList/${userId}`, {
        headers: {
          'content-type': 'application/json',
          Authorization: `Bearer ${session}`,
        },
      })
      .then(res => {
        if (res.data.success === true) {
          this.setState({
            followingList: res.data.data,
            showAlert: false,
            followingCount: res.data.data.length,
            filterdFollowingList: res.data.data,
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
          this.getFollowerList(
            this.state.sessionId,
            this.props.route.params.userId,
          );
          this.getFollowingList(
            this.state.sessionId,
            this.props.route.params.userId,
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

  renderFollower = ({ item, index }) => {
    return (
      <View style={styles.followFollowingListColumnView}>
        <TouchableOpacity
          style={styles.postDescListRowView}
          onPress={() => {
            this.props.navigation.navigate('Chat', {
              mobileNo: item.mobileNo,
              selectedUserName: item.username,
              selectedProfilePhoto: item.profilePhoto,
            });
          }}>
          {/* <TouchableOpacity style={{
                        flex: 1,
                        alignSelf: 'center',
                        alignContent: 'center',
                        justifyContent: 'flex-start',
                        alignItems: 'center', flexDirection: 'row'
                    }} onPress={() => {
                        this.state.userId === item.userId ? this.props.navigation.navigate('UserProfile') : this.props.navigation.navigate('OtherUserProfile', {
                            userId: item.userId,
                            userFollow: 1
                        });
                    }}> */}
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
            {/* <Text style={styles.userDescText} allowFontScaling={false}>{item.fullName}</Text> */}
            <Text style={styles.userSubTitleText} allowFontScaling={false}>
              {item.username}
            </Text>
          </View>
          {/* </TouchableOpacity> */}
          {/* <TouchableOpacity onPress={() => { */}
          {/* // this.followUnFollowUser(item.userId, item.isFollowing) */}
          {/* // }}> */}
          {/* <TouchableOpacity style={{
                        width: width / 5, height: 30,
                        alignContent: 'center',
                        alignItems: 'center',
                        justifyContent: 'center',
                        marginRight: 20,
                    }} onPress={() => {
                        // this.followUnFollowUser(item.userId, item.username, item.selfFollow)
                    }}>
                        <Text style={styles.userFollowText} allowFontScaling={false}>{item.selfFollow === 1 ? "unfollow" : 'follow'}</Text>
                    </TouchableOpacity> */}
          {/* </TouchableOpacity> */}
        </TouchableOpacity>
        <View
          style={{
            height: 1,
            elevation: 0,
            marginTop: 15,
            width: width - 20,
            alignSelf: 'center',
            backgroundColor: '#E5E7EB',
          }}
        />
      </View>
    );
  };

  // renderFollowing = ({ item, index }) => (
  //     <View style={styles.followFollowingListColumnView}>
  //         <View style={styles.followListRowView} >
  //             <TouchableOpacity style={{
  //                 flex: 1,
  //                 alignSelf: 'center',
  //                 alignContent: 'center',
  //                 justifyContent: 'flex-start',
  //                 alignItems: 'center', flexDirection: 'row'
  //             }} onPress={() => {
  //                 this.state.userId === item.userId ? this.props.navigation.navigate('UserProfile') : this.props.navigation.navigate('OtherUserProfile', {
  //                     userId: item.userId,
  //                     userFollow: 1
  //                 });
  //             }}>
  //                 <ImageBackground style={styles.postUserDescImageBg}>
  //                     <Image style={styles.userPostDescProfilePic}
  //                         resizeMode={'contain'} source={item.profilePhoto === '' ? require('../../../assets/icons/ic_profile_pic.png') : { uri: item.profilePhoto }} />
  //                 </ImageBackground>
  //                 <View style={{ flex: 1 }}>
  //                     {/* <Text style={styles.followUnfollowText} allowFontScaling={false}>{item.fullName}</Text> */}
  //                     <Text style={styles.userSubTitleText} allowFontScaling={false}>{item.username}</Text>
  //                 </View>
  //             </TouchableOpacity>
  //             {/* <TouchableOpacity onPress={() => {
  //                 // this.followUnFollowUser(item.userId, item.isFollowing)
  //             }}> */}
  //             <TouchableOpacity style={{
  //                 width: width / 5,
  //                 height: 30,
  //                 alignContent: 'center',
  //                 alignItems: 'center',
  //                 justifyContent: 'center',
  //                 marginRight: 10,
  //             }} onPress={() => {
  //                 this.followUnFollowUser(item.userId, item.username, item.selfFollow)
  //             }}>
  //                 <Text style={styles.userFollowText} allowFontScaling={false}>{item.selfFollow === 1 ? "unfollow" : 'follow'}</Text>
  //             </TouchableOpacity>
  //             {/* <TouchableOpacity style={{
  //                 height: 40, alignContent: 'center',
  //                 alignItems: 'center',
  //                 alignSelf: 'center',
  //                 justifyContent: 'center',
  //             }}>
  //                 <Image style={styles.userPostMenuOptionImage} resizeMode={'contain'} source={require('../../../assets/icons/ic_post_menu_option.png')} />
  //             </TouchableOpacity> */}
  //             {/* </TouchableOpacity> */}
  //         </View>
  //     </View >
  // );

  shoredData(type) {
    if (type === 'default') {
      this.setState({
        filterdFollowingList: this.state.filterdFollowingList.sort(function (
          a,
          b,
        ) {
          return a.userId - b.userId;
        }),
        isShortSelected: 0,
        isShortDailog: false,
      });
    } else if (type === 'latest') {
      this.setState({
        filterdFollowingList: this.state.filterdFollowingList.sort(function (
          a,
          b,
        ) {
          return b.userId - a.userId;
        }),
        isShortSelected: 1,
        isShortDailog: false,
      });
    } else if (type === 'earliest') {
      this.setState({
        filterdFollowingList: this.state.filterdFollowingList.sort(function (
          a,
          b,
        ) {
          return a.userId - b.userId;
        }),
        isShortSelected: 2,
        isShortDailog: false,
      });
    }
  }

  searchFilterFunction = text => {
    // Check if searched text is not blank
    if (text) {
      // Inserted text is not blank
      // Filter the masterDataSource
      // Update FilteredDataSource
      const newData = this.state.followingList.filter(function (item) {
        const itemData =
          item.fullName || item.username
            ? item.fullName.toUpperCase() || item.username.toUpperCase()
            : ''.toUpperCase();
        const textData = text.toUpperCase();
        return itemData.indexOf(textData) > -1;
      });
      this.setState({
        filterdFollowingList: newData,
        searchText: text,
      });
    } else {
      // Inserted text is blank
      // Update FilteredDataSource with masterDataSource
      this.setState({
        filterdFollowingList: this.state.followingList,
        searchText: text,
      });
      //   setFilteredDataSource(masterDataSource);
      //   setSearch(text);
    }
  };

  render() {
    const {
      showAlert,
      isSelectType,
      userName,
      followerList,
      filteredFollowerList,
      followingList,
      filterdFollowingList,
      shortBy,
      followerCount,
      followingCount,
      searchText,
      isShortDailog,
      isShortSelected,
    } = this.state;
    return (
      <SafeAreaView style={styles.safeAreaViewConainer}>
        <StatusBar backgroundColor={'#3229BF'} hidden />
        <View style={styles.headerViewContainer}>
          <TouchableOpacity
            onPress={() => {
              this.props.navigation.goBack(null);
            }}>
            <Image
              style={styles.closeImage}
              source={require('../../../assets/icons/ic_arrow_left.png')}
              resizeMode={'contain'}
            />
          </TouchableOpacity>
          <Text
            style={styles.issueTitelText}
            numberOfLines={1}
            ellipsizeMode="tail"
            allowFontScaling={false}>
            Message
          </Text>
        </View>
        <View style={styles.userRegisterCardView}>
          {/* <View style={styles.followFollowingMenuView}>
                        <View style={styles.userProfileSubMenuColumnView}>
                            <TouchableOpacity style={{ flex: 1, justifyContent: 'center' }} onPress={() => {
                                this.setState({
                                    isSelectType: 'Follower'
                                })
                            }}>
                                <Text style={{
                                    fontFamily: 'Nunito-SemiBold', fontSize: 14,
                                    alignContent: 'center', textAlign: 'center', alignItems: 'center', alignSelf: 'center', lineHeight: 16, color: isSelectType === 'Follower' ? 'black' : '#636466'
                                }}>{followerCount} followers</Text>
                            </TouchableOpacity>
                            {isSelectType === 'Follower' ? <View style={styles.userProfileSubMenuSelecedIndicat} /> : <View style={styles.userProfileSubMenuUnSelecedIndicat} />}
                        </View>
                        <View style={styles.userProfileSubMenuColumnView}>
                            <TouchableOpacity style={{ flex: 1, justifyContent: 'center' }} onPress={() => {
                                this.setState({
                                    isSelectType: 'Following'
                                })
                            }}>
                                <Text style={{ fontFamily: 'Nunito-SemiBold', fontSize: 14, lineHeight: 16, color: isSelectType === 'Following' ? 'black' : '#636466' }}>{followingCount} following</Text>
                            </TouchableOpacity>
                            {isSelectType === 'Following' ? <View style={styles.userProfileSubMenuSelecedIndicat} /> : <View style={styles.userProfileSubMenuUnSelecedIndicat} />}
                        </View>
                    </View> */}
          {/* {isSelectType === 'Follower' ? */}
          <FlatList
            data={filteredFollowerList}
            renderItem={this.renderFollower}
            windowSize={10}
            removeClippedSubviews={true}
            maxToRenderPerBatch={10}
            updateCellsBatchingPeriod={100}
            keyExtractor={item => `${item.userId}`}
            ListEmptyComponent={
              <View style={styles.noRecordFound}>
                <Image
                  style={styles.noRecordNNoIntImageView}
                  source={require('../../../assets/icons/ic_norecord_found.png')}
                  resizeMode={'contain'}
                />
              </View>
            }
            style={{
              marginTop: 10,
              marginLeft: 10,
              marginRight: 10,
              marginBottom: 90,
            }}
            // ListHeaderComponent={filteredFollowerList.length > 0 && <Text style={{ fontFamily: 'Nunito-SemiBold', fontSize: 14, marginLeft: 20, marginTop: 15, marginBottom: 15 }}>All followers</Text>}
            showsVerticalScrollIndicator={false}
          />
          {/* : null} */}
          {/* {isSelectType === 'Following' ? <FlatList
                        data={filterdFollowingList}
                        windowSize={10}
                        removeClippedSubviews={true}
                        maxToRenderPerBatch={10}
                        updateCellsBatchingPeriod={100}
                        renderItem={this.renderFollowing}
                        keyExtractor={(item) => `${item.userId}`}
                        style={{
                            margin: 10,
                        }}
                        ListEmptyComponent={<View style={styles.noRecordFound}>
                            <Image style={styles.noRecordNNoIntImageView} source={require('../../../assets/icons/ic_norecord_found.png')} resizeMode={'contain'} />
                        </View>}
                        ListHeaderComponent={filterdFollowingList.length > 0 && <View style={{ flexDirection: 'row', width: width }}>
                            <Text style={{ flex: 1, fontFamily: 'Nunito-SemiBold', fontSize: 14, marginLeft: 20, marginTop: 15, marginBottom: 15 }}>Sorted by Default</Text>
                            <TouchableOpacity style={{ marginRight: 40, justifyContent: 'center' }} onPress={() => {
                                this.setState({
                                    isShortDailog: true
                                })
                            }}>
                                <Image style={{ width: 20, height: 20, alignContent: 'center' }} resizeMode={'contain'} source={require('../../../assets/icons/ic_follow_filter.png')} />
                            </TouchableOpacity>
                        </View>}
                        showsVerticalScrollIndicator={false} />
                        : null} */}
        </View>
        {showAlert && (
          <ProgressDialog
            onDismiss={() => {
              this.setState({ showAlert: false });
            }}
            color={'#2E1730'}
          />
        )}
        {/* <SwipeUpDownModal
                    modalVisible={isShortDailog}
                    // PressToanimate={true}
                    onRequestClose={() => {
                        this.closeShortDailog();
                    }}
                    ContentModal={
                        <TouchableOpacity activeOpacity={1} style={styles.containerContent} onPress={() => {
                            this.closeShortDailog();
                        }}>
                            <View style={{ flex: 1, }} />
                            //  <View style={{ flex: 1, }} /> 
                            <TouchableOpacity activeOpacity={1} style={styles.containerHeader}>
                                <View style={styles.downLineView} />
                                <Text style={styles.tagDownTitleText} allowFontScaling={false}>Sort by</Text>
                                <View style={styles.tagDownRowView}>
                                    <Text style={styles.tagCategoryTitleText} allowFontScaling={false}>Default</Text>
                                    <TouchableOpacity onPress={() => {
                                        this.shoredData('default');
                                    }}>
                                        <Image style={styles.downRadioImage}
                                            resizeMode={'contain'}
                                            source={isShortSelected === 0 ? require('../../../assets/icons/ic_select_radio.png') : require('../../../assets/icons/ic_unselect_radio.png')} />
                                    </TouchableOpacity>
                                </View>
                                <View style={styles.tagDownRowView}>
                                    <Text style={styles.tagCategoryTitleText} allowFontScaling={false}>Date followed: Latest</Text>
                                    <TouchableOpacity onPress={() => {
                                        this.shoredData('latest');
                                    }}>
                                        <Image style={styles.downRadioImage}
                                            resizeMode={'contain'}
                                            source={isShortSelected === 1 ? require('../../../assets/icons/ic_select_radio.png') : require('../../../assets/icons/ic_unselect_radio.png')} />
                                    </TouchableOpacity>
                                </View>
                                <View style={styles.tagDownRowView1}>
                                    <Text style={styles.tagCategoryTitleText} allowFontScaling={false}>Date followed: Earliest</Text>
                                    <TouchableOpacity onPress={() => {
                                        this.shoredData('earliest');
                                    }}>
                                        <Image style={styles.downRadioImage}
                                            resizeMode={'contain'}
                                            source={isShortSelected === 2 ? require('../../../assets/icons/ic_select_radio.png') : require('../../../assets/icons/ic_unselect_radio.png')} />
                                    </TouchableOpacity>
                                </View>
                            </TouchableOpacity>
                        </TouchableOpacity>
                    }
                    ContentModalStyle={styles.Modal}
                    onClose={() => {
                        this.closeShortDailog();
                    }} /> */}
      </SafeAreaView>
    );
  }
}
