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
  KeyboardAvoidingView,
  Keyboard,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Paragraph, Dialog, Portal, Provider } from 'react-native-paper';
import axios from 'axios';
import SwipeUpDownModal from 'react-native-swipe-modal-up-down';
import Moment from 'moment';
import ScreenAnalytics from '../../data/ScreenAnalytics';
import common from '../../data/common';
import styles from './style';
import ProgressDialog from '../../component/progress_dialog';
import SuccessErrorDailog from '../../component/success_error_dailog';
import SuccessCreateDailog from '../../component/success_create_dailog';
import { NavigationActions } from '@react-navigation/native';

const screenWidth = Dimensions.get('screen').width;

export default class SharePostAsMood extends React.Component {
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
      categoryDataList: [],
      tagCategoryListDailog: false,
      subCategoryTagsList: [],
      tagSubCategoryListDailog: false,
      isErrorSelectedImage: false,
      isErrorSelectedCategory: false,
      isErrorPostError: false,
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
      shareWith: 1,
      isAllBlankError: false,
      userId: 1,
      username: '',
      profilePhoto: '',
      mobileNo: '',
      emailId: '',
      fullName: '',
      dob: '',
      gender: '',
      referralCode: '',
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
      tagPeopleListDailog: false,
      isErrorSelectedPeople: false,
      selectedCategoryItem: '',
      selectedCategoryId: 0,
      isCreatePostSuccess: false,
    };
    this.back_Button_Press = this.back_Button_Press.bind(this);
  }

  componentDidMount() {
    ScreenAnalytics('SharePostAsMood');

    BackHandler.addEventListener('hardwareBackPress', this.back_Button_Press);
    AsyncStorage.getItem('accessToken').then(session => {
      this.setState({
        accessToken: session,
        userId: this.props.route.params.userId,
        username: this.props.route.params.username,
        profilePhoto: this.props.route.params.profilePhoto,
        moduleType: this.props.route.params.moduleType,
        selectedCategoryId: this.props.route.params.categoryId,
        selectedTagsName: this.props.route.params.categoryName,
      });

      this.getCategoryList(session);
      this.findSurrogatePair('duyaud');
    });
  }

  componentWillUnmount() {
    BackHandler.removeEventListener(
      'hardwareBackPress',
      this.back_Button_Press,
    );
  }

  back_Button_Press = () => {
    // this.state.moduleType === 'home'
    //   ? this.props.navigation.replace('SayHey')
    //   : this.props.navigation.replace('CommunityList', {
    //       isClickOption: this.props.route.params.isClickOption,
    //       categoryId: this.props.route.params.categoryId,
    //       categoryName: this.props.route.params.categoryName,
    //     });

    this.props.navigation.navigate('BottomNavigation', { message: 'postScreen' });
    // this.props.navigation.goBack(null);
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

  closeHashtag() {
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
    // let hex = text.codePointAt(0).toString(16)
    // let emo = String.fromCodePoint("0x"+hex);

    this.setState({
      postDescription: text,
      isDisablePostButton: text.length > 0 ? false : true,
    });
    //    this.findSurrogatePair()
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
              tags: '',
              isSelected: false,
            });
          });
          // this.getUserFollowersFollowingList(session);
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

  getUserFollowersFollowingList(session) {
    axios
      .get(
        `${common.getURL()}sayhey/getUserFollowers_Following_List/${this.state.userId
        }`,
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
      <Text style={styles.tagCategoryTitleText} allowFontScaling={false}>
        {item.categoryName}
      </Text>
      {/* <View>
                <Image style={styles.downRadioImage}
                    resizeMode={'contain'}
                    source={item.isSelected === true ? require('../../../assets/icons/ic_select_radio.png') : require('../../../assets/icons/ic_unselect_radio.png')} />
            </View> */}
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

    let { selectedTagsName, postDescription } = this.state;

    let newState;
    this.showAlert();
    if (!selectedTagsName) {
      // newState = {
      //   isErrorSelectedCategory: true,
      //   isAllBlankError: true,
      // };
      newState = {
        isErrorPostError: true,
        showAlert: false,
        responseErrorMsg: 'Categoty cannot be blank',
      };
      this.setState(newState);

      return;
    } else if (!postDescription) {
      // newState = {
      //   isErrorSelectedCategory: true,
      //   isAllBlankError: true,
      // };
      newState = {
        isErrorPostError: true,
        showAlert: false,
        responseErrorMsg: 'Description cannot be blank',
      };
      this.setState(newState);
      return;
    } else {
      this.callPostSave();
    }
    this.setState(newState);
  }

  callPostSave() {
    let newState;
    this.showAlert();
    // const withEmojis = /\p{Extended_Pictographic}/ug
    // if (withEmojis.test(this.state.postDescription)) {
    //     let spliteData = this.state.postDescription.toString().split(withEmojis);
    //     let hex;
    //     // for(let j=0;j<spliteData.length;j++){
    //         // if(spliteData[j]===""){
    //             for (let i = 0; i < this.state.postDescription.length; i++) {
    //                 hex = this.state.postDescription.codePointAt(i).toString(16);
    //                 let emo = String.fromCodePoint("0x"+hex);
    //             }
    //         // }
    //     // }

    //     let fullText = this.state.postDescription + hex;
    //     // newState = {
    //     //     postDescription: fullText
    //     // }
    // } else {
    //     // newState = {
    //     //     postDescription: this.state.postDescription
    //     // }
    // }

    const params = JSON.stringify({
      description: this.state.postDescription,
      shareWith: this.state.shareWith,
      videoName: '',
      videoExtension: '',
      CategoryId: this.state.selectedCategoryId,
      hashTag: this.state.selectedTagsName,
      // "hashTag": this.state.selectedTagsName + ',' + this.state.selectedSubTagsName,
      ageGroup: this.state.selectedAgeName
        .toString()
        .replace(']', '')
        .replace('[', ''),
      imageRequestList: null,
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
            isCreatePostSuccess: true,
            // isCategoryCreated: true,
            // createdMsg: res.data.message,
            createdMsg: 'Thread successfully created',
            showAlert: false,
          };
          setTimeout(() => {
            this.setState(newState);
          }, 1000);
          setTimeout(() => {
            this.back_Button_Press();
          }, 1500);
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

  findSurrogatePair(point) {
    // assumes point > 0xffff
    let hex = '😀'.codePointAt(0).toString(16);
    let emo = String.fromCodePoint('0x' + hex);

    return;
    // return String.fromCodePoint(parseInt(point, 16))

    // var offset = point - 0x10000,
    //     lead = 0xd800 + (offset >> 10),
    //     trail = 0xdc00 + (offset & 0x3ff);
    // var data = [lead.toString(16), trail.toString(16)]
    // return [lead.toString(16), trail.toString(16)];
  }

  render() {
    const {
      showAlert,
      isShowPostPeople,
      isSelectAnyoneRadio,
      isSelectFollowingRadio,
      postDescription,
      isPostDescriptionError,
      tagCategoryListDailog,
      categoryDataList,
      subCategoryTagsList,
      tagSubCategoryListDailog,
      isErrorSelectedCategory,
      isErrorPostError,
      isCategoryCreated,
      createdMsg,
      responseErrorMsg,
      ageList,
      isAgeDailog,
      isAgeError,
      selectedTagsName,
      selectedTagsPepoles,
      selectedSubTagsName,
      selectedAgeName,
      atleastSelectedOneSubCate,
      isErrorSelectedImage,
      followersFollowingList,
      isAllBlankError,
      username,
      profilePhoto,
      isDisablePostButton,
      tagPeopleListDailog,
      isErrorSelectedPeople,
      selectedCategoryItem,
      isCreatePostSuccess,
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
            Share Post
          </Text>
          {showAlert && (
            <ProgressDialog
              onDismiss={() => {
                this.setState({ showAlert: false });
              }}
              color={'#fff'}
            />
          )}
        </View>
        <View style={styles.userRegisterCardView}>
          {/* <View style={styles.imageProfileView}> */}
          <View style={[styles.imageProfileView, { marginTop: '5%' }]}>
            <Image
              style={[
                styles.shareThoughtPicImage,
                {
                  width: screenWidth / 8,
                  height: screenWidth / 8,
                  borderRadius: screenWidth / 8,
                  marginTop: 0,
                },
              ]}
              resizeMode={'contain'}
              source={
                profilePhoto === ''
                  ? require('../../../assets/icons/ic_profile_pic.png')
                  : { uri: this.state.profilePhoto }
              }
            />
            <View style={styles.rowViewContainer}>
              {/* <TouchableOpacity style={styles.profileTitleText} activeOpacity={.5} onPress={() => {
                                    this.setState({
                                        isShowPostPeople: true
                                    })
                                }}>
                                    <View style={styles.postGlobleView}>
                                        <Text style={styles.postText} allowFontScaling={false}>{isSelectAnyoneRadio === true ? 'Anyone' : 'Following'}</Text>
                                        <Image style={styles.postGlobDownImage}
                                            resizeMode={'contain'}
                                            source={require('../../../assets/icons/ic_glob_post_down.png')} />
                                    </View>
                                </TouchableOpacity> */}
              <View>
                <View style={{ flexDirection: 'row' }}>
                  <Text
                    style={[
                      styles.postText,
                      {
                        fontFamily: 'Nunito Sans',
                        fontWeight: '700',
                        fontSize: 18,
                      },
                    ]}
                    numberOfLines={1}
                    ellipsizeMode={'tail'}
                    allowFontScaling={false}>
                    {username}
                  </Text>
                </View>
                <TouchableOpacity
                  // style={[styles.postGlobleView2, { marginTop: 0 }]}
                  style={{ flexDirection: 'row' }}
                  activeOpacity={0.5}>
                  <Text
                    style={styles.postText}
                    numberOfLines={1}
                    ellipsizeMode={'tail'}
                    allowFontScaling={false}></Text>
                  {/* <Image
                    style={[
                      styles.postGlobDownImage,
                      { tintColor: '#2E1730', marginLeft: 5 },
                    ]}
                    resizeMode={'contain'}
                    source={require('../../../assets/icons/ic_glob_post_down.png')}
                  /> */}
                </TouchableOpacity>
              </View>
            </View>
          </View>

          <TouchableOpacity
            style={{
              width: '95%',
              paddingHorizontal: '2%',
              paddingVertical: '2%',

              flexDirection: 'row',
              justifyContent: 'flex-start',

              borderRadius: 8,
              borderWidth: 1,
              backgroundColor: '#fff',
              borderColor: '#e5e5e5',
              marginTop: 10,
              marginLeft: 15,
              marginRight: 15,
            }}
            onPress={() => {
              this.clearCategoryList();
            }}>
            <View
              // style={[styles.postGlobleView2, { marginTop: 0 }]}
              style={{ flexDirection: 'row' }}>
              <Text
                style={styles.postText}
                numberOfLines={1}
                ellipsizeMode={'tail'}
                allowFontScaling={false}>
                {selectedTagsName === '' ? 'Post in' : selectedTagsName}
              </Text>
              <Image
                style={[
                  styles.postGlobDownImage,
                  { tintColor: '#2E1730', marginLeft: 5 },
                ]}
                resizeMode={'contain'}
                source={require('../../../assets/icons/ic_glob_post_down.png')}
              />
            </View>
          </TouchableOpacity>
          {/* <View style={styles.shareThoughtView}> */}
          <View style={[styles.userNameViewError, { width: '100%' }]}>
            <View
              style={[
                styles.userRegisterView,
                { width: '95%', paddingHorizontal: '3%' },
              ]}>
              <TextInput
                placeholder="What’s on your mind today..."
                // value={'Good ' + this.findSurrogatePair('1f47f')}
                value={postDescription}
                keyboardType="default"
                fontFamily="Nunito-Regular"
                underlineColor="transparent"
                activeUnderlineColor="#0000000"
                placeholderTextColor="#8A8A8A"
                multiline
                maxLength={2000}
                onChangeText={text => this.postText(text)}
                style={[styles.userMobileRegisterTextInput, { width: '100%' }]}
                allowFontScaling={false}
              />
            </View>
            {isPostDescriptionError === true ? (
              <Text style={styles.validPostcode} allowFontScaling={false}>
                What’s on your mind today
              </Text>
            ) : null}
          </View>
          {/* <View style={{ flexDirection: 'row', marginTop: selectedTagsName === '' ? 0 : 10, marginBottom: selectedTagsName === '' ? 0 : 10, width: 120, }}>
                                <TouchableOpacity activeOpacity={.7} onPress={() => {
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
          <TouchableOpacity
            style={[styles.loginButton, { alignSelf: 'center' }]}
            // disabled={isDisablePostButton ? true : false}
            onPress={() => {
              // !isDisablePostButton &&
              this.createPost(), Keyboard.dismiss();
            }}>
            <Text style={styles.loginButtonText} allowFontScaling={false}>
              Post
            </Text>
          </TouchableOpacity>
        </View>
        {/* </View> */}
        {/* </View> */}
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
              titleMsg={!isCategoryCreated && 'Warning'}
              imagePath={
                !isCategoryCreated &&
                require('../../../assets/icons/ic_cancel.gif')
              }
              responseMessage={
                !isCategoryCreated && isErrorSelectedImage === true
                  ? 'Add atleast 1 category'
                  : ''
              }
              onPress={() => {
                isCategoryCreated === true
                  ? setTimeout(() => {
                    // this.props.navigation.replace("SayHey");
                    this.back_Button_Press();
                  }, 2000)
                  : isErrorSelectedImage == true
                    ? this.setState({
                      isErrorSelectedImage: false,
                    })
                    : this.setState({
                      isErrorSelectedCategory: false,
                      tagSubCategoryListDailog: true,
                    });
              }}
            />
          </View>
        )}
        {isCreatePostSuccess && (
          <View style={styles.dailogContainer}>
            <SuccessCreateDailog
              onDismiss={() => {
                this.setState({
                  isCreatePostSuccess: false,
                });
              }}
              titleMsg={''}
              imagePath={require('../../../assets/icons/check_circle.gif')}
              responseMessage={createdMsg}
            // onPress={() => {
            //   setTimeout(() => {
            //     this.back_Button_Press();
            //   }, 2000);
            // }}
            />
          </View>
        )}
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
                  : 'Please enter/select either of the following: \n - Description'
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
                  <Text style={styles.subTagDownTitleText}>
                    Select Category
                  </Text>
                  {/* <TouchableOpacity onPress={() => {
                                        this.closeHashtag()
                                    }}>
                                        <Image style={styles.downDoneImage}
                                            resizeMode={'contain'} source={require('../../../assets/icons/ic_cate_selected.png')} />
                                    </TouchableOpacity> */}
                </View>
                <FlatList
                  data={categoryDataList}
                  renderItem={this.renderCategoeyList}
                  windowSize={10}
                  removeClippedSubviews={true}
                  maxToRenderPerBatch={10}
                  updateCellsBatchingPeriod={100}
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
                                    windowSize={10}
                                    removeClippedSubviews={true}
                                    maxToRenderPerBatch={10}
                                    updateCellsBatchingPeriod={100}
                                    renderItem={this.renderSubCategoeyList}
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
      </SafeAreaView>
    );
  }
}
