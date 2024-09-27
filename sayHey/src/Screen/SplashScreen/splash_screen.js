import 'react-native-gesture-handler';
import React from 'react';
import {
  Platform,
  Text,
  Dimensions,
  StatusBar,
  Image,
  TouchableOpacity,
  Alert,
  View,
  BackHandler,
  ImageBackground,
  Linking,
  ScrollView,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import NetInfo from '@react-native-community/netinfo';
import dynamicLinks from '@react-native-firebase/dynamic-links';
import Carousel, { Pagination } from 'react-native-snap-carousel';
import axios from 'axios';
import ScreenAnalytics from '../../data/ScreenAnalytics';
import ProgressDialog from '../../component/progress_dialog';
import styles from './style';
import SuccessErrorDailog from '../../component/success_error_dailog';
import common from '../../data/common';
const { width, height } = Dimensions.get('window');

const handleOpenSettings = () => {
  if (Platform.OS === 'ios') {
    Linking.openURL('app-settings:');
  } else {
    Linking.sendIntent('android.settings.SETTINGS');
  }
};

export default class SplashScreen extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      textTitleList: [],
      textTitle: '',
      showAlert: false,
      accessToken: '',
      isNoInternet: false,
      activeSlide: 0,
      dynamicLink: '',
    };
    this.back_Button_Press = this.back_Button_Press.bind(this);
  }

  componentDidMount() {
    ScreenAnalytics('SplashScreen');

    Platform.OS === 'android' &&
      dynamicLinks()
        .getInitialLink()
        .then(link => {
          this.setState({
            dynamicLink: link !== null ? link.url : '',
          });
        });
    AsyncStorage.getItem('accessToken').then(session => {
      this.setState({
        accessToken: session === null ? '' : session,
      });
    });
    this.getSplashData();
    this.CheckConnectivity();
  }

  componentWillUnmount() {
    BackHandler.removeEventListener(
      'hardwareBackPress',
      this.back_Button_Press(),
    );
  }

  back_Button_Press = () => {
    BackHandler.exitApp();
    return true;
  };

  CheckConnectivity = () => {
    let newState;
    NetInfo.fetch().then(state => {
      if (state.isConnected) {
        newState = {
          isNoInternet: false,
        };
      } else {
        newState = {
          isNoInternet: true,
        };
      }
      this.setState(newState);
    });
  };

  skipCheckConnectivity = () => {
    let newState;
    NetInfo.fetch().then(state => {
      if (state.isConnected) {
        newState = {
          isNoInternet: false,
        };
        // if (this.state.dynamicLink !== '') {
        //     if (this.state.dynamicLink === 'https://sayhey.page.link/CategoryList') {
        //         this.props.navigation.replace('SayHey');
        //         // CommunityCatoegoryList
        //       }
        // } else {
        if (this.state.accessToken !== '') {
          // this.props.navigation.replace('ListenerScreen');
          // this.props.navigation.replace('SayHey');
          this.props.navigation.replace('BottomNavigation', {
            walletNavigation: 0,
          });
        } else {
          this.props.navigation.navigate('UserMobileRegister');
        }
        // }
      } else {
        newState = {
          isNoInternet: true,
        };
      }
      this.setState(newState);
    });
  };

  handleFirstConnectivityChange = isConnected => {
    NetInfo.isConnected.removeEventListener(
      'connectionChange',
      this.handleFirstConnectivityChange,
    );

    if (isConnected === false) {
      Alert.alert('You are offline!');
    } else {
      Alert.alert('You are online!');
    }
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

  getSplashData() {
    this.showAlert();
    axios
      .get(`${common.getURL()}sayhey/getLandingPageText`, {
        headers: {
          'content-type': 'application/json',
        },
      })
      .then(res => {
        if (res.data.success === true) {
          this.setState({
            textTitleList: res.data.data,
          });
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
          // err.response.data.message,
          [{ text: 'OK', onPress: () => null }],
          { cancelable: false },
        );
      });
  }

  renderTitleText = ({ item, index }) => (
    <View style={styles.dataViewContainer}>
      <Text style={styles.splashTitleText} allowFontScaling={false}>
        {item.title}
      </Text>
      <Text style={styles.splashDescriptionText} allowFontScaling={false}>
        {item.welcomeNote}
      </Text>
      <Image
        style={styles.login_logo}
        resizeMode="contain"
        source={require('../../../assets/icons/login_logo.png')}
      />
    </View>
  );

  render() {
    const { showAlert, textTitle, isNoInternet, textTitleList, activeSlide } =
      this.state;
    return (
      <ImageBackground style={styles.safeAreaViewConainer}>
        <StatusBar backgroundColor={'#2E1730'} />
        <Image
          style={styles.splashImageLogo1}
          resizeMode="contain"
          source={require('../../../assets/icons/splash_logo.png')}
        />
        <ScrollView
          showsVerticalScrollIndicator={false}
          style={{ marginTop: -30 }}>
          <ImageBackground style={styles.userMobileRegisterImageBg1}>
            <Carousel
              ref={c => {
                this.slider1Ref = c;
              }}
              data={textTitleList}
              renderItem={this.renderTitleText}
              sliderWidth={width}
              itemWidth={width}
              inactiveSlideScale={1}
              inactiveSlideOpacity={1}
              firstItem={0}
              pagingEnabled
              style={{ height: 100, flex: 1 }}
              loop={true}
              autoplay={true}
              autoplayDelay={1000}
              autoplayInterval={3000}
              onSnapToItem={index => this.setState({ activeSlide: index })}
            />
            <Pagination
              dotsLength={textTitleList.length}
              activeDotIndex={activeSlide}
              containerStyle={styles.paginationContainer}
              dotColor="white"
              dotStyle={styles.paginationDot}
              inactiveDotColor="black"
              inactiveDotOpacity={1}
              inactiveDotScale={1}
              carouselRef={this.slider1Ref}
              tappableDots={!!this.slider1Ref}
            />
          </ImageBackground>
          <View style={styles.skipButtonView}>
            <TouchableOpacity
              style={styles.skipButtonTouch}
              activeOpacity={0.7}
              onPress={() => {
                this.skipCheckConnectivity();
              }}>
              <Image
                style={styles.skipImage}
                resizeMode={'contain'}
                source={require('../../../assets/icons/ic_arrow_right.png')}
              />
            </TouchableOpacity>
          </View>
        </ScrollView>
        {/* <FlatList
                        data={this.state.textTitleList}
                        renderItem={this.renderTitleText}
                        keyExtractor={(item) => `${item.welcomeNoteId}`}
                        showsVerticalScrollIndicator={false}
                        windowSize={10}
                        removeClippedSubviews={true}
                        maxToRenderPerBatch={10}
                        updateCellsBatchingPeriod={100}
                        numColumns={1}
                        horizontal
                        style={{
                            // marginBottom: 50,
                            // flex: 1,
                        }}
                        ItemSeparatorComponent={() =>
                            <View style={{
                                alignContent: 'flex-start',
                                alignItems: 'flex-start', alignSelf: 'flex-start',
                                justifyContent: 'flex-start',
                                // flex: 1,
                            }} />}
                    /> */}

        {isNoInternet && (
          <SuccessErrorDailog
            onDismiss={() => {
              this.setState({
                isNoInternet: false,
              });
            }}
            titleMsg={'Warning'}
            imagePath={require('../../../assets/icons/ic_no_internet.png')}
            responseMessage={'No Internet connection'}
            onPress={() => {
              handleOpenSettings();

              this.setState({
                isNoInternet: false,
              });
            }}
          />
        )}
        {showAlert && (
          <ProgressDialog
            onDismiss={() => {
              this.setState({ showAlert: false });
            }}
            color={'white'}
          />
        )}
      </ImageBackground>
    );
  }
}
