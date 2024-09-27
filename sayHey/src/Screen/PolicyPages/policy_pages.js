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
  Modal,
  BackHandler,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Paragraph, Dialog, Portal, Provider } from 'react-native-paper';
import axios from 'axios';

import RenderHtml from 'react-native-render-html';
import ScreenAnalytics from '../../data/ScreenAnalytics';
import Moment from 'moment/moment';
import common from '../../data/common';
import ProgressDialog from '../../component/progress_dialog';
import styles from './style';
import Header from '../../component/header';
import NoRecordFound from '../../component/no_record_found';
const { width, height } = Dimensions.get('window');

export default class PolicyPages extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      showAlert: false,
      sessionId: '',
      pageTitle: '',
      policyData: '',
    };
    this.back_Button_Press = this.back_Button_Press.bind(this);
  }

  componentDidMount() {
    ScreenAnalytics(this.props.route.params.pageTitle);

    BackHandler.addEventListener('hardwareBackPress', this.back_Button_Press);
    AsyncStorage.getItem('accessToken').then(session => {
      this.setState({
        sessionId: session,
        pageTitle: this.props.route.params.pageTitle,
      });
      this.getPolicies(session);
    });
  }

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

  back_Button_Press = () => {
    this.props.navigation.goBack(null);
    return true;
  };

  getPolicies() {
    // this.showAlert();
    axios
      .get(
        `${common.getURL()}sayhey/${
          this.props.route.params.pageTitle === 'about'
            ? 'getAboutUs'
            : 'getTermsCondition'
        }`,
        {
          headers: {
            'content-type': 'application/json',
          },
        },
      )
      .then(res => {
        if (res.data.success === true) {
          this.setState({
            policyData: res.data.data,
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

  render() {
    const { showAlert, policyData, pageTitle } = this.state;
    let htmlCode = { html: `${policyData}` };
    return (
      <SafeAreaView style={styles.safeAreaViewConainer}>
        <StatusBar backgroundColor={'#2E1730'} />
        <View style={styles.ViewHeaderContainer}>
          <TouchableOpacity
            onPress={() => {
              this.props.navigation.goBack(null);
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
            {pageTitle === 'about' ? 'About Us' : 'Terms & Condition'}
          </Text>
        </View>
        <View style={styles.userRegisterCardView}>
          <ScrollView showsVerticalScrollIndicator={false}>
            {pageTitle === 'about' ? (
              <Text
                style={{
                  fontFamily: 'Nunito-Regular',
                  color: 'black',
                  fontSize: 14,
                  margin: 20,
                }}
                allowFontScaling={false}>
                {policyData}
              </Text>
            ) : (
              <RenderHtml
                contentWidth={width}
                style={{
                  fontFamily: 'Nunito-Regular',
                  color: 'black',
                  fontSize: 14,
                  margin: 20,
                }}
                allowFontScaling={false}
                source={htmlCode}
              />
            )}
          </ScrollView>
        </View>
        {showAlert && (
          <ProgressDialog
            onDismiss={() => {
              this.setState({ showAlert: false });
            }}
            color={'#2E1730'}
          />
        )}
      </SafeAreaView>
    );
  }
}
