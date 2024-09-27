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
  FlatList,
  ImageBackground,
  Linking,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Moment from 'moment';
import NetInfo from '@react-native-community/netinfo';
import analytics from '@react-native-firebase/analytics';
// import { analytics, firebase } from '@react-native-firebase/analytics';
// import { AppInstalledChecker, CheckPackageInstallation } from 'react-native-check-app-install';
import SuccessErrorDailog from '../../component/success_error_dailog';
import styles from './style';
import ScreenAnalytics from '../../data/ScreenAnalytics';
const { width, height } = Dimensions.get('window');

const handleOpenSettings = () => {
  if (Platform.OS === 'ios') {
    Linking.openURL('app-settings:');
  } else {
    Linking.sendIntent('android.settings.SETTINGS');
  }
};

export default class MainSplashScreen extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      textTitle: '',
      showAlert: false,
      accessToken: '',
      isNoInternet: false,
    };
  }

  componentDidMount() {
    ScreenAnalytics('MainSplashScreen');

    AsyncStorage.getItem('accessToken').then(session => {
      this.setState({
        accessToken: session === null ? '' : session,
      });
    });
    // AppInstalledChecker
    //     .isAppInstalledAndroid('com.sayhey')
    //     .then((isInstalled) => {
    //         // isInstalled is true if the app is installed or false if not
    //     });
    this.CheckConnectivity();
  }

  CheckConnectivity = async () => {
    let newState;
    // const appInstanceId = await analytics().getAppInstanceId();
    // await firebase.analytics().setAnalyticsCollectionEnabled(true);
    // await analytics().logEvent('Home', {
    //     id: 1,
    //     item: 'Dashboard',
    // })
    NetInfo.fetch().then(state => {
      if (state.isConnected) {
        newState = {
          isNoInternet: false,
        };
        // setTimeout(() => { this.props.navigation.replace('SplashScreen') }, 1800);
        setTimeout(() => {
          if (this.state.accessToken !== '') {
            // this.props.navigation.replace('WelcomeMessage');
            // this.props.navigation.replace('ListenerScreen');
            this.props.navigation.replace('BottomNavigation', {
              walletNavigation: 0,
            });
          } else {
            // this.props.navigation.replace('SplashScreen'); comment by manav Sir 2024-02-20
            this.props.navigation.replace('UserMobileRegister');
          }
          // this.props.navigation.navigate('AboutMe', {
          //     mobileNumber: '9173189003',
          // });
        }, 2500);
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
        setTimeout(() => {
          this.props.navigation.replace('SplashScreen');
        }, 3000);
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

  render() {
    const { showAlert, textTitle, isNoInternet } = this.state;
    return (
      <ImageBackground
        style={styles.mainSafeAreaViewConainer}
        source={require('../../../assets/icons/main_splash.gif')}>
        <StatusBar backgroundColor={'#3229BF'} hidden />
        {/* <Image style={styles.splashImageLogo} resizeMode='contain' source={require('../../../assets/icons/splash_logo.png')} /> */}
        {showAlert && (
          <ProgressDialog
            onDismiss={() => {
              this.setState({ showAlert: false });
            }}
            color={'white'}
          />
        )}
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
      </ImageBackground>
    );
  }
}
