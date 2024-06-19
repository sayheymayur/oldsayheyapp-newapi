import 'react-native-gesture-handler';
import React from 'react';
import {
  SafeAreaView,
  Platform,
  Text,
  AsyncStorage,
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
  TextInput,
  PermissionsAndroid,
  KeyboardAvoidingView,
  BackHandler,
} from 'react-native';
import { Paragraph, Dialog, Portal, Provider } from 'react-native-paper';
import DeviceInfo from 'react-native-device-info';
import SwipeUpDownModal from 'react-native-swipe-modal-up-down';
import axios from 'axios';
import { launchCamera, launchImageLibrary } from 'react-native-image-picker';

import Moment from 'moment/moment';
import DateTimePicker from '@react-native-community/datetimepicker';
import XDate from 'xdate';
import MultiSelect from 'react-native-multiple-select';
import ScreenAnalytics from '../../data/ScreenAnalytics';
import common from '../../data/common';
import ProgressDialog from '../../component/progress_dialog';
import styles from './style';
import Header from '../../component/header';
import NoRecordFound from '../../component/no_record_found';
const { width, height } = Dimensions.get('window');

const screenWidth = Dimensions.get('screen').width;

import { colorName, fontName } from '../../theme/FontColors';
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

export default class EditProfile extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      showAlert: false,
      sessionId: '',
      userId: 0,
      username: '',
      mobileNo: '',
      emailId: '',
      fullName: '',
      dob: '',
      gender: '',
      referralCode: '',
      profilePhoto: '',
      status: 0,
      bio: '',
      isAvatar: false,
      postCount: 0,
      followersCount: 0,
      followingCount: 0,
      userAge: 0,
      imagePicker: false,
      selectImageCounter: 0,
      productImage1Base64: '',
      productImageName1: '',
      productImageName: '',
      imageExtension: '',
      avatarList: [],
      avatarName: '',
      isAvtarListDailog: false,
      isSuccessUserDailog: false,
      isBioError: false,
      isUserFullNameError: false,
      isSelectAvtarDailog: false,
      isSelectEmoticons: false,
      dateOfBirth: '',
      date: new Date(),
      isToDatePickerVisible: false,
      datePickerVisible: false,
      timePickerVisible: false,
      dateOrTimeValue: null,
      isBrandAmbassador: false,
      deviceId: '',
      emojiList: [],
      isMale: false,
      isFemale: false,
      isNonBinary: false,
      stateList: [],
      SelectedStateArray: [],
      _selectedState: '',
    };
    this.back_Button_Press = this.back_Button_Press.bind(this);
  }

  componentDidMount() {
    ScreenAnalytics('EditProfile');

    BackHandler.addEventListener('hardwareBackPress', this.back_Button_Press);

    this.getAvatarList();
    this.buttonClickEventHandler();
    AsyncStorage.getItem('accessToken').then(session => {
      this.setState({
        sessionId: session,
      });
      this.getUserProfile(session);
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

  buttonClickEventHandler = () => {
    let dId = test._W === undefined ? test._z : test._W;
    this.setState({
      deviceId: dId,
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

  getAvatarList() {
    // this.showAlert();
    axios
      .get(`${common.getURL()}sayhey/getAvatarList`, {
        headers: {
          'content-type': 'application/json',
        },
      })
      .then(res => {
        if (res.data.success === true) {
          this.setState({
            avatarList: res.data.data.filter(item => item.isEmoji === false),
            emojiList: res.data.data.filter(item => item.isEmoji === true),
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

  getUserProfile(session) {
    this.showAlert();

    axios
      .get(`${common.getURL()}sayhey/getUserProfile`, {
        headers: {
          'content-type': 'application/json',
          Authorization: `Bearer ${session}`,
        },
      })
      .then(res => {
        if (res.data.success === true) {
          let dates = res.data.data.userData.dob;
          let ageDate = Moment(dates, 'DD-MM-YYYY').format('YYYY-MM-DD');
          var today = new Date();
          var birthDate = new Date(ageDate);
          var age_now = today.getFullYear() - birthDate.getFullYear();
          var m = today.getMonth() - birthDate.getMonth();
          if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
            age_now--;
          }

          this.setState({
            userId: res.data.data.userData.userId,
            username: res.data.data.userData.username,
            password: res.data.data.userData.password,
            mobileNo: res.data.data.userData.mobileNo,
            emailId: res.data.data.userData.emailId,
            fullName: res.data.data.userData.fullName,
            dob: res.data.data.userData.dob,
            gender: res.data.data.userData.gender,
            referralCode: res.data.data.userData.referralCode,
            profilePhoto: res.data.data.userData.profilePhoto,
            status: res.data.data.userData.status,
            bio: res.data.data.userData.bio,
            isAvatar: res.data.data.userData.isAvatar,
            postCount: res.data.data.userData.postCount,
            followersCount: res.data.data.userData.followersCount,
            followingCount: res.data.data.userData.followingCount,
            userAge: age_now,
            showAlert: false,
            dateOfBirth: res.data.data.userData.dob,
            isBrandAmbassador:
              res.data.data.userData.isBrandAmbassador === null
                ? false
                : res.data.data.userData.isBrandAmbassador,
          });

          this.setState({ stateList: res.data.data.stateList });
          this.setState({ _selectedState: res.data.data.userData.stateId });
          // this.setState({ SelectedStateArray: res.data.data.userData.stateId.split(',').map(d => Number(d)) });

          for (let i = 0; i < res.data.data.stateList.length; i++) {
            if (
              res.data.data.stateList[i].stateId ==
              res.data.data.userData.stateId
            ) {
              this.setState({
                SelectedStateArray: res.data.data.stateList[i].stateId
                  .toString()
                  .split(',')
                  .map(Number),
              });
            }
          }

          if (res.data.data.userData.gender == 'Male') {
            this.setState({ isMale: true });
          } else if (res.data.data.userData.gender == 'Female') {
            this.setState({ isFemale: true });
          } else if (res.data.data.userData.gender == 'Nonbinary') {
            this.setState({ isNonBinary: true });
          }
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
    // ImagePicker.launchImageLibrary(options, response => {
    launchImageLibrary(options, response => {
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
      // ImagePicker.launchCamera(options, response => {
      launchCamera(options, response => {
        if (response.didCancel) {
          console.log('User cancelled image picker');
        } else if (response.errorMessage) {
          console.log('ImagePicker Error: ', response.errorMessage);
        } else if (response.assets) {
          
          let imageUri = response?.assets[0]?.uri
          let imageName = response?.assets[0]?.fileName
          let base64 = response?.assets[0]?.base64

          this.setState({
            avatarName: '',
            productImageName: imageUri,
            imagePicker: false,
            productImage1Base64: base64,
            productImageName1: imageName,
            imageExtension: response?.assets[0]?.fileName
              .toString()
              .split('.')[1],
            isSelectAvtarDailog: false,
          });
        }
      });
    }
  };

  userRegister() {
    let newState;
    if (!this.state._selectedState) {
      alert('Please Select State');
      return;
    }

    // if (this.state.fullName === '') {
    //     newState = {
    //         isUserFullNameError: true
    //     }
    // } else
    // if (this.state.bio === '') {
    //     newState = {
    //         isBioError: true,
    //         // isUserFullNameError: false
    //     }
    // } else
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
        isBioError: false,
        // isUserFullNameError: false,
        showAlert: true,
      });
      let avatarUrl = this.state.avatarName.split('/');
      let avatarLength = avatarUrl.length - 1;
      let avatarName = avatarUrl[avatarLength];
      const params = JSON.stringify({
        bio: this.state.bio,
        username: this.state.username,
        fullName: this.state.fullName,
        emailId: this.state.emailId,
        DOB: this.state.dateOfBirth,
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
        stateId: this.state._selectedState,
      });

      // console.log('update profile---------', params);
      axios
        .post(`${common.getURL()}sayhey/registerAboutMe`, params, {
          headers: {
            'content-type': 'application/json',
            Authorization: `Bearer ${this.state.sessionId}`,
          },
        })
        .then(res => {
          if (res.data.success === true) {
            // AsyncStorage.setItem('accessToken', JSON.stringify(res.data.data));

            newState = {
              isSuccessUserDailog: false,
            };
            setTimeout(() => {
              this.setState(newState);
            }, 2000);
            setTimeout(() => {
              this.props.navigation.goBack(null);
              // this.props.navigation.push('UserProfile');

              // this.props.navigation.navigate('ProileSetting', { message: 'edit_profile' });

            }, 2000);
          }
        })
        .catch(err => {
          newState = {
            isSuccessUserDailog: false,
            showAlert: false,
          };
          this.setState(newState);
          Alert.alert(
            'Error',
            err.response.data.message,
            [{ text: 'OK', onPress: () => null }],
            { cancelable: false },
          );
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
        dateOfBirth: Moment(value).format('DD-MM-yyyy'),
      });
    } else {
      this.setState({
        isErrorSelectedCategory: true,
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
        source={{ uri: item.imageName + '?' + new Date() }}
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
      userId,
      username,
      password,
      mobileNo,
      emailId,
      fullName,
      dob,
      gender,
      isBioError,
      isUserFullNameError,
      profilePhoto,
      status,
      bio,
      isAvatar,
      postCount,
      followersCount,
      followingCount,
      userAge,
      isSelectAvtarDailog,
      isSelectEmoticons,
      isAvtarListDailog,
      isSuccessUserDailog,
      avatarName,
      productImageName1,
      productImage1Base64,
      isBrandAmbassador,
      emojiList,
      stateList,
      SelectedStateArray,
    } = this.state;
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
            Edit Profile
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
                        <TouchableOpacity style={styles.headerTalkTouchableOpacity} onPress={() => {
                          
                        }}>
                            <Image style={styles.headerMenuTalkImage}
                                resizeMode={'contain'} source={require('../../../assets/icons/ic_save_profile.png')} />
                        </TouchableOpacity>
                    </View> */}
        </View>
        <View style={styles.userRegisterCardView}>
          <ScrollView showsVerticalScrollIndicator={false}>
            {/* <ImageBackground style={styles.editProfilePicImageBg}> */}
            <Image
              style={styles.editProfilePicImage1}
              resizeMode={Platform.OS === 'ios' ? 'cover' : 'contain'}
              source={
                avatarName !== ''
                  ? { uri: avatarName }
                  : productImageName1 !== ''
                    ? { uri: 'data:image/jpeg;base64,' + productImage1Base64 }
                    : profilePhoto === ''
                      ? require('../../../assets/icons/ic_profile_pic.png')
                      : { uri: profilePhoto }
              }
            />
            {/* </ImageBackground> */}
            <TouchableOpacity
              style={styles.picImageButton1}
              onPress={() => {
                this.setState({
                  isSelectAvtarDailog: true,
                });
              }}>
              <Image
                style={styles.cameraIcon1}
                resizeMode={'contain'}
                source={require('../../../assets/icons/ic_pencile.png')}
              />
            </TouchableOpacity>
            {/* <View style={styles.userNameViewError}> */}
            {/* <Text style={{ fontFamily: 'Nunito-Regular', color: '#565656', fontSize: 14, marginLeft: 20, }} allowFontScaling={false}>Name</Text> */}
            {/* <View style={styles.bioView}>
                                <TextInput
                                    placeholder='Name'
                                    inlineImagePadding={100}
                                    value={fullName}
                                    keyboardType="default"
                                    fontFamily='Nunito-Regular'
                                    underlineColor='transparent'
                                    activeUnderlineColor="#000000"
                                    placeholderTextColor="#8A8A8A"
                                    onChangeText={(text) => this.setState({ fullName: text })}
                                    style={styles.aboutMeTextInput}
                                    allowFontScaling={false}
                                />
                            </View> */}
            {/* <View style={styles.editTextLineView} /> */}
            {/* {isUserFullNameError === true ? <Text style={styles.validPostcode2} allowFontScaling={false}>Enter your name</Text> : null} */}
            {/* </View> */}
            <View style={styles.userNameViewError}>
              {/* <Text style={{ fontFamily: 'Nunito-Regular', color: '#565656', fontSize: 14, marginLeft: 20, }} allowFontScaling={false}>username</Text> */}
              <View style={styles.bioView}>
                <TextInput
                  placeholder="Username"
                  inlineImagePadding={100}
                  value={username}
                  keyboardType="default"
                  fontFamily="Nunito-Regular"
                  underlineColor="transparent"
                  activeUnderlineColor="#000000"
                  editable={true}
                  // selectTextOnFocus={false}
                  placeholderTextColor="#8A8A8A"
                  onChangeText={text => this.setState({ username: text })}
                  style={styles.aboutMeTextInput}
                  allowFontScaling={false}
                />
                {/* <Image style={styles.bioEditIcon} resizeMode={'contain'}
                                    source={require('../../../assets/icons/ic_edit.png')} /> */}
                {/* {isBrandAmbassador == true && (
                  <Image
                    style={styles.userActiveImage}
                    resizeMode="contain"
                    source={require('../../../assets/icons/ic_verified_user.png')}
                  />
                )} */}
              </View>
              {/* <View style={styles.editTextLineView} /> */}
              {/* {this.state.isBioError === true ? <Text style={styles.validPostcode2} allowFontScaling={false}>Enter username</Text> : null} */}
            </View>

            <View style={[styles.userNameViewError, { marginTop: 10 }]}>
              {/* <Text style={{ fontFamily: 'Nunito-Regular', color: '#565656', fontSize: 14, marginLeft: 20, }} allowFontScaling={false}>username</Text> */}
              <View style={styles.bioView}>
                <TextInput
                  placeholder="email (optional)"
                  inlineImagePadding={100}
                  value={emailId}
                  keyboardType="default"
                  fontFamily="Nunito-Regular"
                  underlineColor="transparent"
                  activeUnderlineColor="#000000"
                  editable={true}
                  // selectTextOnFocus={false}
                  placeholderTextColor="#8A8A8A"
                  onChangeText={text => this.setState({ emailId: text })}
                  style={styles.aboutMeTextInput}
                  allowFontScaling={false}
                />
              </View>
            </View>
            {/*  <View style={styles.userNameViewError1}>
                           <Text style={{ fontFamily: 'Nunito-Regular', color: '#565656', fontSize: 14, marginLeft: 20, }} allowFontScaling={false}>Bio</Text> 
                            <View style={styles.bioView}>
                                {/* <Text style={{ fontFamily: 'Nunito-Regular', top: -1, color: 'black', fontSize: 14, left: 10, marginLeft: 5 }} allowFontScaling={false}>|{userAge}|</Text>
                                <TextInput
                                    placeholder='Bio'
                                    inlineImagePadding={100}
                                    value={bio}
                                    keyboardType="default"
                                    fontFamily='Nunito-Regular'
                                    underlineColor='transparent'
                                    activeUnderlineColor="#000000"
                                    placeholderTextColor="#8A8A8A"
                                    onChangeText={(text) => this.setState({ bio: text })}
                                    style={styles.aboutMeTextInput}
                                    allowFontScaling={false}
                                />
                                {/* <Image style={styles.bioEditIcon} resizeMode={'contain'}
                                    source={require('../../../assets/icons/ic_edit.png')} /> 
                            </View>
                            {/* <View style={styles.editTextLineView} /> 
                            {isBioError === true ? <Text style={styles.validPostcode2} allowFontScaling={false}>Enter Bio</Text> : null}
                        </View>*/}
            <View style={[styles.userNameViewError1, { marginTop: 15 }]}>
              <TouchableOpacity
                onPress={() => {
                  // this.setState({
                  //     calendarAlert: true
                  // })
                  this.fRenderDatePicker('date', 'isToDatePickerVisible');
                }}
                style={styles.bioView}>
                <TextInput
                  placeholder="Enter Your DOB"
                  inlineImagePadding={100}
                  value={
                    this.state.dateOfBirth !== ''
                      ? this.state.dateOfBirth
                        .toString()
                        .replace('-', '/')
                        .replace('-', '/')
                      : Moment(this.state.dateOfBirth).format('dd-MM-yyyy')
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
                  Select your date of birth
                </Text>
              )}
            </View>
            <Text style={styles.genderTitle} allowFontScaling={false}>
              Pronouns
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
                  borderColor: 'black',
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
                  borderColor: 'black',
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
                  borderColor: 'black',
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
            {/* <TouchableOpacity style={styles.userNameViewError}>
                            <Text style={{ fontFamily: 'Nunito-Regular', color: 'black', fontSize: 14, marginLeft: 20, }} allowFontScaling={false}>Add link</Text>
                        </TouchableOpacity>
                        <View style={styles.bioView}>
                            <View style={styles.editTextLineView1} />
                        </View> */}
            {/* <TouchableOpacity style={styles.userNameViewError1}>
                            <Text style={{ fontFamily: 'Nunito-Regular', color: '#2E1730', fontSize: 14, marginLeft: 20, }} allowFontScaling={false}>Edit avatar</Text>
                        </TouchableOpacity> */}
            {/* <View style={styles.bioView}>
                            <View style={styles.editTextLineView1} />
                        </View>
                        <TouchableOpacity style={styles.userNameViewError1}>
                            <Text style={{ fontFamily: 'Nunito-Regular', color: '#3229BF', fontSize: 14, marginLeft: 20, }} allowFontScaling={false}>Personal information</Text>
                        </TouchableOpacity> */}

            {/*  ========== language select ui ========== */}
            <View style={{ marginTop: '3%', alignItems: 'center' }}>
              <MultiSelect
                hideTags
                single
                items={stateList}
                uniqueKey="stateId"
                showsVerticalScrollIndicator={false}
                // ref={(component) => { this.multiSelect = component }}
                //   onSelectedItemsChange={onSelectedItemsChange}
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
                // submitButtonColor={colorName.bgPurpleColor}
                // submitButtonText="Submit"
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

            <TouchableOpacity
              style={styles.loginButton}
              onPress={() => {
                this.userRegister();
              }}>
              <Text style={styles.loginButtonText} allowFontScaling={false}>
                Update Profile
              </Text>
            </TouchableOpacity>
          </ScrollView>
        </View>
        {Platform.OS == 'ios' && <KeyboardAvoidingView behavior={'padding'} />}
        {isSelectAvtarDailog && (
          <View style={styles.dailogContainer}>
            <Provider>
              <Portal>
                <Dialog
                  visible={true}
                  style={{ backgroundColor: 'white' }}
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
                      }}>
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
                        style={styles.viewGalleryButton}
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
                        style={styles.viewGalleryButton}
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
                        style={styles.viewGalleryButton}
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
        {isAvtarListDailog && (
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
                    marginTop: Platform.OS === 'ios' ? 44 : 20,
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
                    }}
                    allowFontScaling={false}>
                    Select Profile {isSelectEmoticons ? 'Emoticons' : 'Avatar'}
                  </Text>
                  <TouchableOpacity
                    style={{
                      width: 20,
                      height: 20,
                      marginRight: 20,
                      alignSelf: 'center',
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
        {this.state.imagePicker && (
          <View style={styles.dailogContainer}>
            <Provider>
              <View>
                <Portal>
                  <Dialog
                    style={{ backgroundColor: 'white' }}
                    visible={this.state.imagePicker}
                    onDismiss={this.hideImagePickerDialog}>
                    <Dialog.Title style={{ color: '#2E1730' }}>
                      Select Image
                    </Dialog.Title>
                    <Dialog.Content>
                      <TouchableOpacity onPress={this.launchImageLibrary}>
                        <View style={styles.rowContainer}>
                          <Image
                            style={styles.image}
                            source={require('../../../assets/icons/ic_gallery.png')}
                          />
                          <Paragraph style={{ color: '#2E1730' }}>
                            Photo Library
                          </Paragraph>
                        </View>
                      </TouchableOpacity>
                      <TouchableOpacity onPress={this.cameraLaunch}>
                        <View style={styles.rowContainer}>
                          <Image
                            style={styles.image}
                            source={require('../../../assets/icons/ic_camera.png')}
                          />
                          <Paragraph style={{ color: '#2E1730' }}>
                            Camera
                          </Paragraph>
                        </View>
                      </TouchableOpacity>
                    </Dialog.Content>
                  </Dialog>
                </Portal>
              </View>
            </Provider>
          </View>
        )}
      </SafeAreaView>
    );
  }
}
