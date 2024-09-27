import React, { useState, createRef, useEffect } from 'react';
import {
  TextInput,
  View,
  Text,
  Image,
  TouchableOpacity,
  Dimensions,
  KeyboardAvoidingView,
  ActivityIndicator,
  BackHandler
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';

import { launchCamera, launchImageLibrary } from 'react-native-image-picker';
import RNFetchBlob from 'rn-fetch-blob';

import ScreenAnalytics from '../../data/ScreenAnalytics';
import { icons } from '../../theme';
import FeedBackStyle from '../../style/FeedBackStyle';

import { colorName } from '../../theme';
import ApiUrl from '../../services/ApiUrl';

const screenWidth = Dimensions.get('screen').width;

const FeedbackScreen = props => {
  const [_userToken, _setUserToken] = useState('');
  const [_inputTitle, _setInputTitle] = useState('');
  const [_inputFeedbackDesc, _setInputFeedbackDesc] = useState('');
  const [_feedBackImgUpload, _setFeedBackImgUpload] = useState('');

  const [_feedBackImgExt, _setFeedBackImgExt] = useState('');
  const [_loadingVisible, _setLoadingVisible] = useState(false);
  const [_errorFlag, _setErrorFlag] = useState('');

  useEffect(() => {
    ScreenAnalytics('FeedbackScreen');

    BackHandler.addEventListener('hardwareBackPress', OnClickPageBack);

    GetLocalData();

    return () => {
      BackHandler.removeEventListener('hardwareBackPress', OnClickPageBack);
    };
  }, []);

  const OnClickPageBack = () => {
    props.navigation.goBack(null);
    return true;
  };

  // ================================== GetLocalData Function ==================================
  // get user Local Data function

  const GetLocalData = async () => {
    try {
      const _userToken = await AsyncStorage.getItem('accessToken');

      _setUserToken(_userToken);
    } catch (e) {
      // error reading value
    }
  };

  // ================================== Get Image From Gallery Function ==================================
  // Get Image From Gallery
  const OnClickGetImage = () => {
    const options = {
      maxWidth: 1024,
      maxHeight: 1024,
      quality: 1,

      storageOptions: {
        skipBackup: true,
        path: 'images',
        includeBase64: true,
      },
    };

    launchImageLibrary(options, response => {
      if (response.didCancel) {
      } else if (response.error) {
      } else {
        var filename = '';
        if (Platform.OS === 'ios') {
          filename = response.assets[0].uri.replace('file:', '');
        } else {
          filename = response.assets[0].uri;
        }
        const fileSize = response.assets[0].size;
        const maxSizeInBytes = 1 * 1024 * 1024; // 2MB limit
        var ExtName = response.assets[0].fileName.substring(
          response.assets[0].fileName.length - 3,
        );
        _setFeedBackImgExt(ExtName);

        if (fileSize > maxSizeInBytes) {
          alert('Image size is too large. Please choose a smaller image.');
        } else {
          RNFetchBlob.fs
            .readFile(filename, 'base64')
            .then(data => {
              _setFeedBackImgUpload(data);
            })
            .catch(err => {});
        }
      }
    });
  };

  // ================================== Add Feedback Function ==================================
  // Add Feedback Api call Function
  const AddFeedbackApiCall = () => {
    if (!_inputTitle) {
      _setErrorFlag(1);
      return;
    }
    if (!_inputFeedbackDesc) {
      _setErrorFlag(2);
      return;
    }

    _setLoadingVisible(true);

    const dataBody = {
      Title: _inputTitle,
      FeedbackDesc: _inputFeedbackDesc,
      Category: '',
      FeedbackImage: _feedBackImgUpload,
      FeedbackImageExt: _feedBackImgExt,
    };

    axios
      .post(ApiUrl.AddFeedback, dataBody, {
        headers: {
          'content-type': 'application/json',
          Authorization: `Bearer ${_userToken}`,
        },
      })
      .then(async response => {
        if (response.data.success == true) {
          props.navigation.goBack();
        }
        _setLoadingVisible(false);
      })
      .catch(error => {
        _setLoadingVisible(false);
      });
  };

  return (
    <View style={FeedBackStyle.mainViewStyle}>
      {/* Header UI View */}
      <View style={FeedBackStyle.headerViewMainStyle}>
        <View style={FeedBackStyle.headerViewStyle}>
          <TouchableOpacity
            style={FeedBackStyle.btnBackTouchableStyle}
            onPress={() => {
              props.navigation.goBack();
            }}>
            <Image
              style={FeedBackStyle.backImgStyle}
              source={icons.icArrowLeft}
              resizeMode={'contain'}
            />
          </TouchableOpacity>

          <Text
            style={FeedBackStyle.titleTextStyle}
            numberOfLines={1}
            ellipsizeMode="tail"
            allowFontScaling={false}>
            Feedback
          </Text>
        </View>
      </View>

      {/* UI View */}
      <View style={FeedBackStyle.uiViewStyle}>
        <View style={FeedBackStyle.contentViewStyle}>
          <Text
            style={FeedBackStyle.contentTextStyle}
            numberOfLines={2}
            ellipsizeMode="tail"
            allowFontScaling={false}>
            Your valuable feedback to continuously improve the product
          </Text>
        </View>

        <View style={FeedBackStyle.titleViewStyle}>
          {/* <Text style={{ fontFamily: 'Nunito-Regular', color: '#565656', fontSize: 14, marginLeft: 20, }} allowFontScaling={false}>username</Text> */}
          <View style={FeedBackStyle.textInputViewStyle}>
            <TextInput
              placeholder="title"
              value={_inputTitle}
              placeholderTextColor="#8A8A8A"
              onChangeText={_inputTitle => {
                _setInputTitle(_inputTitle), _setErrorFlag(0);
              }}
              style={FeedBackStyle.titleTextInputStyle}
              allowFontScaling={false}
            />
          </View>
          <View style={FeedBackStyle.errorViewStyle}>
            {_errorFlag == '1' ? (
              <Text style={FeedBackStyle.errorTextStyle}>
                Please enter title
              </Text>
            ) : null}
          </View>

          <View
            style={[
              FeedBackStyle.textInputViewStyle,
              { height: screenWidth / 3.5, paddingTop: 12 },
            ]}>
            <TextInput
              placeholder="eg: I found a bug..."
              value={_inputFeedbackDesc}
              multiline={true}
              numberOfLines={5}
              blurOnSubmit={true}
              textAlignVertical="top"
              placeholderTextColor="#8A8A8A"
              onChangeText={_inputFeedbackDesc => {
                _setInputFeedbackDesc(_inputFeedbackDesc), _setErrorFlag(0);
              }}
              style={FeedBackStyle.titleTextInputStyle}
              allowFontScaling={false}
            />
          </View>
          <View style={FeedBackStyle.errorViewStyle}>
            {_errorFlag == '2' ? (
              <Text style={FeedBackStyle.errorTextStyle}>
                Please enter description
              </Text>
            ) : null}
          </View>
        </View>

        {_feedBackImgUpload == '' ? (
          <View style={FeedBackStyle.btnUploadViewStyle}>
            <TouchableOpacity
              style={FeedBackStyle.btnSnapShotStyle}
              onPress={() => OnClickGetImage()}>
              <Image
                source={icons.icUpload}
                style={FeedBackStyle.icUploadStyle}
                resizeMode="contain"></Image>

              <Text style={FeedBackStyle.btnSnapShotTextStyle}>
                snapshot (optional)
              </Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View style={FeedBackStyle.btnUploadViewStyle}>
            <TouchableOpacity
              style={[
                FeedBackStyle.btnSnapShotStyle,
                { borderColor: colorName.successGreenColor },
              ]}
              onPress={() => OnClickGetImage()}>
              <Text
                style={[
                  FeedBackStyle.btnSnapShotTextStyle,
                  { color: colorName.successGreenColor },
                ]}>
                Image Added
              </Text>
            </TouchableOpacity>
          </View>
        )}

        {_loadingVisible == true && (
          <ActivityIndicator
            size="large"
            style={{ transform: [{ scaleX: 1 }, { scaleY: 1 }] }}
            color={colorName.bgPurpleColor}
          />
        )}

        <View style={FeedBackStyle.btnViewStyle}>
          <TouchableOpacity
            style={FeedBackStyle.btnSubmitStyle}
            onPress={() => {
              AddFeedbackApiCall();
            }}>
            <Text style={FeedBackStyle.btnSubmitTextStyle}>Submit</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};
export default FeedbackScreen;








//////////////////Test////////////////




////////////////////////
// import React, { Component } from 'react';
// import { FlatList, Text, View, StyleSheet } from 'react-native';

// class FeedbackScreen extends Component {
//   data = [
//     { id: '1', title: 'Item 1' },
//     { id: '2', title: 'Item 2' },
//     { id: '3', title: 'Item 3' },
//     { id: '4', title: 'Item 4' },
//     { id: '5', title: 'Item 5' },
//     { id: '6', title: 'Item 6' },
//     { id: '7', title: 'Item 7' },
//     { id: '8', title: 'Item 8' },
//   ];

//   getData = () => {
//     return [
//       { id: 'header1', type: 'header', title: 'Special Items' },
//       ...this.data.slice(0, 2).map(item => ({ ...item, type: 'special' })),
//       { id: 'header2', type: 'header', title: 'Other Items' },
//       ...this.data.slice(2).map(item => ({ ...item, type: 'normal' })),
//     ];
//   };

//   renderItem = ({ item }) => {
//     if (item.type === 'header') {
//       return (
//         <Text style={styles.header}>{item.title}</Text>
//       );
//     }
//     if (item.type === 'special') {
//       return (
//         <View style={styles.specialItem}>
//           <Text style={styles.title}>{item.title}</Text>
//         </View>
//       );
//     }
//     return (
//       <View style={styles.item}>
//         <Text style={styles.title}>{item.title}</Text>
//       </View>
//     );
//   };

//   keyExtractor = (item) => item.id;

//   render() {
//     return (
//       <FlatList
//         data={this.getData()}
//         renderItem={this.renderItem}
//         keyExtractor={this.keyExtractor}
//       />
//     );
//   }
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#fff',
//   },
//   specialItem: {
//     backgroundColor: '#ffa07a',
//     padding: 20,
//     marginVertical: 8,
//     marginHorizontal: 16,
//   },
//   item: {
//     backgroundColor: '#f9c2ff',
//     padding: 20,
//     marginVertical: 8,
//     marginHorizontal: 16,
//   },
//   title: {
//     fontSize: 32,
//   },
//   header: {
//     fontSize: 24,
//     fontWeight: 'bold',
//     textAlign: 'center',
//     marginVertical: 10,
//   },
// });

// export default FeedbackScreen;
