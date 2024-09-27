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
  Alert,
  ScrollView,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import ScreenAnalytics from '../../data/ScreenAnalytics';
import styles from './style';
import ProgressDialog from '../../component/progress_dialog';
import ClaimPopUpUI from '../../component/common/ReferClaimPopupUI/ClaimPopUpUI';
const { width } = Dimensions.get('window');

export default class WelcomeTo extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      showAlert: false,
      claimPopUpVisibility: false,
    };
  }

  componentDidMount() {
    ScreenAnalytics('Welcome');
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

  OnClickTakeMeThere = () => {
    this.setState({
      claimPopUpVisibility: true,
    });
  };

  render() {
    const { showAlert, bannerList, activeSlide, claimPopUpVisibility } =
      this.state;
    return (
      <View style={styles.safeAreaViewConainer}>
        <StatusBar backgroundColor={'#2E1730'} />
        <Image
          style={styles.logoImage}
          resizeMode="contain"
          source={require('../../../assets/icons/splash_logo.png')}
        />
        <ScrollView
          style={{ width: width }}
          showsVerticalScrollIndicator={false}>
          <Text style={styles.welcomeToTitle} allowFontScaling={false}>
            Welcome to the family
          </Text>
          <Text style={styles.welcomToSubTitle} allowFontScaling={false}>
            where you can connect with a supportive community of like-minded
            individuals. Share your experiences, receive encouragement, and
            track your progress with our journaling feature. Prioritize your
            mental health and wellbeing with us.
          </Text>
          <TouchableOpacity
            activeOpacity={0.8}
            style={styles.loginButton1}
            onPress={() => {
              // this.props.navigation.replace('BottomNavigation');
              this.OnClickTakeMeThere();
            }}>
            <Text style={styles.loginButtonText} allowFontScaling={false}>
              Take me there
            </Text>
          </TouchableOpacity>
          <Image
            style={styles.welcomeToLogo}
            resizeMode="contain"
            source={require('../../../assets/icons/ic_welcome_icon.png')}
          />
        </ScrollView>

        {claimPopUpVisibility == true ? <ClaimPopUpUI /> : null}

        {showAlert && (
          <ProgressDialog
            onDismiss={() => {
              this.setState({ showAlert: false });
            }}
            color={'white'}
          />
        )}
      </View>
    );
  }
}
