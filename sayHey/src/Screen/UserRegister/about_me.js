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
  TextInput,
  ScrollView,
  Modal,
  PermissionsAndroid,
  FlatList,
  Alert,
  KeyboardAvoidingView,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  Paragraph,
  Dialog,
  Portal,
  Provider,
  RadioButton,
} from 'react-native-paper';
import DateTimePicker from '@react-native-community/datetimepicker';
import DeviceInfo from 'react-native-device-info';
import { SkypeIndicator } from 'react-native-indicators';
import XDate from 'xdate';
import axios from 'axios';
import SwipeUpDownModal from 'react-native-swipe-modal-up-down';
import * as ImagePicker from 'react-native-image-picker';
import Moment from 'moment';
import ScreenAnalytics from '../../data/ScreenAnalytics';
import SuccessErrorDailog from '../../component/success_error_dailog';
import common from '../../data/common';
import ProgressDialog from '../../component/progress_dialog';
import styles from './style';
import { colorName, fontName } from '../../theme';
import { states } from '../../data/db';
import MultiSelect from 'react-native-multiple-select';
import messaging from '@react-native-firebase/messaging';
const { width, height } = Dimensions.get('window');
const screenWidth = Dimensions.get('screen').width;


const test = new Promise((resolve, reject) => {
  DeviceInfo.getUniqueId()
    .then(list => {
      resolve(list);
    })
    .catch(err => {
      return reject(err);
    });
});

const requestCameraPermission = async () => {
  if (Platform.OS === 'android') {
    try {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.CAMERA,
        {
          title: 'Camera Permission',
          message: 'App needs camera permission',
        },
      );
      // If CAMERA Permission is granted
      return granted === PermissionsAndroid.RESULTS.GRANTED;
    } catch (err) {
      console.warn(err);
      return false;
    }
  } else return true;
};

const requestExternalWritePermission = async () => {
  if (Platform.OS === 'android') {
    try {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
        {
          title: 'External Storage Write Permission',
          message: 'App needs write permission',
        },
      );
      // If WRITE_EXTERNAL_STORAGE Permission is granted
      return granted === PermissionsAndroid.RESULTS.GRANTED;
    } catch (err) {
      console.warn(err);
      alert('Write permission err', err);
    }
    return false;
  } else return true;
};

