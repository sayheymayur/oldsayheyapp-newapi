import {
  Dimensions,
  Image,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ActivityIndicator,
  Platform,
  PermissionsAndroid,
} from 'react-native';
import Colors from '../../Styles/Colors';
const windowHeight = Dimensions.get('window').height;
import GlobalStyle from '../../Styles/GlobalStyle';
import { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { BaseUrl } from '../../Api/Url';
import { launchCamera, launchImageLibrary } from 'react-native-image-picker';

export default ProfileImageSelectionPopup = props => {
  const [profilePhoto, setProfilePhoto] = useState(null);
  const [activeView, setActiveView] = useState('home');
  const [avatarList, setAvatarList] = useState([]);
  const [emoticonList, setEmoticonList] = useState([]);
  const [imageUploadLoader, setImageUploadLoader] = useState(false);

  useEffect(() => {
    getUserProfile();
    getAvatarEmoticonList();
  }, []);

  const getUserProfile = async () => {
    let userToken = await AsyncStorage.getItem('accessToken');

    await axios
      .get(`${BaseUrl}sayhey/getUserProfile`, {
        headers: {
          'content-type': 'application/json',
          Authorization: `Bearer ${userToken}`,
        },
      })
      .then(res => {
        console.log(
          'response at ProfileImageSelectionPopup',
          res.data.data.userData.profilePhoto,
        );
        setProfilePhoto(res.data.data.userData.profilePhoto);
      })
      .catch(err => {
        console.log('getUserProfile error at AboutYou', err);
      });
  };

  const getAvatarEmoticonList = async () => {
    let userToken = await AsyncStorage.getItem('accessToken');

    await axios
      .get(`${BaseUrl}sayhey/getAvatarList`, {
        headers: {
          'content-type': 'application/json',
          Authorization: `Bearer ${userToken}`,
        },
      })
      .then(res => {
        if (res.data.success === true) {
          setAvatarList(res.data.data.filter(item => item.isEmoji === false));
          setEmoticonList(res.data.data.filter(item => item.isEmoji === true));
        }
      })
      .catch(err => {
        console.log('getAvatarEmoticonList api error', err);
      });
  };

  const cameraLaunch = () => {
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
          setImageUploadLoader(true);
          let imageUri = response?.assets[0]?.uri;
          let imageName = response?.assets[0]?.fileName;
          let base64 = JSON.stringify(response?.assets[0]?.base64);
          let extention = response.assets[0].fileName.toString().split('.')[1];

          let data = {
            profileImage: base64.split('"').join(''),
            imageExtension: '.' + extention,
            isAvatar: false,
          };
          console.log('ImageData', data);
          updateProfile(data);
        }
      });
    }
  };

  const launchImageGallery = () => {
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
        setImageUploadLoader(true);
        let imageUri = JSON.stringify(response.assets[0].uri);
        let imageName = JSON.stringify(response.assets[0].fileName);
        let base64 = JSON.stringify(response.assets[0].base64);
        let extention = response.assets[0].fileName.toString().split('.')[1];
        let data = {
          profileImage: base64.split('"').join(''),
          imageExtension: '.' + extention,
          isAvatar: false,
        };
        console.log('ImageData gallery', data);
        updateProfile(data);
      }
    });
  };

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
        console.warn('android camera permission error', err);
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
        props.updateMessage('Android external storage Write permission err');
      }
      return false;
    } else return true;
  };

  const onSelectAvatar = async item => {
    console.log('selected avatar', item);
    setActiveView('home');
    setImageUploadLoader(true);

    let avatarUrl = item.imageName.split('/');
    let avatarName = avatarUrl[avatarUrl.length - 1];

    let data = {
      isAvatar: true,
      profileImage: avatarName,
    };
    updateProfile(data, item.imageName);
  };

  const updateProfile = async (data, url) => {
    console.log('Data to be submitted', data);

    let userToken = await AsyncStorage.getItem('accessToken');

    await axios
      .put(`${BaseUrl}sayhey/updateProfile`, data, {
        headers: {
          'content-type': 'application/json',
          Authorization: `Bearer ${userToken}`,
        },
      })
      .then(res => {
        console.log('createPost response', res.data);
        if (res.status == 200) {
          // alert('Profile updated successfully');
          if (url) setProfilePhoto(url);
          else {
            setProfilePhoto('data:image/jpeg;base64,' + data.profileImage);
          }
        }
      })
      .catch(err => {
        props.updateMessage(
          'Error updating profile image. Please try again later.',
        );
        console.log('updateProfile image error', err);
      });
    setImageUploadLoader(false);
  };

  return (
    <Modal>
      <Pressable
        onPress={() => props.closePopup()}
        style={styles.popupBackground}>
        {activeView == 'home' && (
          <Pressable
            onPress={() => setActiveView('home')}
            style={styles.container}>
            <Text style={styles.headingText}>Update Profile Photo</Text>
            {imageUploadLoader ? (
              <View
                style={[
                  styles.profileImagePlaceholder,
                  {
                    backgroundColor: 'white',
                    justifyContent: 'center',
                    alignItems: 'center',
                  },
                ]}>
                <ActivityIndicator size="large" color={Colors.black} />
              </View>
            ) : profilePhoto ? (
              <Image
                style={styles.profileImagePlaceholder}
                resizeMode={'contain'}
                source={{ uri: profilePhoto }}
              />
            ) : (
              <View style={styles.profileImagePlaceholder}></View>
            )}
            <TouchableOpacity
              onPress={() => setActiveView('avatar')}
              style={[
                GlobalStyle.fullBtn,
                {
                  backgroundColor: Colors.primaryBlue400,
                  borderWidth: 0,
                  marginBottom: 20,
                },
              ]}>
              <Text style={GlobalStyle.fullBtnText}>AVATAR</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => setActiveView('emoticon')}
              style={[
                GlobalStyle.fullBtn,
                {
                  backgroundColor: Colors.primaryBlue400,
                  borderWidth: 0,
                  marginBottom: 20,
                },
              ]}>
              <Text style={GlobalStyle.fullBtnText}>EMOTICONS</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => cameraLaunch()}
              style={[
                GlobalStyle.fullBtn,
                {
                  backgroundColor: Colors.primaryBlue400,
                  borderWidth: 0,
                  marginBottom: 20,
                },
              ]}>
              <Text style={GlobalStyle.fullBtnText}>TAKE A PHOTO</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => launchImageGallery()}
              style={[
                GlobalStyle.fullBtn,
                {
                  backgroundColor: Colors.primaryBlue400,
                  borderWidth: 0,
                  marginBottom: 20,
                },
              ]}>
              <Text style={GlobalStyle.fullBtnText}>BROWSE GALLERY</Text>
            </TouchableOpacity>
          </Pressable>
        )}
        {activeView == 'avatar' && (
          <Pressable
            onPress={() => setActiveView('avatar')}
            style={styles.container}>
            <View
              style={{
                width: '100%',

                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'flex-start',
                marginBottom: 20,
              }}>
              <TouchableOpacity onPress={() => setActiveView('home')}>
                <Image
                  source={require('../../assets/goBackIcon.png')}
                  style={{ width: 16, height: 12, marginRight: 10 }}
                />
              </TouchableOpacity>
              <Text style={styles.headingText}>Select Avatar</Text>
            </View>
            <View
              style={{
                flexDirection: 'row',
                flexWrap: 'wrap',
                justifyContent: 'space-evenly',
              }}>
              {avatarList.length > 0 &&
                avatarList.map((item, index) => {
                  return (
                    <Pressable
                      key={index}
                      onPress={() => {
                        onSelectAvatar(item);
                      }}
                      style={{
                        width: 80,
                        height: 80,
                        borderRadius: 80,
                        backgroundColor: Colors.primaryBlue200,
                        margin: 10,
                      }}>
                      <Image
                        source={{ uri: item.imageName }}
                        style={{
                          width: '100%',
                          height: '100%',
                          borderRadius: 50,
                        }}
                      />
                    </Pressable>
                  );
                })}
            </View>
          </Pressable>
        )}
        {activeView == 'emoticon' && (
          <Pressable
            onPress={() => setActiveView('emoticon')}
            style={styles.container}>
            <View
              style={{
                width: '100%',

                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'flex-start',
                marginBottom: 20,
              }}>
              <TouchableOpacity onPress={() => setActiveView('home')}>
                <Image
                  source={require('../../assets/goBackIcon.png')}
                  style={{ width: 16, height: 12, marginRight: 10 }}
                />
              </TouchableOpacity>
              <Text style={styles.headingText}>Select Emoticon</Text>
            </View>
            <View
              style={{
                flexDirection: 'row',
                flexWrap: 'wrap',
                justifyContent: 'space-evenly',
              }}>
              {emoticonList.length > 0 &&
                emoticonList.map((item, index) => {
                  return (
                    <Pressable
                      key={index}
                      onPress={() => {
                        onSelectAvatar(item);
                      }}
                      style={{
                        width: 80,
                        height: 80,
                        borderRadius: 80,
                        backgroundColor: Colors.primaryBlue200,
                        margin: 10,
                      }}>
                      <Image
                        source={{ uri: item.imageName }}
                        style={{
                          width: '100%',
                          height: '100%',
                          borderRadius: 50,
                        }}
                      />
                    </Pressable>
                  );
                })}
            </View>
          </Pressable>
        )}
      </Pressable>
    </Modal>
  );
};

const styles = StyleSheet.create({
  popupBackground: {
    display: 'flex',
    position: 'absolute',
    top: 0,
    width: '100%',
    height: windowHeight,
    backgroundColor: 'rgba(0,0,0,0.3)',
    padding: 20,
    zIndex: 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  container: {
    backgroundColor: 'white',
    width: '100%',
    borderRadius: 20,
    padding: 30,
    alignItems: 'center',
    height: 'auto',
    minHeight: windowHeight * 0.6,
  },
  headingText: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.black,
  },
  profileImagePlaceholder: {
    backgroundColor: Colors.primaryBlue200,
    minWidth: 120,
    minHeight: 120,
    borderRadius: 120,
    margin: 30,
  },
});
