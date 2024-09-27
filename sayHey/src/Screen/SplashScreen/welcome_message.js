import 'react-native-gesture-handler';
import React from 'react';
import {
  Platform,
  Text,
  StatusBar,
  Image,
  Alert,
  Animated,
  SafeAreaView,
  Dimensions,
  View,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import dynamicLinks, { firebase } from '@react-native-firebase/dynamic-links';
import analytics from '@react-native-firebase/analytics';
import ScreenAnalytics from '../../data/ScreenAnalytics';
import styles from './style';
import NetInfo from '@react-native-community/netinfo';
const { width, height } = Dimensions.get('window');

export default class WelcomeMessage extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      textTitle: '',
      showAlert: false,
      accessToken: '',
      isNoInternet: false,
      SlideInLeft: new Animated.Value(0),
      SlideInImage: new Animated.Value(0),
      username: '',
      dynamicLink: '',
    };
  }

  componentDidMount() {
    try {
      ScreenAnalytics('WelcomeMessage');

      AsyncStorage.getItem('accessToken').then(session => {
        AsyncStorage.getItem('username').then(username => {
          Platform.OS === 'android' &&
            firebase
              .dynamicLinks()
              .getInitialLink()
              .then(link => {
                this.setState({
                  dynamicLink: link !== null ? link.url : '',
                });
              });
          this.setState({
            accessToken: session === null ? '' : session,
            username: username,
          });
        });
      });
      this._startTextMessage();
    } catch (e) {}
  }

  CheckConnectivity = async () => {
    let newState;
    NetInfo.fetch().then(state => {
      if (state.isConnected) {
        newState = {
          isNoInternet: false,
        };
        // Alert.alert('No data '+this.state.dynamicLink)
        if (this.state.dynamicLink !== '') {
          if (
            this.state.dynamicLink === 'https://sayhey.page.link/CategoryList'
          ) {
            this.props.navigation.replace('CommunityCatoegoryList');
          }
        } else {
          if (this.state.accessToken !== '') {
            // this.props.navigation.replace('SayHey');
            this.props.navigation.replace('BottomNavigation');
          } else {
            this.props.navigation.replace('SplashScreen');
          }
        }
        // });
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

  _startTextMessage = () => {
    return Animated.parallel([
      Animated.timing(this.state.SlideInLeft, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
    ]).start(() => {
      this._startImage();
    });
  };
  _startImage = () => {
    return Animated.parallel([
      Animated.timing(this.state.SlideInImage, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
    ]).start(() => {
      this.CheckConnectivity();
    });
  };

  checkTimes = () => {
    var today = new Date();
    var curHr = today.getHours();
    if (curHr < 12) {
      curHr = 'Morning!';
    } else if (curHr < 17) {
      curHr = 'Afternoon!';
    } else if (curHr < 21) {
      curHr = 'Evening!';
    } else {
      curHr = 'Night!';
    }
    return curHr;
  };

  render() {
    const { showAlert, textTitle, SlideInLeft, SlideInImage, username } =
      this.state;
    return (
      <View
        style={{
          width: width,
          flex: 1,
          alignSelf: 'center',
          alignContent: 'center',
          alignItems: 'center',
          justifyContent: 'center',
        }}>
        <StatusBar backgroundColor={'#3229BF'} hidden />
        {/* <Image style={styles.splashImageLogo} resizeMode='contain' source={require('../../../assets/icons/splash_logo.png')} /> */}
        {/* <View style={{ flex: 1 }} /> */}
        <Animated.View
          style={[
            styles.viewMessate,
            {
              flexDirection: 'row',
              transform: [
                {
                  translateY: SlideInLeft.interpolate({
                    inputRange: [0, 1],
                    outputRange: [600, 0],
                  }),
                },
              ],
            },
          ]}>
          <Text style={styles.messateTextTitle} allowFontScaling={false}>
            {this.checkTimes() + '\n' + username}
          </Text>
        </Animated.View>
        <View style={{ flex: 1 }} />
        <Animated.View
          style={[
            styles.viewImage,
            {
              transform: [
                {
                  translateY: SlideInImage.interpolate({
                    inputRange: [0, 1],
                    outputRange: [600, 0],
                  }),
                },
              ],
            },
          ]}>
          <Image
            style={styles.messateImage}
            resizeMode={'contain'}
            source={require('../../../assets/icons/ic_emojis.png')}
          />
        </Animated.View>
      </View>
    );
  }
}