export default class AboutMe extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      accessToken: '',
      mobileNumber: '',
      userName: '',
      showAlert: false,
      password: '',
      showPassword: true,
      isCheckPolicy: false,
      isPolicyDialog: false,
      bio: '',
      emailId: '',
      imagePicker: false,
      selectImageCounter: 0,
      productImage1Base64: '',
      productImageName1: '',
      productImageName: '',
      date: new Date(),
      open: false,
      dateOfBirth: '',
      gender: 'Male',
      imageExtension: '',
      isMale: true,
      isFemale: false,
      isNonBinary: false,
      calendarAlert: false,
      currentDate: '',
      referralCode: '',
      isBioError: false,
      isEmailError: false,
      isDateOfBirthError: false,
      isSelectAvtarDailog: false,
      isSelectEmoticons: false,
      emojiList: [],
      isToDatePickerVisible: false,
      datePickerVisible: false,
      timePickerVisible: false,
      dateOrTimeValue: null,
      referralCodeText: '',
      idReferralCodeDailog: false,
      avatarList: [],
      avatarName: '',
      isAvtarListDailog: false,
      isSuccessUserDailog: false,
      isErrorSelectedCategory: false,
      deviceId: '',
      fcmToken: '',
      stateList: [],
      SelectedStateArray: [],
      _selectedState: '',
    };
  }

  getFCMToken = async () => {
    try {
      const token = await messaging().getToken();
      this.setState({
        fcmToken: token,
      });
      console.log('fcmToken about me',token)
    } catch (e) { }
  };

  componentDidMount() {
    ScreenAnalytics('AboutMe');

    this.getReferralCode();
    this.getAvatarList();
    this.buttonClickEventHandler();
    this.getFCMToken();
    setTimeout(() => {
      AsyncStorage.getItem('accessToken').then(session => {
        this.setState({
          accessToken: session,
          mobileNumber: this.props.route.params.mobileNumber,
          userName: this.props.route.params.userName,
          currentDate: new Date().toLocaleString(),
        });
      });
    }, 1000);
    this.ref.focus();
  }

  buttonClickEventHandler = () => {
    let dId = test._W === undefined ? test._z : test._W;
    this.setState({
      deviceId: dId,
    });
  };

  closeReferralCodeDailog() {
    this.setState({
      idReferralCodeDailog: false,
    });
  }

  getReferralCode() {
    this.showAlert();
    axios
      .get(`${common.getURL()}sayhey/getReferralCodeText`, {
        headers: {
          'content-type': 'application/json',
        },
      })
      .then(res => {
        if (res.data.success === true) {
          this.setState({
            referralCodeText: res.data.message,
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

  getAvatarList() {
    this.showAlert();
    axios
      .get(`${common.getURL()}sayhey/getAvatarList`, {
        headers: {
          'content-type': 'application/json',
        },
      })
      .then(res => {
        if (res.data.success === true) {
          this.setState({
            avatarList: res.data.data.filter(item => item.isEmoji === 0),
            emojiList: res.data.data.filter(item => item.isEmoji === 1),
            showAlert: false,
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
          // err.response.data.message,
          [{ text: 'OK', onPress: () => null }],
          { cancelable: false },
        );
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

  showImagePickerDialog(counter) {
    this.setState({
      imagePicker: true,
      selectImageCounter: counter,
    });
  }

  hideImagePickerDialog = () => {
    this.setState({
      imagePicker: false,
    });
  };

  launchImageLibrary = () => {
    let options = {
      maxWidth: 512,
      maxHeight: 512,
      quality: 1,

      includeBase64: true,
      storageOptions: {
        skipBackup: true,
        path: 'images',
        includeExtra: true,
      },
    };
    ImagePicker.launchImageLibrary(options, response => {
      if (response.didCancel) {
      } else if (response.error) {
      } else {
        // const source = { uri: response.uri };
        let imageUri = JSON.stringify(response.assets[0].uri);
        let imageName = JSON.stringify(response.assets[0].fileName);
        let base64 = JSON.stringify(response.assets[0].base64);
        // this.state.selectImageCounter === 0 ?
        this.setState({
          avatarName: '',
          productImageName: imageUri,
          imagePicker: false,
          productImage1Base64: base64,
          productImageName1: imageName,
          imageExtension: response.assets[0].fileName.toString().split('.')[1],
          isSelectAvtarDailog: false,
        });
      }
    });
  };

  cameraLaunch = () => {
    let isCameraPermitted = requestCameraPermission();
    let isStoragePermitted = requestExternalWritePermission();
    if (isCameraPermitted && isStoragePermitted) {
      let options = {
        includeBase64: true,
        storageOptions: {
          skipBackup: true,
          path: 'images',
        },
      };
      ImagePicker.launchCamera(options, response => {
        if (response.didCancel) {
        } else if (response.error) {
        } else {
          let imageUri = JSON.stringify(response.assets[0].uri);
          let imageName = JSON.stringify(response.assets[0].fileName);
          let base64 = JSON.stringify(response.assets[0].base64);
          // this.state.selectImageCounter === 0 ?
          this.setState({
            avatarName: '',
            productImageName: imageUri,
            imagePicker: false,
            productImage1Base64: base64,
            productImageName1: imageName,
            imageExtension: response.assets[0].fileName
              .toString()
              .split('.')[1],
            isSelectAvtarDailog: false,
          });
        }
      });
    }
  };

  async userRegister() {
    let newState;
    if (this.state.dateOfBirth === '') {
      newState = {
        isDateOfBirthError: true,
        isEmailError: false,
        isBioError: false,
        // isUserPasswordError: true
      };
    } else {
      this.setState({
        isSuccessUserDailog: false,
        showAlert: true,
        isDateOfBirthError: false,
      });
      let avatarUrl = this.state.avatarName.split('/');
      let avatarLength = avatarUrl.length - 1;
      let avatarName = avatarUrl[avatarLength];
      const params = JSON.stringify({
        bio: this.state.bio,
        fullName: '',
        username: this.state.userName,
        emailId: this.state.emailId,
        DOB: Moment(this.state.dateOfBirth).format('DD-MM-YYYY'),
        gender: this.state.gender,
        referralCode: this.state.referralCode,
        profileImage:
          this.state.productImage1Base64 === ''
            ? avatarName
            : this.state.productImage1Base64.split('"').join(''),
        imageExtension:
          this.state.productImage1Base64 !== ''
            ? '.' + this.state.imageExtension
            : '',
        IsAvatar: this.state.avatarName === '' ? false : true,
        deviceId: this.state.deviceId,
        fcmToken: this.state.fcmToken,
        stateId: this.state._selectedState,
      });
      console.log('aboutme params',params)
      await axios
        .post(`${common.getURL()}sayhey/registerAboutMe`, params, {
          headers: {
            'content-type': 'application/json',
            Authorization: `Bearer ${this.state.accessToken}`,
          },
        })
        .then(res => {
          console.log('aboutme res',res)
          if (res.data.success === true) {
            // AsyncStorage.setItem('accessToken', JSON.stringify(res.data.data));
            newState = {
              isSuccessUserDailog: false,
              showAlert: false,
            };
            setTimeout(() => {
              this.setState(newState);
            }, 2000);
            setTimeout(() => {
              // this.props.navigation.navigate('CategoryList', { pageName: 'aboutme' });
              this.props.navigation.replace('WelcomeTo');
            }, 2000);
          }
        })
        .catch(err => {
          console.log("err", err)
          newState = {
            isSuccessUserDailog: false,
            // showAlert: false,
          };
          this.setState(newState);
          // Alert.alert(
          //     "Error",
          //     err.response.data.message,
          //     [
          //         { text: "OK", onPress: () => null }
          //     ],
          //     { cancelable: false }
          // );
        });
      this.setState(newState);
    }
    this.setState(newState);
  }

  closeCelender() {
    this.setState({
      datePickerVisible: false,
      isToDatePickerVisible: false,
    });
  }

  fRenderDateTimePicker = (
    dateTimePickerVisible,
    visibilityVariableName,
    dateTimePickerMode,
    defaultValue,
    saveValueFunctionName,
  ) => {
    // dateTimePickerVisible:   a flag, which is used to show/hide this DateTimePicker
    // visibilityVariableName:              the name of the state variable, which controls showing/hiding this DateTimePicker.
    // The name of the variable is received in (visibilityVariableName), and the value of it is received in the argument (dateTimePickerVisible).
    // dateTimePickerMode:      the mode mode of this DateTimePicker
    // defaultValue:                the default value, which should be selected initially when the DatTimePicker is displayed
    // saveValueFunctionName:   the function, which would be called after the user selects a value.
    // In my case it is a Redux's action creator, which saves the selected value in the app's state.

    return (
      <>
        {/* A. For iOS, display the picker in "date", "time" or "datetime" mode - No need for any customisation */}
        {Platform.OS === 'ios' && dateTimePickerVisible && (
          <SwipeUpDownModal
            modalVisible={dateTimePickerVisible}
            // PressToanimate={true}
            onRequestClose={() => {
              this.closeCelender();
            }}
            ContentModal={
              <TouchableOpacity
                activeOpacity={1}
                style={styles.containerContent}
                onPress={() => {
                  this.closeCelender();
                }}>
                <View style={{ flex: 1 }} />
                <View style={{ flex: 1 }} />
                <TouchableOpacity style={styles.containerHeader}>
                  <View style={styles.downLineView} />
                  <TouchableOpacity
                    style={{
                      width: 20,
                      height: 20,
                      marginRight: 20,
                      alignSelf: 'flex-end',
                    }}
                    onPress={() => {
                      this.closeCelender();
                    }}>
                    <Image
                      style={{ width: 20, height: 20 }}
                      resizeMode="contain"
                      source={require('../../../assets/icons/close.png')}
                    />
                  </TouchableOpacity>
                  <DateTimePicker
                    mode={dateTimePickerMode}
                    value={defaultValue}
                    maximumDate={defaultValue}
                    display={'inline'}
                    onChange={(event, value) => {
                      this.setState({
                        dateOrTimeValue: value,
                        isToDatePickerVisible: false,
                        // We are done. Hide the <DatTimePicker>
                        // Technically speaking, since this part of the script is only relevant to a certain platform, I don't need to check for the platform (below).
                        // Note that [visibilityVariableName] refers to the NAME of a state variable
                        [visibilityVariableName]:
                          Platform.OS === 'ios' ? true : false,
                      });

                      if (event.type === 'set') {
                        saveValueFunctionName(value);
                      }
                    }}
                  />
                </TouchableOpacity>
              </TouchableOpacity>
            }
            ContentModalStyle={styles.Modal}
            onClose={() => {
              this.closeCelender();
            }}
          />
        )}

        {/* B.1 For Android - "date" mode:      display the picker in "date" mode */}
        {/*       For Android - "datetime" mode: display the picker in "date" mode (to be followed by another picker (below) in "time" mode) */}
        {Platform.OS === 'android' &&
          dateTimePickerVisible &&
          this.state.datePickerVisible && (
            <DateTimePicker
              mode={'date'}
              display="default" // 'default', 'spinner', 'calendar', 'clock' // Android Only
              value={defaultValue}
              maximumDate={defaultValue}
              onChange={(event, value) => {
                this.setState({
                  // In case of (mode == datetime), the TIME part will be added to "dateOrTimeValue" using another DateTimePicker (below).
                  dateOrTimeValue: value,
                  datePickerVisible: false,
                });

                // When the mode is "date" & this picker was set (the user clicked on OK, rather than cancel),
                // (1) We need to hide this picker.
                // (2) Save the data. Otherwise, do nothing. Date will be saved after the TIME picker is launched (below).
                if (event.type === 'set' && dateTimePickerMode === 'date') {
                  this.setState({
                    [visibilityVariableName]:
                      Platform.OS === 'ios' ? true : false,
                  });

                  saveValueFunctionName(value);
                }
              }}
            />
          )}
      </>
    );
  };

  fRenderDatePicker = (mode, visibilityVariableName) => {
    // mode:                        specifies the mode of the <DateTimePicker>
    // visibilityVariableName:  the name of the state variable, which controls showing/hiding this DateTimePicker.
    switch (mode) {
      case 'datetime':
        return this.setState({
          [visibilityVariableName]: true,
          datePickerVisible: true,
          timePickerVisible: false,
        });
      case 'date':
        return this.setState({
          [visibilityVariableName]: true,
          datePickerVisible: true,
          timePickerVisible: false,
        });
      case 'time':
        return this.setState({
          [visibilityVariableName]: true,
          datePickerVisible: false,
          timePickerVisible: true,
        });
    }
  };

  fFormatDateTime = (date1, format1 = 'datetime') => {
    // date1:   the date to be formatted
    // format1: the date mode - "datetime" , "date" OR "time"
    if (date1 === null) {
      return null;
    }

    // else:
    const format2 = format1.toLowerCase();
    let dateFormatted;
    const date2 = new XDate(date1);

    switch (format2) {
      case 'datetime': {
        dateFormatted = date2.toString('dd/MM/yyyy - hh:mm TT');
        return dateFormatted;
      }
      case 'date': {
        dateFormatted = date2.toString('dd/MM/yyyy');
        return dateFormatted;
      }
      case 'time': {
        dateFormatted = date2.toString('hh:mm TT');
        return dateFormatted;
      }
      default:
        return null;
    }
  };

  saveEndingDate = value => {
    let dates = value;
    let ageDate = Moment(dates, 'DD-MM-YYYY').format('YYYY-MM-DD');
    var today = new Date();
    var birthDate = new Date(ageDate);
    var age_now = today.getFullYear() - birthDate.getFullYear();
    var m = today.getMonth() - birthDate.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
      age_now--;
    }
    if (age_now >= 12) {
      this.setState({
        dateOfBirth: value,
      });
    } else {
      this.setState({
        isDateOfBirthError: true,
      });
    }
  };

  renderAvtarList = ({ item, index }) => (
    <TouchableOpacity
      style={{
        height: 80,
        width: 80,
        flex: 1,
        flexDirection: 'column',
        alignSelf: 'center',
        alignContent: 'center',
        justifyContent: 'center',
        alignItems: 'center',
      }}
      onPress={() => {
        this.setState({
          isSelectAvtarDailog: false,
          isAvtarListDailog: false,
          avatarName: item.imageName,
        });
      }}>
      <Image
        style={{
          width: 60,
          alignSelf: 'center',
          alignContent: 'center',
          justifyContent: 'center',
          alignItems: 'center',
          padding: 5,
          height: 60,
          marginTop: 10,
        }}
        resizeMode={'contain'}
        source={{ uri: item.imageName }}
      />
    </TouchableOpacity>
  );
  // ========================= Select State function =========================
  onSelectedItemsChange = selectedState => {
    this.setState({ SelectedStateArray: selectedState });

    const WithOutBrackets = selectedState.toString().replace(/[\[\]']+/g, '');
    this.setState({ _selectedState: WithOutBrackets });
  };

  render() {
    // 1. For the "Shift Start", Initial/Default value for the DateTimePicker
    let defaultShiftStartDateTime = new Date();

    defaultShiftStartDateTime.setDate(defaultShiftStartDateTime.getDate() + 1);
    defaultShiftStartDateTime.setHours(9);
    defaultShiftStartDateTime.setMinutes(0);
    defaultShiftStartDateTime.setSeconds(0);

    // 2. For the "Shift End", Initial/Default value for the DateTimePicker

    let getConvertDate = new Date();
    const year = getConvertDate.getFullYear();
    const month = getConvertDate.getMonth();
    const day = getConvertDate.getDate();
    const defaultShiftEndDateTime = new Date(year - 12, month, day);
    defaultShiftEndDateTime.setDate(getConvertDate.getDate());
    defaultShiftEndDateTime.setHours(17);
    defaultShiftEndDateTime.setMinutes(0);
    defaultShiftEndDateTime.setSeconds(0);



    const {
      showAlert,
      calendarAlert,
      isSelectAvtarDailog,
      idReferralCodeDailog,
      isAvtarListDailog,
      isSuccessUserDailog,
      isErrorSelectedCategory,
      emojiList,
      isSelectEmoticons,
      SelectedStateArray
    } = this.state;
    return (
      <SafeAreaView style={styles.safeAreaViewConainer}>
        <StatusBar backgroundColor={'#2E1730'} />
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollViewStyle}>
          <Image
            style={styles.logoImage}
            resizeMode="contain"
            source={require('../../../assets/icons/splash_logo.png')}
          />

          <ImageBackground
            style={[styles.aboutMeProfilePicImageBg, { marginTop: -25 }]}>
            <Image
              style={styles.profilePicImage}
              resizeMode={'contain'}
              source={
                this.state.avatarName !== ''
                  ? { uri: this.state.avatarName }
                  : this.state.productImageName1 !== ''
                    ? {
                      uri:
                        'data:image/jpeg;base64,' +
                        this.state.productImage1Base64,
                    }
                    : require('../../../assets/icons/icDefaultUser.png')
              }
            />
            {/* resizeMode={'contain'} source={this.state.productImage1Base64 === '' ? { uri: this.state.productImageName1 } : require('../../../assets/icons/ic_profile_pic.png') || this.state.productImageName1 !== '' ? { uri: 'data:image/jpeg;base64,' + this.state.productImage1Base64 } : require('../../../assets/icons/ic_profile_pic.png')} /> */}
            {/* resizeMode={'contain'} source={require('../../../assets/icons/ic_profile_pic.png')} /> */}
          </ImageBackground>
          <TouchableOpacity
            style={styles.picImageButton}
            onPress={() => {
              this.setState({
                isSelectAvtarDailog: true,
              });
            }}>
            <Image
              style={styles.cameraIcon}
              resizeMode={'contain'}
              source={require('../../../assets/icons/ic_camera1.png')}
            />
          </TouchableOpacity>
          <View style={styles.userNameViewError1}>
            <View style={styles.emailView}>
              <TextInput
                placeholder="Email (Optional)"
                ref={ref => (this.ref = ref)}
                inlineImagePadding={100}
                value={this.state.emailId}
                keyboardType="email-address"
                fontFamily="Nunito-Regular"
                underlineColor="transparent"
                activeUnderlineColor="#000000"
                placeholderTextColor="#8A8A8A"
                onChangeText={text => this.setState({ emailId: text })}
                style={styles.aboutMeTextInput}
                allowFontScaling={false}
              />
            </View>
            {this.state.isEmailError === true ? (
              <Text style={styles.validPostcode2} allowFontScaling={false}>
                Enter Email Id
              </Text>
            ) : null}
          </View>
          <View style={[styles.userNameViewError, { marginTop: 8 }]}>
            <TouchableOpacity
              onPress={() => {
                // this.setState({
                //     calendarAlert: true
                // })
                this.fRenderDatePicker('date', 'isToDatePickerVisible');
              }}
              style={styles.emailView}>
              <TextInput
                placeholder="Enter Your DOB"
                inlineImagePadding={100}
                value={
                  this.state.dateOfBirth === ''
                    ? ''
                    : this.fFormatDateTime(this.state.dateOfBirth, 'date')
                }
                keyboardType="default"
                fontFamily="Nunito-Regular"
                underlineColor="transparent"
                activeUnderlineColor="#000000"
                placeholderTextColor="#8A8A8A"
                onChangeText={text => this.setState({ dateOfBirth: text })}
                style={styles.aboutMeTextInput}
                editable={false}
                allowFontScaling={false}
              />
              <TouchableOpacity
                onPress={() => {
                  // this.setState({
                  //     calendarAlert: true
                  // })
                  this.fRenderDatePicker('date', 'isToDatePickerVisible');
                }}>
                <Image
                  style={styles.bioEditIcon}
                  resizeMode={'contain'}
                  source={require('../../../assets/icons/ic_date.png')}
                />
              </TouchableOpacity>
            </TouchableOpacity>
            {this.state.isDateOfBirthError === true && (
              <Text style={styles.validPostcode2} allowFontScaling={false}>
                Please set age limit 12 year old or above
              </Text>
            )}
          </View>
          <Text style={styles.genderTitle} allowFontScaling={false}>
            Gender
          </Text>
          <View style={styles.genderRowView}>
            <TouchableOpacity
              style={{
                flex: 1,
                marginRight: 5,
                backgroundColor:
                  this.state.isMale === true ? 'white' : '#2E1730',
                borderRadius: 20,
                borderWidth: 1,
                borderColor: 'white',
                height: 40,
                width: 80,
                justifyContent: 'center',
              }}
              onPress={() => {
                this.setState({
                  isMale: true,
                  isFemale: false,
                  isNonBinary: false,
                  gender: 'Male',
                });
              }}>
              <Text
                style={{
                  color: this.state.isMale === true ? 'black' : 'white',
                  fontSize: 14,
                  // height: 100,
                  fontFamily: 'Nunito-Regular',
                  textAlign: 'center',
                  alignContent: 'center',
                  alignSelf: 'center',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
                allowFontScaling={false}>
                Male
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={{
                flex: 1,
                backgroundColor:
                  this.state.isFemale === true ? 'white' : '#2E1730',
                borderRadius: 20,
                borderWidth: 1,
                marginRight: 5,
                marginLeft: 5,
                borderColor: 'white',
                height: 40,
                width: 80,
                justifyContent: 'center',
              }}
              onPress={() => {
                this.setState({
                  isMale: false,
                  isFemale: true,
                  isNonBinary: false,
                  gender: 'Female',
                });
              }}>
              <Text
                style={{
                  color: this.state.isFemale === true ? 'black' : 'white',
                  fontSize: 14,
                  // height: 100,
                  fontFamily: 'Nunito-Regular',
                  textAlign: 'center',
                  alignContent: 'center',
                  alignSelf: 'center',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
                allowFontScaling={false}>
                Female
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={{
                flex: 1,
                backgroundColor:
                  this.state.isNonBinary === true ? 'white' : '#2E1730',
                borderRadius: 20,
                borderWidth: 1,
                marginLeft: 5,
                borderColor: 'white',
                height: 40,
                width: 80,
                justifyContent: 'center',
              }}
              onPress={() => {
                this.setState({
                  isMale: false,
                  isFemale: false,
                  isNonBinary: true,
                  gender: 'Nonbinary',
                });
              }}>
              <Text
                style={{
                  color: this.state.isNonBinary === true ? 'black' : 'white',
                  fontSize: 14,
                  // height: 100,
                  fontFamily: 'Nunito-Regular',
                  textAlign: 'center',
                  alignContent: 'center',
                  alignSelf: 'center',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
                allowFontScaling={false}>
                Nonbinary
              </Text>
            </TouchableOpacity>
          </View>
          {/*  ========== language select ui ========== */}
          <View style={{ marginTop: '5%', alignItems: 'center' }}>
            <MultiSelect
              hideTags
              single
              items={states}
              uniqueKey="stateId"
              // uniqueKey="stateName"
              showsVerticalScrollIndicator={false}
              onSelectedItemsChange={text => {
                this.onSelectedItemsChange(text);
              }}
              selectedItems={SelectedStateArray}
              selectText={'Select State'}
              searchInputPlaceholderText="Search State..."
              onChangeInput={text => ''}
              altFontFamily={fontName.Nunito_SemiBold}
              itemFontFamily={fontName.Nunito_SemiBold}
              selectedItemFontFamily={fontName.Nunito_SemiBold}
              fontFamily={fontName.Nunito_SemiBold}
              tagRemoveIconColor={colorName.yellowColor}
              tagTextColor={colorName.yellowColor}
              selectedItemTextColor={colorName.yellowColor}
              selectedItemIconColor={colorName.yellowColor}
              itemTextColor="#000"
              displayKey="stateName"
              textInputProps={{ autoFocus: false }}
              searchIcon={false}
              hideDropdown={true}
              hideSubmitButton={false}
              styleDropdownMenu={styles.useNameUIViewStyle}
              styleDropdownMenuSubsection={styles.useNameUIViewStyle}
              searchInputStyle={{ width: 0, height: 0 }}
              styleListContainer={[
                styles.useNameUIViewStyle,
                {
                  height: screenWidth / 2,
                  marginTop: Platform.OS === 'ios' ? 0 : -20,
                },
              ]}
            />
          </View>
          <View
            style={{
              flexDirection: 'row',
              // width: 350,
              height: 40,
              marginTop: 20,
              alignContent: 'flex-start',
              alignItems: 'flex-start',
              alignSelf: 'flex-start',
            }}>
            <Text
              style={{
                alignContent: 'flex-start',
                alignItems: 'flex-start',
                alignSelf: 'flex-start',
                textAlign: 'center',
                fontFamily: 'Nunito-Regular',
                fontSize: 16,
                color: 'white',
                // flex: 1,
                marginLeft: 25,
              }}
              allowFontScaling={false}>
              Do you have a referral code?
            </Text>
            <View style={{ flex: 1 }} />
            {/* <TouchableOpacity
              style={{ marginRight: 25 }}
              onPress={() => {
                this.setState({ idReferralCodeDailog: true });
              }}>
              <Image
                style={{ width: 25, height: 25, tintColor: 'white' }}
                resizeMode="contain"
                source={require('../../../assets/icons/ic_menu_about.png')}
              />
            </TouchableOpacity> */}
          </View>
          <View style={styles.emailView}>
            <TextInput
              placeholder="Enter a Referral Code"
              // inlineImagePadding={100}
              value={this.state.referralCode}
              keyboardType="default"
              fontFamily="Nunito-Regular"
              underlineColor="transparent"
              activeUnderlineColor="#000000"
              placeholderTextColor="#8A8A8A"
              onChangeText={text => this.setState({ referralCode: text })}
              style={styles.aboutMeTextInput}
              allowFontScaling={false}
            />
          </View>
          <TouchableOpacity
            activeOpacity={0.8}
            style={[styles.loginButton, { flexDirection: 'row' }]}
            onPress={() => {
              this.userRegister();
            }}>
            <Text
              style={[styles.loginButtonText, { flex: 1 }]}
              allowFontScaling={false}>
              Ready to explore
            </Text>
            {showAlert && (
              <ProgressDialog
                onDismiss={() => {
                  this.setState({ showAlert: false });
                }}
                color={'#fff'}
              />
            )}
          </TouchableOpacity>
        </ScrollView>
        {Platform.OS == 'ios' && <KeyboardAvoidingView behavior={'padding'} />}
        {isSelectAvtarDailog && (
          <View style={styles.dailogContainer}>
            <Provider>
              <Portal>
                <Dialog
                  style={{ backgroundColor: 'white' }}
                  visible={true}
                  onDismiss={() =>
                    this.setState({
                      isSelectAvtarDailog: false,
                    })
                  }>
                  <Dialog.Content>
                    <ImageBackground
                      style={{
                        alignSelf: 'center',
                        alignContent: 'center',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                      source={require('../../../assets/icons/ic_dailog_bg.png')}>
                      <Image
                        style={{
                          width: 120,
                          height: 100,
                          alignContent: 'center',
                          alignItems: 'center',
                          alignSelf: 'center',
                        }}
                        resizeMode={'contain'}
                        source={require('../../../assets/icons/ic_avtar_dailog_icon.png')}
                      />
                      <Text
                        style={{
                          fontFamily: 'Nunito-SemiBold',
                          fontSize: 24,
                          alignContent: 'center',
                          alignItems: 'center',
                          alignSelf: 'center',
                          textAlign: 'center',
                          color: '#2E1730',
                          marginTop: 15,
                        }}>
                        Change Display
                      </Text>
                      <TouchableOpacity
                        style={styles.avatarButton}
                        onPress={() => {
                          this.setState({
                            isAvtarListDailog: true,
                            isSelectEmoticons: false,
                          });
                        }}>
                        <Text
                          style={styles.avtarButtonText}
                          allowFontScaling={false}>
                          avatar
                        </Text>
                      </TouchableOpacity>
                      <TouchableOpacity
                        style={styles.avatarButton}
                        onPress={() => {
                          this.setState({
                            isAvtarListDailog: true,
                            isSelectEmoticons: true,
                          });
                        }}>
                        <Text
                          style={styles.avtarButtonText}
                          allowFontScaling={false}>
                          Emoticons
                        </Text>
                      </TouchableOpacity>
                      <TouchableOpacity
                        style={styles.avatarButton}
                        onPress={() => {
                          this.showImagePickerDialog(0);
                        }}>
                        <Text
                          style={styles.avtarButtonText}
                          allowFontScaling={false}>
                          own
                        </Text>
                      </TouchableOpacity>
                    </ImageBackground>
                  </Dialog.Content>
                </Dialog>
              </Portal>
            </Provider>
          </View>
        )}
        {isSuccessUserDailog && (
          <View style={styles.dailogContainer}>
            <Provider>
              <Portal>
                <Dialog
                  visible={true}
                  onDismiss={() =>
                    this.setState({
                      isSuccessUserDailog: false,
                    })
                  }>
                  <Dialog.Content>
                    <ImageBackground
                      style={{
                        alignSelf: 'center',
                        alignContent: 'center',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                      source={require('../../../assets/icons/ic_dailog_bg.png')}>
                      <Image
                        style={{
                          width: 120,
                          height: 100,
                          alignContent: 'center',
                          alignItems: 'center',
                          alignSelf: 'center',
                        }}
                        resizeMode={'contain'}
                        source={require('../../../assets/icons/ic_avtar_dailog_icon.png')}
                      />
                      <Text
                        style={{
                          fontFamily: 'Nunito-SemiBold',
                          fontSize: 24,
                          alignContent: 'center',
                          alignItems: 'center',
                          alignSelf: 'center',
                          textAlign: 'center',
                          color: '#3229BF',
                          marginTop: 15,
                        }}>
                        Congratulations!
                      </Text>
                      <Text
                        style={{
                          fontFamily: 'Nunito-Regular',
                          fontSize: 14,
                          alignContent: 'center',
                          alignItems: 'center',
                          alignSelf: 'center',
                          textAlign: 'center',
                          color: 'black',
                          marginTop: 10,
                        }}>
                        Your account is ready to use. You will be{'\n'}
                        redirected to the in a few{'\n'}seconds..
                      </Text>
                      <View style={{ width: 80, height: 60, marginTop: 20 }}>
                        <SkypeIndicator color="#3229BF" />
                      </View>
                    </ImageBackground>
                  </Dialog.Content>
                </Dialog>
              </Portal>
            </Provider>
          </View>
        )}
        {this.state.imagePicker && (
          <View style={styles.dailogContainer}>
            <Provider>
              <Portal>
                <Dialog
                  visible={this.state.imagePicker}
                  onDismiss={this.hideImagePickerDialog}>
                  <Dialog.Title>Select Image</Dialog.Title>
                  <Dialog.Content>
                    <TouchableOpacity onPress={this.launchImageLibrary}>
                      <View style={styles.rowContainer}>
                        <Image
                          style={styles.image}
                          source={require('../../../assets/icons/ic_gallery.png')}
                        />
                        <Paragraph>Photo Library</Paragraph>
                      </View>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={this.cameraLaunch}>
                      <View style={styles.rowContainer}>
                        <Image
                          style={styles.image}
                          source={require('../../../assets/icons/ic_camera.png')}
                        />
                        <Paragraph>Camera</Paragraph>
                      </View>
                    </TouchableOpacity>
                  </Dialog.Content>
                </Dialog>
              </Portal>
            </Provider>
          </View>
        )}
        {this.state.isToDatePickerVisible &&
          this.fRenderDateTimePicker(
            this.state.isToDatePickerVisible,
            'isToDatePickerVisible',
            'date',
            defaultShiftEndDateTime,

            // This is my function, which saves the selected value to my app's state.
            // YOU NEED TO REPLACE IT WITH SOMETHING RELEVANT TO YOUR APP.
            this.saveEndingDate,
          )}
        {/* <DatePickerDialog ref="dobDialog" onDatePicked={this.onDOBDatePicked.bind(this)} /> */}
        {isAvtarListDailog && (
          <View style={styles.dailogContainer}>
            <Provider>
              <Portal>
                <Modal
                  visible={true}
                  onDismiss={() =>
                    this.setState({
                      isAvtarListDailog: false,
                    })
                  }
                  onRequestClose={() => {
                    this.setState({
                      isAvtarListDailog: false,
                    });
                  }}>
                  <View
                    style={{
                      flexDirection: 'row',
                      marginTop: Platform.OS === 'ios' ? 30 : 0,
                    }}>
                    <Text
                      style={{
                        fontFamily: 'Nunito-SemiBold',
                        fontSize: 16,
                        alignContent: 'flex-start',
                        alignItems: 'flex-start',
                        alignSelf: 'flex-start',
                        textAlign: 'left',
                        color: 'black',
                        marginTop: 15,
                        flex: 1,
                        marginBottom: 15,
                        marginLeft: 15,
                      }}>
                      Select Profile{' '}
                      {isSelectEmoticons ? 'Emoticons' : 'Avatar'}
                    </Text>
                    <TouchableOpacity
                      style={{
                        width: 50,
                        height: 50,
                        justifyContent: 'center',
                      }}
                      onPress={() => {
                        this.setState({
                          isAvtarListDailog: false,
                        });
                      }}>
                      <Image
                        style={{ width: 20, height: 20 }}
                        resizeMode="contain"
                        source={require('../../../assets/icons/close.png')}
                      />
                    </TouchableOpacity>
                  </View>
                  {!isSelectEmoticons && (
                    <FlatList
                      data={this.state.avatarList}
                      renderItem={this.renderAvtarList}
                      keyExtractor={item => `${item.avatarId}`}
                      showsVerticalScrollIndicator={false}
                      windowSize={10}
                      removeClippedSubviews={true}
                      maxToRenderPerBatch={10}
                      updateCellsBatchingPeriod={100}
                      numColumns={3}
                      style={
                        {
                          // marginBottom: 50,
                        }
                      }
                      ItemSeparatorComponent={() => (
                        <View
                          style={{
                            alignContent: 'center',
                            alignItems: 'center',
                            alignSelf: 'center',
                            justifyContent: 'center',
                            // flex: 1,
                          }}
                        />
                      )}
                    />
                  )}
                  {isSelectEmoticons && (
                    <FlatList
                      data={emojiList}
                      renderItem={this.renderAvtarList}
                      keyExtractor={item => `${item.avatarId}`}
                      showsVerticalScrollIndicator={false}
                      windowSize={10}
                      removeClippedSubviews={true}
                      maxToRenderPerBatch={10}
                      updateCellsBatchingPeriod={100}
                      numColumns={3}
                      style={
                        {
                          // marginBottom: 50,
                        }
                      }
                      ItemSeparatorComponent={() => (
                        <View
                          style={{
                            alignContent: 'center',
                            alignItems: 'center',
                            alignSelf: 'center',
                            justifyContent: 'center',
                            // flex: 1,
                          }}
                        />
                      )}
                    />
                  )}
                </Modal>
              </Portal>
            </Provider>
          </View>
        )}
        <SwipeUpDownModal
          modalVisible={idReferralCodeDailog}
          // PressToanimate={true}
          onRequestClose={() => {
            this.closeReferralCodeDailog();
          }}
          ContentModal={
            <TouchableOpacity
              activeOpacity={1}
              style={styles.containerContent}
              onPress={() => {
                this.closeReferralCodeDailog();
              }}>
              <View style={{ flex: 1 }} />
              <View style={{ flex: 1 }} />
              <TouchableOpacity style={styles.containerHeader}>
                <View style={styles.downLineView} />
                <Text style={styles.tagDownTitleText} allowFontScaling={false}>
                  Referral code
                </Text>
                <Text style={styles.repostTitle} allowFontScaling={false}>
                  Do you have a referral code?
                </Text>
                <Text
                  style={{
                    fontFamily: 'Nunito-Regular',
                    fontSize: 14,
                    alignContent: 'flex-start',
                    alignItems: 'flex-start',
                    alignSelf: 'flex-start',
                    textAlign: 'left',
                    color: 'black',
                    marginTop: 15,
                    marginLeft: 20,
                    marginRight: 20,
                  }}>
                  {
                    'Enter a referral code shared with you by your best friend so that they earn points because of you.'
                  }
                </Text>
                <TouchableOpacity
                  style={styles.downDailogReferralButton}
                  onPress={() => {
                    this.setState({
                      idReferralCodeDailog: false,
                    });
                  }}>
                  <Text style={styles.avtarButtonText} allowFontScaling={false}>
                    OK
                  </Text>
                </TouchableOpacity>
              </TouchableOpacity>
            </TouchableOpacity>
          }
          ContentModalStyle={styles.Modal}
          onClose={() => {
            this.closeReferralCodeDailog();
          }}
        />
      </SafeAreaView>
    );
  }
}
