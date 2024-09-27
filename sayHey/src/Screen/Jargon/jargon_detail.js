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
  ToastAndroid,
  AlertIOS,
  Modal,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import ScreenAnalytics from '../../data/ScreenAnalytics';
import RenderHtml from 'react-native-render-html';
import common from '../../data/common';
import ProgressDialog from '../../component/progress_dialog';
import styles from './style';
const { width, height } = Dimensions.get('window');

export default class JargonDetail extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      showAlert: false,
      sessionId: '',
      notificationList: [],
      notificationCount: 0,
      jargonListData: [],
      jargonCategoryId: 0,
      jargonTitle: '',
      textShown: -1,
    };
    this.back_Button_Press = this.back_Button_Press.bind(this);
  }

  componentDidMount() {
    ScreenAnalytics('JargonDetail');

    BackHandler.addEventListener('hardwareBackPress', this.back_Button_Press);
    AsyncStorage.getItem('accessToken').then(session => {
      this.setState({
        sessionId: session,
        jargonCategoryId: this.props.route.params.jargonCategoryId,
        jargonTitle: this.props.route.params.jargonTitle,
      });
      this.getJargonListData(session, this.props.route.params.jargonCategoryId);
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
  getNotificationList(session, jargonListData) {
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
            jargonListData: jargonListData,
            showAlert: false,
          });
        }
      })
      .catch(err => {
        // setTimeout(() => { this.hideAlert(); }, 1000);
      });
  }

  getJargonListData(session, jargonCategoryId) {
    this.showAlert();
    axios
      .get(
        `${common.getURL()}sayhey/getJargonListByCategory/${jargonCategoryId}`,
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
            // showAlert: false,
            jargonListData: res.data.data,
            showAlert: false,
          });
        }
      })
      .catch(err => {
        // setTimeout(() => { this.hideAlert(); }, 1000);
      });
  }

  toggleNumberOfLines = index => {
    this.setState({
      textShown: this.state.textShown === index ? -1 : index,
    });
  };

  onShare = async (title, description, image) => {
    try {
      let msg = `${title}\n${description}`;

      const option = {
        title: `sayHey${this.state.jargonTitle}`,
        message: msg
          .replace('<p><strong>', '')
          .replace('</strong>', '\n')
          .replace('<br>', '')
          .replace('</p>', ''),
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

  notifyMessage(msg) {
    if (Platform.OS === 'android') {
      ToastAndroid.show(msg, ToastAndroid.LONG, ToastAndroid.BOTTOM);
    } else {
      // AlertIOS.alert(msg);
    }
  }

  LikeUnLikeJargon(jargonId, jargonCategoryId, jargonLike) {
    this.showAlert();
    const params = {
      jargonId: jargonId,
      like: jargonLike === 1 ? false : true,
    };

    axios
      .post(`${common.getURL()}sayhey/likeUnLikeJargon`, params, {
        headers: {
          'content-type': 'application/json',
          Authorization: `Bearer ${this.state.sessionId}`,
        },
      })
      .then(res => {
        if (res.data.success === true) {
          this.getJargonListData(this.state.sessionId, jargonCategoryId);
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

  renderjargonData = ({ item, index }) => {
    let htmlCode = { html: `${item.description}` };

    return (
      <View
        style={[styles.jargonDetailColumnView]}
        activeOpacity={0.7}
        onPress={() => {}}>
        <View style={styles.flexRowView}>
          {/* <Text style={styles.jargonDetailTitelText} allowFontScaling={false}>{item.title}</Text> */}
          <View style={{ marginLeft: 10, marginRight: 10, flex: 1 }}>
            <RenderHtml
              contentWidth={width}
              style={styles.jargonDescriptionText}
              numberOfLines={this.state.textShown === index ? undefined : 2}
              ellipsizeMode={'tail'}
              allowFontScaling={false}
              defaultTextProps={{ selectable: true }}
              // {this.state.textShown === index && <Text
              //     onPress={() => this.toggleNumberOfLines(index)}
              //     style={styles.seeMoreText}>
              //     {this.state.textShown === index && ' see less'}
              // </Text>}
              source={htmlCode}
            />
          </View>
          {/* <View style={styles.flexView} /> */}
        </View>

        {/* <Text
                    onPress={() => this.toggleNumberOfLines(index)}
                    style={styles.seeMoreText}>
                    {this.state.textShown !== index && 'see more'}
                </Text> */}
        <View style={styles.listLine} />
        <View style={styles.flexRowView}>
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={() => {
              this.state.sessionId !== null
                ? this.LikeUnLikeJargon(
                    item.jargonId,
                    item.jargonCategoryId,
                    item.jargonLike,
                  )
                : this.props.navigation.navigate('UserMobileRegister');
            }}>
            <Image
              style={styles.likeImageView}
              resizeMode={'contain'}
              source={
                !item.jargonLike
                  ? require('../../../assets/icons/ic_like_icon.png')
                  : require('../../../assets/icons/ic_select_like.png')
              }
            />
          </TouchableOpacity>
          <Text style={styles.likeCountText} allowFontScaling={false}>
            {item.likeCount.toString()}
          </Text>
          <View style={styles.flexView} />
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={() => {
              this.onShare(item.title, item.description, item.iconImage);
            }}>
            <Image
              style={styles.shareImageView}
              resizeMode={'contain'}
              source={require('../../../assets/icons/ic_share_code.png')}
            />
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  render() {
    const {
      showAlert,
      notificationList,
      notificationCount,
      jargonListData,
      jargonTitle,
    } = this.state;
    return (
      <SafeAreaView style={styles.safeAreaViewConainer}>
        <StatusBar backgroundColor={'#2E1730'} />
        {/* <View style={styles.flexViewer}> */}
        <View style={styles.ViewHeaderContainer}>
          <TouchableOpacity
            activeOpacity={0.7}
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
            {jargonTitle}
          </Text>
          {showAlert && (
            <ProgressDialog
              onDismiss={() => {
                this.setState({ showAlert: false });
              }}
              color={'#fff'}
            />
          )}

          {/* <View style={styles.headerMenuIconView}>
                        <View style={styles.headerRightSideRowView}>
                            <TouchableOpacity style={styles.headerRightSideTalkButton} onPress={() => {
                                this.props.navigation.navigate('Notification', { notificationList: notificationList });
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
                    </View> */}
        </View>
        <View style={styles.userRegisterCardView}>
          <FlatList
            ref={ref => (this.flatList = ref)}
            data={jargonListData}
            renderItem={this.renderjargonData}
            keyExtractor={item => `${item.jargonId}`}
            showsVerticalScrollIndicator={false}
            windowSize={10}
            scrollEventThrottle={16}
            removeClippedSubviews={true}
            maxToRenderPerBatch={10}
            updateCellsBatchingPeriod={100}
            style={styles.detailFlatlistView}
          />
        </View>
      </SafeAreaView>
    );
  }
}
