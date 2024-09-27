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
  SafeAreaView,
  Dimensions,
  BackHandler,
  StatusBar,
  ScrollView,
  FlatList,
  TextInput,
  ToastAndroid,
  AlertIOS,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import * as Progress from 'react-native-progress';
import ScreenAnalytics from '../../data/ScreenAnalytics';
import common from '../../data/common';
import ProgressDialog from '../../component/progress_dialog';
import styles from './style';

const { width, height } = Dimensions.get('window');

export default class SaveUserMood extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      showAlert: false,
      sessionId: '',
      description: [],
      moodMasterId: 0,
      progress1: 0,
      progress2: 0,
      progress3: 0,
      indeterminate1: true,
      indeterminate2: true,
      indeterminate3: true,
      moodMessage: '',
      isMoodError: false,
      descName: '',
    };
    this.back_Button_Press = this.back_Button_Press.bind(this);
  }

  componentDidMount() {
    ScreenAnalytics('SaveUserMood');

    BackHandler.addEventListener('hardwareBackPress', this.back_Button_Press);
    AsyncStorage.getItem('accessToken').then(session => {
      this.setState({
        sessionId: session,
        description: this.props.route.params.description,
      });
      let descriptionLength = this.props.route.params.description.length;
      this.animate();
      this.generateRandomNumber(descriptionLength);
    });
  }

  generateRandomNumber = descriptionLength => {
    var randomNumber = Math.floor(Math.random() * descriptionLength) + 1;
    this.setState({
      moodMasterId:
        this.props.route.params.description[randomNumber - 1].moodMasterId,
      descName:
        this.props.route.params.description[randomNumber - 1].description,
    });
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

  animate() {
    let progress1 = 0;
    this.setState({ progress1 });
    setTimeout(() => {
      this.setState({ indeterminate1: false });
      const interval = setInterval(() => {
        progress1 += Math.random() / 6;
        if (progress1 > 1) {
          progress1 = 1;
        }
        this.setState({ progress1: progress1 });
        if (progress1 === 1) {
          clearInterval(interval);
          this.animate2();
        }
      }, 100);
    }, 100);
  }

  animate2() {
    let progress2 = 0;
    this.setState({ progress2 });
    setTimeout(() => {
      this.setState({ indeterminate2: false });
      const interval = setInterval(() => {
        progress2 += Math.random() / 6;
        if (progress2 > 1) {
          progress2 = 1;
        }
        this.setState({ progress2: progress2 });
        if (progress2 === 1) {
          clearInterval(interval);
          this.animate3();
        }
      }, 200);
    }, 100);
  }

  animate3() {
    let progress3 = 0;
    this.setState({ progress3 });
    setTimeout(() => {
      this.setState({ indeterminate3: false });
      const interval = setInterval(() => {
        progress3 += Math.random() / 6;
        if (progress3 > 1) {
          progress3 = 1;
        }
        this.setState({ progress3: progress3 });
        if (progress3 === 1) {
          clearInterval(interval);
        }
      }, 200);
    }, 100);
  }

  saveMoodMessage() {
    if (this.state.moodMessage === '') {
      this.setState({
        isMoodError: true,
      });
    } else {
      this.showAlert();
      const params = JSON.stringify({
        MoodId: this.state.moodMasterId,
        JournalDescription: this.state.moodMessage,
      });
      axios
        .post(`${common.getURL()}sayhey/saveUserJournal`, params, {
          headers: {
            'content-type': 'application/json',
            Authorization: `Bearer ${this.state.sessionId}`,
          },
        })
        .then(res => {
          if (res.data.success === true) {
            this.setState({
              showAlert: false,
            });
            // this.props.navigation.replace('JournalDashboard');
            this.back_Button_Press();
          }
        })
        .catch(err => {
          // setTimeout(() => { this.hideAlert(); }, 1000);
        });
    }
  }

  render() {
    let {
      showAlert,
      descName,
      progress1,
      progress2,
      progress3,
      indeterminate1,
      indeterminate2,
      indeterminate3,
      moodMessage,
      isMoodError,
    } = this.state;
    return (
      <SafeAreaView style={styles.safeAreaViewConainer}>
        <StatusBar backgroundColor={'#2E1730'} />
        <View style={styles.detailHeaderRowView}>
          <Progress.Bar
            style={styles.progress}
            progress={progress1}
            indeterminate={indeterminate1}
            color={'white'}
            borderColor={'#6A6A6A'}
            animated={false}
            pointerEvents={'box-none'}
          />
          {progress1 === 1 ? (
            <Progress.Bar
              style={styles.progress}
              progress={progress2}
              indeterminate={indeterminate2}
              color={'white'}
              borderColor={'#6A6A6A'}
              pointerEvents={'box-none'}
              animated={false}
            />
          ) : (
            <View style={styles.blankProgressView} />
          )}
          {progress2 === 1 ? (
            <Progress.Bar
              style={styles.progress}
              progress={progress3}
              indeterminate={indeterminate3}
              color={'white'}
              borderColor={'#6A6A6A'}
              animated={false}
              useNativeDriver={true}
            />
          ) : (
            <View style={styles.blankProgressView} />
          )}
        </View>
        <View style={styles.userRegisterCardView}>
          <TouchableOpacity
            style={styles.saveMoodCloseButton}
            onPress={() => {
              this.back_Button_Press();
            }}>
            <Image
              style={styles.saveMoodCloseImage}
              resizeMode={'contain'}
              source={require('../../../assets/icons/close.png')}
            />
          </TouchableOpacity>
          <ScrollView showsVerticalScrollIndicator={false}>
            <Text style={styles.saveMoodDescriptionText}>{descName}</Text>
            {progress1 === 1 && (
              <View style={styles.textInputMainView}>
                <TextInput
                  placeholder={'this is a safe space to reflect on your day...'}
                  value={moodMessage}
                  keyboardType="default"
                  autoFocus={false}
                  fontFamily="Nunito-Regular"
                  underlineColor="#6A6A6A"
                  activeUnderlineColor="#6A6A6A"
                  placeholderTextColor="#8A8A8A"
                  onChangeText={text => this.setState({ moodMessage: text })}
                  style={styles.userMobileRegisterTextInput}
                  allowFontScaling={false}
                />
                <View style={styles.textInputLineView} />
                {isMoodError === true ? (
                  <Text style={styles.validPostcode} allowFontScaling={false}>
                    Enter reflect on your day...
                  </Text>
                ) : null}
                <View style={styles.jotedMainRowView}>
                  <TouchableOpacity
                    style={styles.skipButton}
                    activeOpacity={0.7}
                    onPress={() => {
                      this.props.navigation.replace('BottomNavigation');
                    }}>
                    <Text style={styles.letsSkipItTitle}>lets skip it</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.jotDownButton}
                    activeOpacity={0.7}
                    onPress={() => {
                      this.saveMoodMessage();
                    }}>
                    <Text style={styles.jotDownTitle}>jot down</Text>
                  </TouchableOpacity>
                </View>
              </View>
            )}
            {progress2 === 1 && (
              <TouchableOpacity
                style={styles.loginButton}
                onPress={() => {
                  //   this.props.navigation.replace('CommunityCatoegoryList');
                  this.props.navigation.navigate('BottomNavigation');
                }}>
                <Text style={styles.loginButtonText} allowFontScaling={false}>
                  explore more
                </Text>
              </TouchableOpacity>
            )}
          </ScrollView>
          {/* {showAlert &&
                        <ProgressDialog
                            onDismiss={() => {
                                this.setState({ showAlert: false, })
                            }} color={'#2E1730'} />
                    } */}
        </View>
      </SafeAreaView>
    );
  }
}
