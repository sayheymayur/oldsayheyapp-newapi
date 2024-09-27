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
  ToastAndroid,
  AlertIOS,
  Modal,
  RefreshControl,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import ScreenAnalytics from '../../data/ScreenAnalytics';
import common from '../../data/common';
import ProgressDialog from '../../component/progress_dialog';
import styles from './style';
const { width, height } = Dimensions.get('window');

export default class JargonList extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      showAlert: false,
      sessionId: '',
      notificationList: [],
      notificationCount: 0,
      jargonListData: [],
      refreshing: false,
    };
    this.back_Button_Press = this.back_Button_Press.bind(this);
  }

  componentDidMount() {
    ScreenAnalytics('JargonList');

    BackHandler.addEventListener('hardwareBackPress', this.back_Button_Press);
    AsyncStorage.getItem('accessToken').then(session => {
      this.setState({
        sessionId: session,
      });
      this.getJargonListData(session);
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

  getJargonListData(session) {
    this.showAlert();
    axios
      .get(`${common.getURL()}sayhey/getJargonCategoryId`, {
        headers: {
          'content-type': 'application/json',
          Authorization: `Bearer ${session}`,
        },
      })
      .then(res => {
        if (res.data.success === true) {
          this.setState({
            jargonListData: res.data.data,
            showAlert: false,
          });
        }
      })
      .catch(err => {
        // setTimeout(() => { this.hideAlert(); }, 1000);
      });
  }

  _onRefresh = () => {
    this.setState({ isFetching: true }, () => {
      this.getJargonListData(this.state.sessionId);
    });
  };

  renderJargonData = ({ item, index }) => (
    <TouchableOpacity
      style={[styles.categoryColumnView, { backgroundColor: item.color }]}
      activeOpacity={0.7}
      onPress={() => {
        this.props.navigation.navigate('JargonDetail', {
          jargonCategoryId: item.jargonCategoryId,
          jargonTitle: item.title,
        });
      }}>
      <View
        style={{
          alignItems: 'flex-end',
          alignSelf: 'center',
          justifyContent: 'flex-end',
          alignContent: 'flex-end',
          marginLeft: 15,
        }}>
        <Image
          style={styles.jargonImageView}
          resizeMode={'contain'}
          source={{ uri: item.iconImage }}
        />
      </View>
      <View>
        <Text style={styles.jargonTitelText} allowFontScaling={false}>
          {item.title}
        </Text>
        <Text style={styles.totalJargonCountText} allowFontScaling={false}>
          {item.jargonDescCount} FAQ's
        </Text>
      </View>
      <View style={styles.flexView} />
      <View style={{ flexDirection: 'row' }}>
        <Text style={styles.checkOutNowText} allowFontScaling={false}>
          Check out now
        </Text>
        <Image
          style={styles.jargonNextImageView}
          resizeMode={'contain'}
          source={require('../../../assets/icons/ic_next_month_icon.png')}
        />
      </View>
    </TouchableOpacity>
  );

  render() {
    const {
      showAlert,
      notificationList,
      notificationCount,
      jargonListData,
      refreshing,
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
            Learn with "sayHey"
          </Text>
          {/* {showAlert &&
                        <ProgressDialog
                            onDismiss={() => {
                                this.setState({ showAlert: false, })
                            }} color={'#fff'} />
                    } */}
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
          {/* <TouchableOpacity style={styles.modeButtonView} activeOpacity={.7} onPress={() => {

                    }}>
                        <Text style={styles.modeTitleText} allowFontScaling={false}>{"Whats are you looking for?"}</Text>
                    </TouchableOpacity> */}
          <FlatList
            ref={ref => (this.flatList = ref)}
            data={jargonListData}
            renderItem={this.renderJargonData}
            keyExtractor={item => `${item.jargonCategoryId}`}
            showsVerticalScrollIndicator={false}
            windowSize={10}
            scrollEventThrottle={16}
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
            removeClippedSubviews={true}
            maxToRenderPerBatch={10}
            updateCellsBatchingPeriod={100}
            style={styles.flatlistView}
          />
        </View>
      </SafeAreaView>
    );
  }
}
