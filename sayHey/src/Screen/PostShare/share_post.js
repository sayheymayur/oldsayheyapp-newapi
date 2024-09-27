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
  FlatList,
  Alert,
  PermissionsAndroid,
  BackHandler,
  ToastAndroid,
  AlertIOS,
  KeyboardAvoidingView,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Paragraph, Dialog, Portal, Provider } from 'react-native-paper';
import * as Progress from 'react-native-progress';
import axios from 'axios';
import SwipeUpDownModal from 'react-native-swipe-modal-up-down';
import CameraRollPicker from 'react-native-camera-roll-picker';
import RNFS from 'react-native-fs';
import Moment from 'moment';
import {
  Image as compImages,
  Video,
  getVideoMetaData,
  getRealPath,
} from 'react-native-compressor';
import { MaterialIndicator } from 'react-native-indicators';
import ScreenAnalytics from '../../data/ScreenAnalytics';
import common from '../../data/common';
import SuccessErrorDailog from '../../component/success_error_dailog';
import styles from './style';
import ProgressDialog from '../../component/progress_dialog';
const { width, height } = Dimensions.get('window');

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
        PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE,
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

export default class SharePost extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      accessToken: '',
      moduleType: '',
      showAlert: false,
      isShowPostPeople: false,
      isSelectAnyoneRadio: true,
      isSelectFollowingRadio: false,
      postDescription: '',
      isPostDescriptionError: false,
      selectedImage: [],
      numImage: 0,
      isOpenImageGallery: false,
      selectedVideo: [],
      numVideo: 0,
      isOpenVideoGallery: false,
      selectedImageComp: [],
      selectedVideoComp: [],
      categoryDataList: [],
      tagCategoryListDailog: false,
      tagPeopleListDailog: false,
      subCategoryTagsList: [],
      tagSubCategoryListDailog: false,
      isErrorSelectedImage: false,
      isErrorSelectedCategory: false,
      isErrorPostError: false,
      isErrorSelectedPeople: false,
      isCategoryCreated: false,
      createdMsg: '',
      responseErrorMsg: '',
      ageList: [
        {
          age: '12-20',
          isSelected: false,
        },
        {
          age: '20-30',
          isSelected: false,
        },
        {
          age: '31-40',
          isSelected: false,
        },
        {
          age: '41-50',
          isSelected: false,
        },
        {
          age: '50-above',
          isSelected: false,
        },
      ],
      isAgeDailog: false,
      isAgeError: false,
      selectedTagsName: '',
      selectedSubTagsName: '',
      selectedAgeName: '',
      atleastSelectedOneSubCate: false,
      isCompressImageLoad: false,
      isCompressVideoLoad: false,
      shareWith: 1,
      isAllBlankError: false,
      userId: 1,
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
      postCount: 0,
      followersCount: 0,
      followingCount: 0,
      userAge: 0,
      isDisablePostButton: true,
      followersFollowingList: [],
      selectedTagsPepoles: '',
      selectedTagsPepoleIds: [],
      selectedCategoryItem: '',
      progress: 0,
      indeterminate: true,
      selectedCategoryId: 0,
    };
    this.getSelectedImages = this.getSelectedImages.bind(this);
    this.getSelectedVideo = this.getSelectedVideo.bind(this);
    this.back_Button_Press = this.back_Button_Press.bind(this);
  }

  componentDidMount() {
    ScreenAnalytics('SharePost');

    BackHandler.addEventListener('hardwareBackPress', this.back_Button_Press);
    AsyncStorage.getItem('accessToken').then(session => {
      this.setState({
        accessToken: session,
        moduleType: this.props.route.params.moduleType,
      });
      this.getCategoryList(session);
      this.getUserProfile(session);
    });
  }

  animate() {
    let progress = 0;
    this.setState({ progress });
    setTimeout(() => {
      this.setState({ indeterminate: false });
      setInterval(() => {
        progress += Math.random() / 5;
        if (progress > 1) {
          progress = 1;
        }
        this.setState({ progress: progress });
      }, 500);
    }, 1500);
  }

  componentWillUnmount() {
    BackHandler.removeEventListener(
      'hardwareBackPress',
      this.back_Button_Press,
    );
  }

  back_Button_Press = () => {
    this.state.moduleType === 'home'
      ? this.props.navigation.replace('SayHey')
      : this.props.navigation.replace('CommunityList', {
          isClickOption: this.props.route.params.isClickOption,
          categoryId: 0,
          categoryName: 'All',
        });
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

  closeAgeDailog() {
    this.setState({
      isAgeDailog: false,
    });
  }

  clearAgeDailog() {
    let ageList = JSON.parse(JSON.stringify(this.state.ageList));
    ageList.forEach((ele, index) => {
      ele['isSelected'] = false;
    });
    this.setState({
      ageList: ageList,
      isAgeDailog: false,
      selectedAgeName: '',
    });
  }

  closeTagSubCategoryListDailog() {
    this.setState({
      tagCategoryListDailog: true,
      tagSubCategoryListDailog: false,
    });
  }

  clearTagSubCategoryListDailog() {
    let atleastSelected = false;
    let subCategoryTagsList = JSON.parse(
      JSON.stringify(this.state.subCategoryTagsList),
    );
    subCategoryTagsList.forEach((ele, index) => {
      ele['isSelected'] = false;
    });
    this.setState({
      tagSubCategoryListDailog: false,
      selectedSubTagsName: '',
      subCategoryTagsList: subCategoryTagsList,
      atleastSelectedOneSubCate: atleastSelected,
    });
  }

  closeShowPostTypePeople() {
    this.setState({
      isShowPostPeople: false,
    });
  }

  closeTagCategoryListDailog() {
    this.setState({
      tagCategoryListDailog: false,
    });
  }

  closeTagPeopleListDailog() {
    this.setState({
      tagPeopleListDailog: false,
    });
  }

  postText(text) {
    this.setState({
      postDescription: text,
      isDisablePostButton: text.length > 0 ? false : true,
    });
  }

  clearCategoryList() {
    let categoryDataList = JSON.parse(
      JSON.stringify(this.state.categoryDataList),
    );
    categoryDataList.forEach((ele, index) => {
      ele['isSelected'] = false;
    });
    this.setState({
      categoryDataList: categoryDataList,
      tagCategoryListDailog: true,
      selectedTagsName: '',
      selectedSubTagsName: '',
      subCategoryTagsList: [],
    });
  }

  selectedCategoryNBindSubCategory(item) {
    let categoryDataList = JSON.parse(
      JSON.stringify(this.state.categoryDataList),
    );
    let subCategoryTagsList = [];
    let splitTags = item.tags.toString().split(',');
    let subCategoryTagsListAdded = JSON.parse(
      JSON.stringify(this.state.subCategoryTagsList),
    );
    if (subCategoryTagsListAdded.length !== 0) {
      subCategoryTagsListAdded.forEach((ele, index) => {
        subCategoryTagsList.push({
          categoryId: ele.categoryId,
          subCategoryId: ele.subCategoryId,
          categoryName: ele.categoryName,
          isSelected: ele.isSelected,
        });
      });
    } else {
      splitTags.forEach((items, index) => {
        subCategoryTagsList.push({
          categoryId: item.categoryId,
          subCategoryId: index + 1,
          categoryName: items,
          isSelected: false,
        });
      });
    }
    categoryDataList.forEach((ele, index) => {
      ele['isSelected'] = item.categoryId === ele.categoryId ? true : false;
    });
    this.setState({
      categoryDataList: categoryDataList,
      subCategoryTagsList: subCategoryTagsList,
      // tagSubCategoryListDailog: true,
      tagCategoryListDailog: false,
      selectedTagsName: item.categoryName,
      selectedCategoryId: item.categoryId,
      selectedCategoryItem: item,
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
          let dates = res.data.data.dob;
          let ageDate = Moment(dates, 'DD-MM-YYYY').format('YYYY-MM-DD');
          var today = new Date();
          var birthDate = new Date(ageDate);
          var age_now = today.getFullYear() - birthDate.getFullYear();
          var m = today.getMonth() - birthDate.getMonth();
          if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
            age_now--;
          }
          this.setState({
            // "data": {
            userId: res.data.data.userId,
            username: res.data.data.username,
            mobileNo: res.data.data.mobileNo,
            emailId: res.data.data.emailId,
            fullName: res.data.data.fullName,
            dob: res.data.data.dob,
            gender: res.data.data.gender,
            referralCode: res.data.data.referralCode,
            profilePhoto: res.data.data.profilePhoto,
            status: res.data.data.status,
            bio: res.data.data.bio,
            postCount: res.data.data.postCount,
            followersCount: res.data.data.followersCount,
            followingCount: res.data.data.followingCount,
            userAge: age_now,
            showAlert: false,
          });
          // setTimeout(() => { this.hideAlert(); }, 1000);
          this.getUserFollowersFollowingList(session, res.data.data.userId);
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

  getUserFollowersFollowingList(session, userId) {
    axios
      .get(
        `${common.getURL()}sayhey/getUserFollowers_Following_List/${userId}`,
        {
          headers: {
            'content-type': 'application/json',
            Authorization: `Bearer ${session}`,
          },
        },
      )
      .then(res => {
        if (res.data.success === true) {
          let followersFollowingList = [];
          res.data.data.forEach((items, index) => {
            followersFollowingList.push({
              userId: items.userId,
              username: items.username,
              mobileNo: items.mobileNo,
              emailId: items.emailId,
              fullName: items.fullName,
              dob: items.dob,
              gender: items.gender,
              profilePhoto: items.profilePhoto,
              createdDateTime: items.createdDateTime,
              status: items.status,
              bio: items.bio,
              isAvatar: items.isAvatar,
              postCount: items.postCount,
              followersCount: items.followersCount,
              followingCount: items.followingCount,
              isSelected: false,
            });
          });
          this.setState({
            showAlert: false,
            followersFollowingList: followersFollowingList,
          });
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

  getCategoryList(session) {
    axios
      .get(`${common.getURL()}sayhey/getCategoryList`, {
        headers: {
          'content-type': 'application/json',
          Authorization: `Bearer ${session}`,
        },
      })
      .then(res => {
        if (res.data.success === true) {
          let categoryDataList = [];
          res.data.data.forEach((items, index) => {
            categoryDataList.push({
              categoryDesc: items.categoryDesc,
              categoryId: items.categoryId,
              categoryImage: items.categoryImage,
              categoryName: items.categoryName,
              lastUpdatedDateTime: items.lastUpdatedDateTime,
              status: items.status,
              tags: items.tags,
              isSelected: false,
            });
          });
          this.setState({
            categoryDataList: categoryDataList,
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
          err.response.data.message,
          [{ text: 'OK', onPress: () => null }],
          { cancelable: false },
        );
      });
  }

  compressImages() {
    this.state.selectedImage.forEach(items => {
      let extensions = items.uri.toString().split('.');
      RNFS.readFile(items.uri, 'base64')
        .then(base64String => {
          this.state.selectedImageComp.push({
            uri: items.uri,
            imgExtensions: '.' + extensions[extensions.length - 1],
            base64Image: base64String,
          });
        })
        .catch(err => {});
      // let result = compImages.compress(items.uri, {
      //     maxWidth: 400,
      //     maxHeight: 400,
      //     quality: 0.7,
      // }).then(result => {
      //     let extensions = result.toString().split('.')
      //     // let extensionsCount = extensions.length;

      // })
    });
    this.animate();
    this.setState({
      isOpenImageGallery: false,
      isCompressImageLoad: true,
      isDisablePostButton: true,
    });
    setTimeout(() => {
      this.setState({
        isCompressImageLoad: false,
        selectedImage: this.state.selectedImageComp,
        isDisablePostButton: false,
        selectedVideo: [],
      });
    }, 10000);
  }

  getSelectedImages(images, current) {
    var num = images.length;
    if (num !== 0) {
      this.setState({
        selectedImage: images,
        selectedVideo: [],
        numImage: num,
      });
    } else {
      this.setState({
        numImage: 0,
        selectedImage: [],
        selectedVideo: [],
        selectedImageComp: [],
      });
    }
  }

  notifyMessage(msg) {
    if (Platform.OS === 'android') {
      ToastAndroid.show(msg, ToastAndroid.LONG, ToastAndroid.BOTTOM);
    } else {
      // AlertIOS.alert(msg);
    }
  }

  compressVideo() {
    let compressVideo = '';
    let progressProcess = 0;
    this.state.selectedVideo.forEach(items => {
      const metaData = getVideoMetaData(items.uri).then(videoData => {
        if (videoData.duration < 3 || videoData.duration > 30) {
          this.setState({
            numVideo: 0,
            selectedVideo: [],
            selectedImage: [],
          });
        } else {
          let extensions = items.uri.toString().split('.');
          RNFS.readFile(items.uri, 'base64')
            .then(base64String => {
              this.state.selectedVideoComp.push({
                uri: this.state.numVideo !== 0 ? items.uri : [],
                videoExtension: '.' + extensions[extensions.length - 1],
                base64Video: base64String,
              });
            })
            .catch(err => {});
          // let result = Video.compress(items.uri, {
          //     compressionMethod: 'auto'
          // }, (progress) => {
          //     progressProcess = progress;
          // }).then(result => {
          //     compressVideo = result;

          // })
        }
      });
    });
    this.setState({
      isOpenVideoGallery: false,
      isCompressVideoLoad: true,
      isDisablePostButton: true,
    });
    setTimeout(() => {
      this.setState({
        selectedVideo: this.state.selectedVideoComp,
        selectedImage: [],
        isCompressVideoLoad: false,
        isDisablePostButton: false,
        selectedImageComp: [],
      });
    }, 30000);
  }

  getSelectedVideo(images, current) {
    var num = images.length;
    if (num !== 0) {
      const metaData = getVideoMetaData(images[0].uri).then(videoData => {
        if (videoData.duration < 3 || videoData.duration > 30) {
          this.setState({
            numVideo: 0,
            selectedVideo: [],
            selectedImage: [],
          });
          this.notifyMessage('Please select video duration less than 30s');
        } else {
          this.setState({
            numVideo: num,
            selectedVideo: images,
            selectedImage: [],
          });
        }
      });
    } else {
      this.setState({
        numVideo: 0,
        selectedVideo: [],
        selectedImage: [],
      });
    }
  }

  galleryImageLaunch = () => {
    if (Platform.OS === 'android') {
      let isCameraPermitted = requestCameraPermission();
      let isStoragePermitted = requestExternalWritePermission();
      if (isCameraPermitted && isStoragePermitted) {
        this.setState({
          isOpenImageGallery: true,
          selectedImageComp: [],
        });
      }
    } else {
      this.setState({
        isOpenImageGallery: true,
        selectedImageComp: [],
      });
    }
  };

  galleryVideoLaunch = () => {
    if (Platform.OS === 'android') {
      let isCameraPermitted = requestCameraPermission();
      let isStoragePermitted = requestExternalWritePermission();
      if (isCameraPermitted && isStoragePermitted) {
        this.setState({
          isOpenVideoGallery: true,
        });
      }
    } else {
      this.setState({
        isOpenVideoGallery: true,
        selectedVideo: [],
      });
    }
  };

  removeselectedImage(item) {
    this.setState({
      selectedImage: this.state.selectedImage.filter(
        itemUri => itemUri.uri != item.uri,
      ),
    });
  }

  removeselectedVideo(item) {
    this.setState({
      selectedVideo: this.state.selectedVideo.filter(
        itemUri => itemUri.uri != item.uri,
      ),
    });
  }

  renderAvtarList = ({ item, index }) => (
    <ImageBackground style={styles.avatarListMainImageBackgorund}>
      <ImageBackground
        style={styles.avatarListChildImageBackgorund}
        resizeMode={'contain'}
        source={{ uri: item.uri }}>
        <TouchableOpacity
          style={styles.avatarListButton}
          onPress={() => {
            this.removeselectedImage(item);
          }}>
          <Image
            style={styles.avatarListImage}
            resizeMode={'contain'}
            source={require('../../../assets/icons/ic_clear_image.png')}
          />
        </TouchableOpacity>
        {this.state.isCompressImageLoad && (
          <Progress.Bar
            style={styles.progress}
            progress={this.state.progress}
            indeterminate={this.state.indeterminate}
          />
        )}
        {/* {this.state.isCompressImageLoad && <MaterialIndicator color='#3229BF' />} */}
      </ImageBackground>
    </ImageBackground>
  );

  renderVideoList = ({ item, index }) => (
    <ImageBackground style={styles.avatarListMainImageBackgorund}>
      <ImageBackground
        style={styles.avatarListChildImageBackgorund}
        resizeMode={'contain'}
        source={{ uri: item.uri }}>
        <TouchableOpacity
          style={styles.avatarListButton}
          onPress={() => {
            this.removeselectedVideo(item);
          }}>
          <Image
            style={styles.avatarListImage}
            resizeMode={'contain'}
            source={require('../../../assets/icons/ic_clear_image.png')}
          />
        </TouchableOpacity>
        {this.state.isCompressVideoLoad && (
          <MaterialIndicator color="#3229BF" />
        )}
      </ImageBackground>
    </ImageBackground>
  );

  renderCategoeyList = ({ item, index }) => (
    <TouchableOpacity
      style={styles.tagDownRowView}
      onPress={() => {
        this.selectedCategoryNBindSubCategory(item);
      }}>
      <View style={styles.downRadioImage}>
        {item.isSelected === true && (
          <View style={styles.downSelectRadioImage} />
        )}
      </View>
      {/* <Image style={styles.downRadioImage}
                    resizeMode={'contain'}
                    source={item.isSelected === true ? require('../../../assets/icons/ic_select_radio.png') : require('../../../assets/icons/ic_unselect_radio.png')} /> */}
      <Text style={styles.tagCategoryTitleText} allowFontScaling={false}>
        {item.categoryName}
      </Text>
    </TouchableOpacity>
  );

  renderPeopleList = ({ item, index }) => (
    <TouchableOpacity
      style={styles.postDescListRowView}
      onPress={() => {
        let followersFollowingList = JSON.parse(
          JSON.stringify(this.state.followersFollowingList),
        );
        followersFollowingList.forEach((ele, index) => {
          ele['isSelected'] =
            item.isSelected === true && item.userId === ele.userId
              ? false
              : item.userId === ele.userId
              ? true
              : ele.isSelected;
        });
        this.setState({
          followersFollowingList: followersFollowingList,
        });
      }}>
      <ImageBackground style={styles.postUserDescImageBg}>
        <Image
          style={styles.userPostDescProfilePic}
          resizeMode={'contain'}
          source={
            item.profilePhoto === ''
              ? require('../../../assets/icons/ic_profile_pic.png')
              : { uri: item.profilePhoto }
          }
        />
      </ImageBackground>
      <View style={styles.flexView}>
        <Text style={styles.userDescText} allowFontScaling={false}>
          {item.username}
        </Text>
      </View>
      {/* <Text style={styles.tagCategoryTitleText} allowFontScaling={false}>#{item.categoryName}</Text> */}
      <View style={styles.discussionDetailReplyButton}>
        <Image
          style={styles.downRadioImage}
          resizeMode={'contain'}
          source={
            item.isSelected === true
              ? require('../../../assets/icons/ic_select_radio.png')
              : require('../../../assets/icons/ic_unselect_radio.png')
          }
        />
      </View>
    </TouchableOpacity>
  );

  renderSubCategoeyList = ({ item, index }) => (
    <TouchableOpacity
      style={styles.tagDownRowView}
      onPress={() => {
        let subCategoryTagsList = JSON.parse(
          JSON.stringify(this.state.subCategoryTagsList),
        );
        subCategoryTagsList.forEach((ele, index) => {
          ele['isSelected'] =
            item.isSelected === true && item.subCategoryId === ele.subCategoryId
              ? false
              : ele.subCategoryId === item.subCategoryId
              ? true
              : ele.isSelected;
        });
        this.setState({
          subCategoryTagsList: subCategoryTagsList,
        });
      }}>
      <Text style={styles.tagCategoryTitleText} allowFontScaling={false}>
        #{item.categoryName}
      </Text>
      <View>
        <Image
          style={styles.downRadioImage}
          resizeMode={'contain'}
          source={
            item.isSelected === true
              ? require('../../../assets/icons/ic_select_radio.png')
              : require('../../../assets/icons/ic_unselect_radio.png')
          }
        />
      </View>
    </TouchableOpacity>
  );

  renderAgeList = ({ item, index }) => (
    <TouchableOpacity
      style={styles.tagDownRowView}
      onPress={() => {
        let ageList = JSON.parse(JSON.stringify(this.state.ageList));
        ageList.forEach((ele, index) => {
          ele['isSelected'] =
            item.isSelected === true && item.age === ele.age
              ? false
              : item.age === ele.age
              ? true
              : ele.isSelected;
        });
        this.setState({
          ageList: ageList,
        });
      }}>
      <Text style={styles.tagCategoryTitleText} allowFontScaling={false}>
        {item.age}
      </Text>
      <View>
        <Image
          style={styles.downRadioImage}
          resizeMode={'contain'}
          source={
            item.isSelected === true
              ? require('../../../assets/icons/ic_select_radio.png')
              : require('../../../assets/icons/ic_unselect_radio.png')
          }
        />
      </View>
    </TouchableOpacity>
  );

  SelectedAge() {
    let selectedAge = false;
    let selectedAgeName = [];
    this.state.ageList.forEach(items => {
      if (items.isSelected === true) {
        selectedAge = true;
        selectedAgeName.push(items.age);
      }
    });
    if (selectedAge === false) {
      this.setState({
        isAgeError: true,
        isAgeDailog: false,
      });
    } else {
      this.setState({
        isAgeDailog: false,
        selectedAgeName: selectedAgeName,
      });
    }
  }

  SelectedTags() {
    let atleastSelected = false;
    let selectedSubTagsName = [];
    this.state.subCategoryTagsList.forEach(items => {
      if (items.isSelected === true) {
        atleastSelected = true;
        selectedSubTagsName.push(items.categoryName);
      }
    });
    if (atleastSelected === false) {
      this.setState({
        isErrorSelectedCategory: true,
        tagSubCategoryListDailog: false,
        atleastSelectedOneSubCate: atleastSelected,
      });
    } else {
      this.setState({
        tagSubCategoryListDailog: false,
        selectedSubTagsName: selectedSubTagsName.toString(),
        atleastSelectedOneSubCate: atleastSelected,
      });
    }
  }

  closeHashtag() {
    this.setState({
      tagCategoryListDailog: false,
    });
  }

  SelectedTagPeople() {
    let atleastSelected = false;
    let selectedTagsPepoles = [];
    let selectedTagsPepoleIds = [];
    this.state.followersFollowingList.forEach(items => {
      if (items.isSelected === true) {
        atleastSelected = true;
        selectedTagsPepoles.push(items.username);
        selectedTagsPepoleIds.push(items.userId);
      }
    });
    if (atleastSelected === false) {
      this.setState({
        isErrorSelectedPeople: true,
        tagPeopleListDailog: false,
      });
    } else {
      this.setState({
        tagPeopleListDailog: false,
        selectedTagsPepoles: selectedTagsPepoles.toString(),
        selectedTagsPepoleIds: selectedTagsPepoleIds.toString(),
      });
    }
  }

  createPost() {
    let newState;
    if (this.state.selectedTagsName === '') {
      newState = {
        // isErrorSelectedImage: true,
        isPostDescriptionError: false,
        tagCategoryListDailog: true,
      };
    } else if (this.state.postDescription === '') {
      newState = {
        isErrorSelectedCategory: true,
        isAllBlankError: true,
      };
    } else if (
      this.state.selectedImageComp.length === 0 &&
      this.state.selectedVideoComp.length === 0
    ) {
      newState = {
        isErrorSelectedImage: true,
        isAllBlankError: true,
      };
    }
    // else if (this.state.selectedAgeName === '') {
    //     newState = {
    //         isAgeError: true
    //     }
    // }
    else {
      this.callPostSave();
    }
    this.setState(newState);
  }

  callPostSave() {
    let newState;
    this.showAlert();
    let videoName = '',
      videoExtension = '';
    this.state.selectedVideo.forEach(items => {
      videoName = items.base64Video;
      videoExtension = items.videoExtension;
    });
    let selectedImage = [];
    this.state.selectedImage.forEach(item => {
      selectedImage.push({
        imageName: item.base64Image,
        imageExtension: item.imgExtensions,
      });
    });
    const params = JSON.stringify({
      description: this.state.postDescription,
      shareWith: this.state.shareWith,
      videoName: videoName.toString().replace(']', '').replace('[', ''),
      videoExtension: videoExtension,
      CategoryId: this.state.selectedCategoryId,
      hashTag: this.state.selectedTagsName,
      // "hashTag": this.state.selectedTagsName + ',' + this.state.selectedSubTagsName,
      ageGroup: this.state.selectedAgeName
        .toString()
        .replace(']', '')
        .replace('[', ''),
      imageRequestList: videoName !== '' ? null : selectedImage,
      taggedUserIds: this.state.selectedTagsPepoleIds
        .toString()
        .replace(']', '')
        .replace('[', ''),
      isMood: false,
    });
    axios
      .post(`${common.getURL()}sayhey/createPost`, params, {
        headers: {
          'content-type': 'application/json',
          Authorization: `Bearer ${this.state.accessToken}`,
        },
      })
      .then(res => {
        if (res.data.success === true) {
          // AsyncStorage.setItem('accessToken', JSON.stringify(res.data.data));
          newState = {
            isErrorSelectedCategory: true,
            isCategoryCreated: true,
            createdMsg: res.data.message,
            showAlert: false,
          };
          setTimeout(() => {
            this.setState(newState);
          }, 2000);
        }
      })
      .catch(err => {
        newState = {
          isErrorPostError: true,
          showAlert: false,
          responseErrorMsg: err.response.data.message,
        };
        this.setState(newState);
      });
    this.setState(newState);
  }

  render() {
    const {
      showAlert,
      isShowPostPeople,
      isSelectAnyoneRadio,
      isSelectFollowingRadio,
      postDescription,
      isPostDescriptionError,
      isOpenImageGallery,
      isOpenVideoGallery,
      tagCategoryListDailog,
      tagPeopleListDailog,
      selectedCategoryItem,
      categoryDataList,
      isErrorPostError,
      responseErrorMsg,
      subCategoryTagsList,
      tagSubCategoryListDailog,
      isErrorSelectedCategory,
      isErrorSelectedPeople,
      isCategoryCreated,
      createdMsg,
      ageList,
      isAgeDailog,
      isAgeError,
      selectedTagsName,
      selectedTagsPepoles,
      selectedSubTagsName,
      selectedAgeName,
      followersFollowingList,
      isErrorSelectedImage,
      shareWith,
      isAllBlankError,
      fullName,
      profilePhoto,
      isDisablePostButton,
    } = this.state;
    return (
      <SafeAreaView style={styles.safeAreaViewConainer}>
        <StatusBar backgroundColor={'#2E1730'} />
        <View style={styles.headerViewContainer}>
          <TouchableOpacity
            onPress={() => {
              // this.props.navigation.replace('SayHey');
              this.back_Button_Press();
            }}>
            <Image
              style={styles.closeImage}
              resizeMode={'contain'}
              source={require('../../../assets/icons/ic_arrow_left.png')}
            />
          </TouchableOpacity>
          <Text style={styles.issueTitelText} allowFontScaling={false}>
            Share post
          </Text>
          {/* <TouchableOpacity style={{ opacity: isDisablePostButton === true ? 0.5 : 1, }}
                            disabled={isDisablePostButton ? true : false}
                            activeOpacity={0.5}
                            onPress={() => {
                                isDisablePostButton === false ? this.createPost() : null
                            }}>
                            <Text style={styles.postTitelText} allowFontScaling={false}>Post</Text>
                        </TouchableOpacity> */}
        </View>
        <View style={styles.userRegisterCardView}>
          <View style={styles.imageProfileView}>
            <ImageBackground style={styles.aboutMeProfilePicImageBg}>
              <Image
                style={styles.profilePicImage}
                resizeMode={'contain'}
                source={
                  profilePhoto === ''
                    ? require('../../../assets/icons/ic_profile_pic.png')
                    : { uri: this.state.profilePhoto }
                }
              />
              {/* resizeMode={'contain'} source={this.state.productImage1Base64 === '' ? { uri: this.state.productImageName1 } : require('../../../assets/icons/ic_profile_pic.png') || this.state.productImageName1 !== '' ? { uri: 'data:image/jpeg;base64,' + this.state.productImage1Base64 } : require('../../../assets/icons/ic_profile_pic.png')} /> */}
              {/* resizeMode={'contain'} source={require('../../../assets/icons/ic_profile_pic.png')} /> */}
            </ImageBackground>
            <View style={styles.postColumnContainer}>
              <View style={styles.rowViewContainer}>
                <TouchableOpacity
                  style={styles.profileTitleText}
                  activeOpacity={0.5}
                  onPress={() => {
                    this.setState({
                      isShowPostPeople: true,
                    });
                  }}>
                  {/* <Text style={styles.userNameText} allowFontScaling={false}>{fullName}</Text> */}
                  <View style={styles.postGlobleView}>
                    {/* <Image style={styles.postGlobImage}
                                        resizeMode={'contain'}
                                        source={isSelectAnyoneRadio === true ? require('../../../assets/icons/ic_globe_post.png') : require('../../../assets/icons/ic_post_follow.png')} /> */}
                    <Text style={styles.postText} allowFontScaling={false}>
                      {isSelectAnyoneRadio === true ? 'Anyone' : 'Following'}
                    </Text>
                    <Image
                      style={styles.postGlobDownImage}
                      resizeMode={'contain'}
                      source={require('../../../assets/icons/ic_glob_post_down.png')}
                    />
                  </View>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.postInGlobleView}
                  activeOpacity={0.5}
                  onPress={() => {
                    this.clearCategoryList();
                  }}>
                  {/* <Text style={styles.userNameText} allowFontScaling={false}>{fullName}</Text> */}
                  {/* <View style={styles.postGlobleView}> */}
                  {/* <Image style={styles.postGlobImage}
                                        resizeMode={'contain'}
                                        source={isSelectAnyoneRadio === true ? require('../../../assets/icons/ic_globe_post.png') : require('../../../assets/icons/ic_post_follow.png')} /> */}
                  <Text
                    style={styles.postText}
                    numberOfLines={1}
                    ellipsizeMode={'tail'}
                    allowFontScaling={false}>
                    {selectedTagsName === '' ? 'Post in' : selectedTagsName}
                  </Text>
                  <Image
                    style={styles.postGlobDownImage}
                    resizeMode={'contain'}
                    source={require('../../../assets/icons/ic_glob_post_down.png')}
                  />
                  {/* </View> */}
                </TouchableOpacity>
              </View>
              <View style={styles.userNameViewError}>
                <View style={styles.userRegisterView}>
                  <TextInput
                    placeholder="What do you want to talk about? use hashtags for more reach"
                    value={postDescription}
                    keyboardType="default"
                    fontFamily="Nunito-Regular"
                    underlineColor="transparent"
                    activeUnderlineColor="#0000000"
                    placeholderTextColor="#8A8A8A"
                    multiline
                    onChangeText={text => this.postText(text)}
                    style={styles.userMobileRegisterTextInput}
                    allowFontScaling={false}
                  />
                </View>
                {isPostDescriptionError === true ? (
                  <Text style={styles.validPostcode} allowFontScaling={false}>
                    Enter want to talk about
                  </Text>
                ) : null}
              </View>
              {/* <View style={{ flexDirection: 'row', marginTop: selectedTagsName === '' ? 0 : 10, marginBottom: selectedTagsName === '' ? 0 : 10, width: 120, }}>
                                <TouchableOpacity activeOpacity={1} onPress={() => {
                                    this.selectedCategoryNBindSubCategory(selectedCategoryItem)
                                }}>
                                    <Text style={styles.postTagNAgeSelectedText} allowFontScaling={false}>{selectedTagsName === '' ? '' : '' + selectedTagsName}</Text>
                                </TouchableOpacity>
                                <TouchableOpacity activeOpacity={.7} onPress={() => {
                                    this.setState({
                                        tagSubCategoryListDailog: true,
                                    })
                                }}>
                                    <Text style={styles.postSubTagSelectedText} allowFontScaling={false}>{selectedSubTagsName !== '' && '- #' + selectedSubTagsName.toString().replace(/,/g, ', #')}</Text>
                                </TouchableOpacity>
                            </View> */}
              <View style={styles.rowViewContainer}>
                <TouchableOpacity
                  activeOpacity={0.7}
                  style={styles.addPohotView}
                  onPress={() => {
                    this.galleryImageLaunch();
                  }}>
                  <Image
                    style={styles.addPhotoImage}
                    resizeMode={'contain'}
                    source={require('../../../assets/icons/ic_post_add_photo.png')}
                  />
                  <Text style={styles.addPhotoText} allowFontScaling={false}>
                    Add Photo
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  activeOpacity={0.7}
                  style={styles.addPohotView}
                  onPress={() => {
                    this.galleryVideoLaunch();
                  }}>
                  <Image
                    style={styles.addPhotoImage}
                    resizeMode={'contain'}
                    source={require('../../../assets/icons/ic_post_add_video.png')}
                  />
                  <Text style={styles.addPhotoText} allowFontScaling={false}>
                    Take Video
                  </Text>
                </TouchableOpacity>
              </View>
              {this.state.selectedImage.length !== 0 ? (
                <FlatList
                  data={this.state.selectedImage}
                  renderItem={this.renderAvtarList}
                  // keyExtractor={(item) => `${item.uri}`}
                  windowSize={10}
                  removeClippedSubviews={true}
                  maxToRenderPerBatch={10}
                  updateCellsBatchingPeriod={100}
                  showsVerticalScrollIndicator={false}
                  numColumns={3}
                  style={{
                    marginRight: 5,
                    marginTop: 10,
                    marginBottom: 5,
                  }}
                  ItemSeparatorComponent={() => (
                    <View style={styles.flatListChildView} />
                  )}
                />
              ) : null}
              {this.state.selectedVideo.length != 0 && (
                <FlatList
                  data={this.state.selectedVideo}
                  renderItem={this.renderVideoList}
                  // keyExtractor={(item) => `${item.uri}`}
                  showsVerticalScrollIndicator={false}
                  windowSize={10}
                  removeClippedSubviews={true}
                  maxToRenderPerBatch={10}
                  updateCellsBatchingPeriod={100}
                  numColumns={3}
                  style={{
                    marginRight: 5,
                    marginTop: 10,
                    marginBottom: 5,
                  }}
                  ItemSeparatorComponent={() => (
                    <View style={styles.flatListChildView} />
                  )}
                />
              )}
              <TouchableOpacity
                style={styles.loginButton}
                disabled={isDisablePostButton ? true : false}
                activeOpacity={0.5}
                onPress={() => {
                  isDisablePostButton === false ? this.createPost() : null;
                }}>
                <Text style={styles.loginButtonText} allowFontScaling={false}>
                  Post
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
        {Platform.OS == 'ios' && <KeyboardAvoidingView behavior={'padding'} />}
        {isErrorSelectedImage && (
          <View style={styles.dailogContainer}>
            <SuccessErrorDailog
              onDismiss={() => {
                this.setState({
                  isAgeError: false,
                  isErrorSelectedImage: false,
                });
              }}
              titleMsg={isCategoryCreated === true ? 'Success' : 'Warning'}
              imagePath={
                isCategoryCreated === true
                  ? require('../../../assets/icons/check_circle.gif')
                  : require('../../../assets/icons/ic_cancel.gif')
              }
              responseMessage={'Add atleast one image or video'}
              onPress={() => {
                isCategoryCreated === true
                  ? setTimeout(() => {
                      this.props.navigation.replace('SayHey');
                    }, 100)
                  : isErrorSelectedImage == true &&
                    this.setState({
                      isErrorSelectedImage: false,
                    });
              }}
            />
          </View>
        )}
        {/* <View style={styles.rowViewContainer}>
                    <TouchableOpacity activeOpacity={.7} style={styles.postTagTouchableOpacity} onPress={() => {
                        this.clearCategoryList();
                    }}>
                        <Text style={styles.postTagNAgeText} allowFontScaling={false}>#Tag</Text>
                    </TouchableOpacity>
                    <TouchableOpacity activeOpacity={.7} style={styles.postAgeTouchableOpacity} onPress={() => {
                        this.setState({
                            isAgeDailog: true,
                        })
                    }}>
                        <Text style={styles.postTagNAgeText} allowFontScaling={false}>Age{selectedAgeName === '' ? '' : ' : ' + selectedAgeName}</Text>
                    </TouchableOpacity>
                </View> */}

        {/* <TouchableOpacity activeOpacity={.7} style={styles.postTagTouchableOpacity} onPress={() => {
                    this.setState({
                        tagPeopleListDailog: true,
                        selectedTagsPepoles: ''
                    })
                }}>
                    <Text style={styles.postTagNAgeText} allowFontScaling={false}>Tag people</Text>
                </TouchableOpacity> */}
        {/* <Text style={styles.postSelectedPeopleText} allowFontScaling={false}>{selectedTagsPepoles}</Text> */}

        {/* {
                    isAgeError &&
                    <SuccessErrorDailog onDismiss={() => {
                        this.setState({
                            isAgeError: false,
                        })
                    }}
                        titleMsg={isCategoryCreated === true ? "Success" : "Warning"}
                        imagePath={isCategoryCreated === true ? require('../../../assets/icons/check_circle.gif') : require('../../../assets/icons/ic_cancel.gif')}
                        responseMessage={isCategoryCreated === true ? createdMsg : isAgeError === true ? "Select age" : isErrorSelectedImage === true ? "Select atleast add 1 tags" : "Add atleast one image or video"}
                        onPress={() => {
                            this.setState({
                                isAgeError: false,
                                isAgeDailog: true
                            })
                        }} />
                } */}
        {isErrorSelectedCategory && (
          <View style={styles.dailogContainer}>
            <SuccessErrorDailog
              onDismiss={() => {
                this.setState({
                  isErrorSelectedCategory: false,
                });
              }}
              titleMsg={isCategoryCreated === true ? 'Success' : 'Warning'}
              imagePath={
                isCategoryCreated === true
                  ? require('../../../assets/icons/check_circle.gif')
                  : require('../../../assets/icons/ic_cancel.gif')
              }
              responseMessage={
                isCategoryCreated === true
                  ? createdMsg
                  : 'Please enter Description'
              }
              onPress={() => {
                isCategoryCreated === true
                  ? setTimeout(() => {
                      // this.props.navigation.replace("SayHey");
                      this.back_Button_Press();
                    }, 100)
                  : this.setState({
                      isErrorSelectedCategory: false,
                      tagSubCategoryListDailog:
                        isAllBlankError === true ? false : true,
                    });
              }}
            />
          </View>
        )}
        {isErrorPostError && (
          <View style={styles.dailogContainer}>
            <SuccessErrorDailog
              onDismiss={() => {
                this.setState({
                  isErrorPostError: false,
                });
              }}
              titleMsg={'Warning'}
              imagePath={require('../../../assets/icons/ic_cancel.gif')}
              responseMessage={responseErrorMsg}
              onPress={() => {
                this.setState({
                  isErrorPostError: false,
                });
              }}
            />
          </View>
        )}
        {/* {
                    isErrorSelectedPeople &&
                    <SuccessErrorDailog onDismiss={() => {
                        this.setState({
                            isErrorSelectedPeople: false,
                        })
                    }}
                        titleMsg={"Warning"}
                        imagePath={require('../../../assets/icons/ic_cancel.gif')}
                        responseMessage={"Please select atleast one people to tag"}
                        onPress={() => {
                            this.setState({
                                isErrorSelectedPeople: false,
                            })
                        }} />
                } */}
        {showAlert && (
          <ProgressDialog
            onDismiss={() => {
              this.setState({ showAlert: false });
            }}
            color={'#2E1730'}
          />
        )}
        {isOpenImageGallery && (
          <Provider>
            <View>
              <Portal>
                <Modal
                  onRequestClose={() => {
                    this.setState({
                      isOpenImageGallery: false,
                    });
                  }}>
                  <View style={styles.rowViewContainer}>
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
                      Add a photo ({this.state.numImage})
                    </Text>
                    <TouchableOpacity
                      style={{ width: 50, height: 50 }}
                      onPress={() => {
                        this.compressImages();
                      }}>
                      <Image
                        style={{ width: 40, height: 40 }}
                        resizeMode="contain"
                        source={require('../../../assets/icons/ic_cate_selected.png')}
                      />
                    </TouchableOpacity>
                  </View>
                  <View
                    style={{
                      backgroundColor: 'grey',
                      height: 1,
                      marginTop: 5,
                      marginBottom: 15,
                    }}
                  />
                  <CameraRollPicker
                    groupTypes="SavedPhotos"
                    maximum={10}
                    selected={this.state.selectedImage}
                    assetType="Photos"
                    imagesPerRow={3}
                    imageMargin={5}
                    callback={this.getSelectedImages}
                  />
                </Modal>
              </Portal>
            </View>
          </Provider>
        )}
        {isOpenVideoGallery && (
          <Provider>
            <View>
              <Portal>
                <Modal
                  onRequestClose={() => {
                    this.setState({
                      isOpenVideoGallery: false,
                    });
                  }}>
                  <View style={{ flexDirection: 'row' }}>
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
                      Take a video ({this.state.numVideo})
                    </Text>
                    <TouchableOpacity
                      style={{ width: 50, height: 50 }}
                      onPress={() => {
                        this.compressVideo();
                      }}>
                      <Image
                        style={{ width: 40, height: 40 }}
                        resizeMode="contain"
                        source={require('../../../assets/icons/ic_cate_selected.png')}
                      />
                    </TouchableOpacity>
                  </View>
                  <View
                    style={{
                      backgroundColor: 'grey',
                      height: 1,
                      marginTop: 5,
                      marginBottom: 15,
                    }}
                  />
                  <CameraRollPicker
                    groupTypes="SavedPhotos"
                    maximum={1}
                    selected={this.state.selectedVideo}
                    assetType="Videos"
                    imagesPerRow={3}
                    imageMargin={5}
                    callback={this.getSelectedVideo}
                  />
                </Modal>
              </Portal>
            </View>
          </Provider>
        )}
        {/* /* { <SwipeUpDownModal
                    modalVisible={tagPopupDailog}
                    // PressToanimate={true}
                    onRequestClose={() => {
                        this.setState({
                            tagPopupDailog: false
                        })
                    }}
                    ContentModal={
                        <View style={styles.containerContent}>
                            <View style={{ flex: 1, }} />
                            <View style={{ flex: 1, }} />
                            <View style={styles.containerHeader}>
                                <View style={styles.downLineView} />
                                <Text style={styles.tagDownTitleText}>Tag</Text>
                                <TouchableOpacity style={styles.downRowView} onPress={() => {
                                    this.setState({
                                        tagCategoryListDailog: true,
                                        tagPopupDailog: false
                                    })
                                }}>
                                    <View style={styles.downAnyoneView}>
                                        <Text style={styles.anyoneTitle} allowFontScaling={false}>Add hashtag</Text>
                                    </View>
                                    <Image style={styles.downRadioImage}
                                        resizeMode={'contain'}
                                        source={require('../../../assets/icons/ic_next_icon.png')} />
                                </TouchableOpacity>
                                <TouchableOpacity style={styles.addTagDownRowView} onPress={() => {
                                    this.setState({
                                        tagPeopleListDailog: true,
                                        tagPopupDailog: false
                                    })
                                }}>
                                    <View style={styles.downAnyoneView}>
                                        <Text style={styles.anyoneTitle} allowFontScaling={false}>Tag people</Text>
                                    </View>
                                    <Image style={styles.downRadioImage}
                                        resizeMode={'contain'}
                                        source={require('../../../assets/icons/ic_next_icon.png')} />
                                </TouchableOpacity>
                            </View>
                        </View>
                    }
                    ContentModalStyle={styles.Modal}
                    onClose={() => {
                        this.setState({
                            tagPopupDailog: false
                        })
                    }} /> } */}
        <SwipeUpDownModal
          modalVisible={isShowPostPeople}
          // PressToanimate={true}
          onRequestClose={() => {
            this.closeShowPostTypePeople();
          }}
          ContentModal={
            <TouchableOpacity
              activeOpacity={1}
              style={styles.containerContent}
              onPress={() => {
                this.closeShowPostTypePeople();
              }}>
              <View style={styles.flexView} />
              <View style={styles.flexView} />
              <TouchableOpacity
                activeOpacity={1}
                style={styles.containerHeader}>
                <View style={styles.downLineView} />
                <Text style={styles.radioTitleText}>
                  Who can see this post?
                </Text>
                <Text style={styles.radioTitleText1}>
                  Your post will be visible on feed, on your profile and{'\n'}in
                  search results.
                </Text>
                <View style={styles.downRowView}>
                  <Image
                    style={styles.downGlogImage}
                    resizeMode={'contain'}
                    source={require('../../../assets/icons/ic_globe_post.png')}
                  />
                  <View style={styles.downAnyoneView}>
                    <Text style={styles.anyoneTitle} allowFontScaling={false}>
                      Anyone
                    </Text>
                    <Text
                      style={styles.anyoneSubTitle}
                      allowFontScaling={false}>
                      Anyone on or of Sayhey
                    </Text>
                  </View>
                  <TouchableOpacity
                    onPress={() => {
                      this.setState({
                        isSelectAnyoneRadio: true,
                        isSelectFollowingRadio: false,
                        shareWith: 1,
                      });
                    }}>
                    <Image
                      style={styles.downRadioImage}
                      resizeMode={'contain'}
                      source={
                        isSelectAnyoneRadio === true
                          ? require('../../../assets/icons/ic_select_radio.png')
                          : require('../../../assets/icons/ic_unselect_radio.png')
                      }
                    />
                  </TouchableOpacity>
                </View>
                <View style={styles.downRowView1}>
                  <Image
                    style={styles.downGlogImage}
                    resizeMode={'contain'}
                    source={require('../../../assets/icons/ic_post_follow.png')}
                  />
                  <View style={styles.downAnyoneView}>
                    <Text style={styles.anyoneTitle} allowFontScaling={false}>
                      Following
                    </Text>
                    <Text
                      style={styles.anyoneSubTitle}
                      allowFontScaling={false}>
                      Following on or of Sayhey
                    </Text>
                  </View>
                  <TouchableOpacity
                    onPress={() => {
                      this.setState({
                        isSelectAnyoneRadio: false,
                        isSelectFollowingRadio: true,
                        shareWith: 2,
                      });
                    }}>
                    <Image
                      style={styles.downRadioImage}
                      resizeMode={'contain'}
                      source={
                        isSelectFollowingRadio === true
                          ? require('../../../assets/icons/ic_select_radio.png')
                          : require('../../../assets/icons/ic_unselect_radio.png')
                      }
                    />
                  </TouchableOpacity>
                </View>
              </TouchableOpacity>
            </TouchableOpacity>
          }
          ContentModalStyle={styles.Modal}
          onClose={() => {
            this.closeShowPostTypePeople();
          }}
        />
        <SwipeUpDownModal
          modalVisible={tagCategoryListDailog}
          // PressToanimate={true}
          onRequestClose={() => {
            this.closeTagCategoryListDailog();
          }}
          ContentModal={
            <TouchableOpacity
              activeOpacity={1}
              style={styles.containerContent}
              onPress={() => {
                this.closeTagCategoryListDailog();
              }}>
              <View style={styles.flexView} />
              <View style={styles.flexView} />
              <TouchableOpacity
                activeOpacity={1}
                style={styles.containerHeader}>
                <View style={styles.downLineView} />
                <View style={styles.rowViewContainer}>
                  <Text style={styles.subTagDownTitleText}>Add hashtag</Text>
                  {/* <TouchableOpacity onPress={() => {
                                        this.closeHashtag()
                                    }}>
                                        <Image style={styles.downDoneImage}
                                            resizeMode={'contain'} source={require('../../../assets/icons/ic_cate_selected.png')} />
                                    </TouchableOpacity> */}
                </View>
                <FlatList
                  data={categoryDataList}
                  windowSize={10}
                  removeClippedSubviews={true}
                  maxToRenderPerBatch={10}
                  updateCellsBatchingPeriod={100}
                  renderItem={this.renderCategoeyList}
                  keyExtractor={item => `${item.categoryId}`}
                  showsVerticalScrollIndicator={false}
                  numColumns={1}
                  style={
                    {
                      // marginBottom: 50,
                    }
                  }
                  ItemSeparatorComponent={() => (
                    <View style={styles.flatListChildView} />
                  )}
                />
              </TouchableOpacity>
            </TouchableOpacity>
          }
          ContentModalStyle={styles.Modal}
          onClose={() => {
            this.closeTagCategoryListDailog();
          }}
        />
        {/* <SwipeUpDownModal
                    modalVisible={tagSubCategoryListDailog}
                    // PressToanimate={true}
                    onRequestClose={() => {
                        this.closeTagSubCategoryListDailog();
                    }}
                    ContentModal={
                        <TouchableOpacity activeOpacity={1} style={styles.containerContent} onPress={() => {
                            this.closeTagSubCategoryListDailog();
                        }}>
                            <View style={styles.flexView} />
                            <View style={styles.flexView} />
                            <TouchableOpacity activeOpacity={1} style={styles.containerHeader}>
                                <View style={styles.downLineView} />
                                <View style={styles.rowViewContainer}>
                                    <Text style={styles.subTagDownTitleText}>{selectedTagsName}</Text>
                                    <TouchableOpacity onPress={() => {
                                        this.clearTagSubCategoryListDailog();
                                    }}>
                                        <Image style={styles.downCloseImage}
                                            resizeMode={'contain'} source={require('../../../assets/icons/ic_post_close.png')} />
                                    </TouchableOpacity>
                                    <TouchableOpacity onPress={() => {
                                        this.SelectedTags()
                                    }}>
                                        <Image style={styles.downDoneImage}
                                            resizeMode={'contain'} source={require('../../../assets/icons/ic_cate_selected.png')} />
                                    </TouchableOpacity>
                                </View>
                                <FlatList
                                    data={subCategoryTagsList}
                                    renderItem={this.renderSubCategoeyList}
                                    windowSize={10}
                                    removeClippedSubviews={true}
                                    maxToRenderPerBatch={10}
                                    updateCellsBatchingPeriod={100}
                                    keyExtractor={(item) => `${item.subCategoryId}`}
                                    showsVerticalScrollIndicator={false}
                                    numColumns={1}
                                    style={{
                                        // marginBottom: 50,
                                    }}
                                    ItemSeparatorComponent={() =>
                                        <View style={styles.flatListChildView} />
                                    } />
                            </TouchableOpacity>
                        </TouchableOpacity>
                    }
                    ContentModalStyle={styles.Modal}
                    onClose={() => {
                        this.closeTagSubCategoryListDailog();
                    }} /> */}
        <SwipeUpDownModal
          modalVisible={isAgeDailog}
          onRequestClose={() => {
            this.closeAgeDailog();
          }}
          ContentModal={
            <TouchableOpacity
              activeOpacity={1}
              style={styles.containerContent}
              onPress={() => {
                this.closeAgeDailog();
              }}>
              <View style={styles.flexView} />
              <View style={styles.flexView} />
              <TouchableOpacity
                activeOpacity={1}
                style={styles.containerHeader}>
                <View style={styles.downLineView} />
                <View style={styles.rowViewContainer}>
                  <Text style={styles.subTagDownTitleText}>Select age</Text>
                  <TouchableOpacity
                    onPress={() => {
                      this.clearAgeDailog();
                    }}>
                    <Image
                      style={styles.downCloseImage}
                      resizeMode={'contain'}
                      source={require('../../../assets/icons/ic_post_close.png')}
                    />
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => {
                      this.SelectedAge();
                    }}>
                    <Image
                      style={styles.downDoneImage}
                      resizeMode={'contain'}
                      source={require('../../../assets/icons/ic_cate_selected.png')}
                    />
                  </TouchableOpacity>
                </View>
                <FlatList
                  data={ageList}
                  renderItem={this.renderAgeList}
                  // keyExtractor={(item) => `${item.subCategoryId}`}
                  windowSize={10}
                  removeClippedSubviews={true}
                  maxToRenderPerBatch={10}
                  updateCellsBatchingPeriod={100}
                  showsVerticalScrollIndicator={false}
                  numColumns={1}
                  style={
                    {
                      // marginBottom: 50,
                    }
                  }
                  ItemSeparatorComponent={() => (
                    <View style={styles.flatListChildView} />
                  )}
                />
              </TouchableOpacity>
            </TouchableOpacity>
          }
          ContentModalStyle={styles.Modal}
          onClose={() => {
            this.closeAgeDailog();
          }}
        />
        <SwipeUpDownModal
          modalVisible={tagPeopleListDailog}
          // PressToanimate={true}
          onRequestClose={() => {
            this.closeTagPeopleListDailog();
          }}
          ContentModal={
            <TouchableOpacity
              activeOpacity={0.7}
              style={styles.containerContent}
              onPress={() => {
                this.closeTagPeopleListDailog();
              }}>
              <View style={styles.flexView} />
              <View style={styles.flexView} />
              <TouchableOpacity
                activeOpacity={1}
                style={styles.containerHeader}>
                <View style={styles.downLineView} />
                <View style={styles.rowViewContainer}>
                  <Text style={styles.subTagDownTitleText}>Tag people</Text>
                  <TouchableOpacity
                    onPress={() => {
                      this.SelectedTagPeople();
                    }}>
                    <Image
                      style={styles.downDoneImage}
                      resizeMode={'contain'}
                      source={require('../../../assets/icons/ic_cate_selected.png')}
                    />
                  </TouchableOpacity>
                </View>
                <FlatList
                  data={followersFollowingList}
                  renderItem={this.renderPeopleList}
                  keyExtractor={item => `${item.userId}`}
                  windowSize={10}
                  removeClippedSubviews={true}
                  maxToRenderPerBatch={10}
                  updateCellsBatchingPeriod={100}
                  showsVerticalScrollIndicator={false}
                  numColumns={1}
                  style={{
                    // marginBottom: 50,
                    marginTop: 10,
                    marginBottom: 60,
                  }}
                  ItemSeparatorComponent={() => (
                    <View style={styles.flatListChildView} />
                  )}
                />
              </TouchableOpacity>
            </TouchableOpacity>
          }
          ContentModalStyle={styles.Modal}
          onClose={() => {
            this.closeTagPeopleListDailog();
          }}
        />
      </SafeAreaView>
    );
  }
}
