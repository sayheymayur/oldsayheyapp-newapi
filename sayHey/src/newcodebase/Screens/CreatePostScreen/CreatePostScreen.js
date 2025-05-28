import {
  Dimensions,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ScrollView,
  SafeAreaView,
  Image,
  TextInput,
  Keyboard,
  TouchableWithoutFeedback,
  ActivityIndicator,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Colors from '../../Styles/Colors';
import { useEffect, useState } from 'react';
import Toggle from 'react-native-toggle-element';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { BaseUrl } from '../../Api/Url';
import PopupAlert from '../../Components/PopupAlert/PopupAlert';
import GlobalStyle from '../../Styles/GlobalStyle';
const { width, height } = Dimensions.get('window');

export default CreatePostScreen = () => {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);
  const navigation = useNavigation();
  const [userData, setUserData] = useState(null);
  const [postText, setPostText] = useState('');
  const [allowComments, setAllowComments] = useState(true);
  const [postAnonymously, setPostAnonymously] = useState(false);
  const [postTextError, setPostTextError] = useState(false);
  useEffect(() => {
    getUserProfile();
  }, []);

  useEffect(() => {
    if (postText.length > 0) setPostTextError(false);
  }, [postText]);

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
        console.log('getUserProfile response', res.data.data);
        setUserData(res.data.data.userData);
        if (
          res.data.data.userData.username == 'Anonymous' ||
          res.data.data.userData.username == null
        ) {
          setPostAnonymously(true);
        }
      })
      .catch(err => {
        console.log('getUserProfile error', err);
      });
  };

  const handleSubmitPost = async () => {
    if (postText.length == 0) {
      setPostTextError(true);
      return;
    }
    setLoading(true);
    let userToken = await AsyncStorage.getItem('accessToken');
    const postData = {
      description: postText,
      allowComments: allowComments,
      postAnonymously: postAnonymously,
    };

    console.log('postData', postData);

    await axios
      .post(`${BaseUrl}sayhey/v2/createPost`, postData, {
        headers: {
          'content-type': 'application/json',
          Authorization: `Bearer ${userToken}`,
        },
      })
      .then(res => {
        console.log('createPost response', res.data);
        if (res.status == 200) {
          setMessage('Post created successfully');
        }
        // navigation.goBack();
      })
      .catch(err => {
        setMessage('Error creating post. Please try again later.');
        console.log('createPost error', err);
      });
    setLoading(false);
  };

  const closePopupMessage = () => {
    setMessage(null);
    navigation.goBack();
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <SafeAreaView style={styles.container}>
        {message && (
          <PopupAlert
            message={message}
            closePopup={() => closePopupMessage()}
          />
        )}
        <View
          style={{
            marginTop: 20,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingLeft: width * 0.08,
            paddingRight: width * 0.08,
          }}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Image
              source={require('../../assets/closeIcon1.png')}
              style={{ width: 16, height: 12, marginRight: 10 }}
            />
          </TouchableOpacity>
          {/* <Text
            style={{ fontSize: 16, fontWeight: '500', color: Colors.black }}>
            Submit a post
          </Text> */}
          {loading ? (
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                paddingVertical: 12,
                paddingHorizontal: 16,
                borderRadius: 12,
              }}>
              <ActivityIndicator color={Colors.primaryBlue950} size="small" />
            </View>
          ) : (
            <TouchableOpacity
              onPress={() => handleSubmitPost()}
              style={{
                backgroundColor: Colors.primaryBlue400,
                flexDirection: 'row',
                alignItems: 'center',
                paddingVertical: 12,
                paddingHorizontal: 16,
                borderRadius: 12,
              }}>
              <Text style={styles.createPostText}>
                {postAnonymously ? 'Submit anonymously' : 'Submit'}
              </Text>
            </TouchableOpacity>
          )}
        </View>

        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            padding: width * 0.08,
            paddingBottom: 20,
          }}>
          {postAnonymously ? (
            <Image
              source={{
                uri: 'https://api.sayhey.co.in/imagesupload/avatar/avatar_1565aa1cd8.png',
              }}
              style={styles.avatar}
            />
          ) : (
            <Image
              source={{
                uri: userData?.profilePhoto,
              }}
              style={styles.avatar}
            />
          )}
          {postAnonymously ? (
            <Text style={styles.listenerName}>Anonymous</Text>
          ) : (
            <Text style={styles.listenerName}>{userData?.username}</Text>
          )}
        </View>

        <View style={styles.textInputWrapper}>
          <TextInput
            value={postText}
            multiline={true}
            numberOfLines={20}
            placeholder="What’s on your mind?"
            keyboardType="default"
            placeholderTextColor="#B4B4B4"
            onChangeText={text => setPostText(text)}
            style={styles.textInput}
            showsVerticalScrollIndicator={true} // Enable vertical scroll indicator
          />
          {postTextError && (
            <Text style={GlobalStyle.ErrorText}>Please enter valid post</Text>
          )}
        </View>

        <View
          style={{
            borderTopColor: Colors.primaryBlue400,
            borderTopWidth: 1,
            backgroundColor: '#F4FBFF',
            flex: 1,
          }}>
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              padding: width * 0.08,
              paddingTop: width * 0.04,
              paddingBottom: 10,
            }}>
            <Text
              style={{ fontWeight: '500', fontSize: 14, color: Colors.black }}>
              Allow Comments
            </Text>
            <Toggle
              thumbButton={{
                activeBackgroundColor: '#46ACD7',
                inActiveBackgroundColor: 'grey',
                width: 20,
                height: 20,
                radius: 20,
              }}
              trackBar={{
                activeBackgroundColor: Colors.primaryBlue400,
                inActiveBackgroundColor: 'lightgrey',
                width: 40,
                height: 20,
                radius: 10,
              }}
              value={allowComments}
              onPress={() => setAllowComments(!allowComments)}
            />
          </View>

          <View
            pointerEvents={userData?.username == 'Anonymous' ? 'none' : 'auto'}
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              padding: width * 0.08,
              paddingTop: 10,
            }}>
            <Text
              style={{ fontWeight: '500', fontSize: 14, color: Colors.black }}>
              Post anonymously
            </Text>
            <Toggle
              thumbButton={{
                activeBackgroundColor: '#46ACD7',
                inActiveBackgroundColor: 'grey',
                width: 20,
                height: 20,
                radius: 20,
              }}
              trackBar={{
                activeBackgroundColor: Colors.primaryBlue400,
                inActiveBackgroundColor: 'lightgrey',
                width: 40,
                height: 20,
                radius: 10,
              }}
              value={postAnonymously}
              onPress={() => setPostAnonymously(!postAnonymously)}
            />
          </View>
        </View>
      </SafeAreaView>
    </TouchableWithoutFeedback>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  avatar: {
    width: 40,
    height: 40,
    backgroundColor: '#DEF3F7',
    borderRadius: 20,
    marginRight: 10,
  },
  listenerName: {
    marginRight: 5,
    fontSize: 16,
    fontFamily: 'Nunito-Regular',
    fontWeight: '700',
    color: Colors.black,
  },
  textInputWrapper: {
    margin: width * 0.08,
    marginTop: 0,
    height: 200,
    borderWidth: 1,
    borderColor: Colors.primaryBlue400,
    borderRadius: 4,
  },
  textInput: {
    width: '100%',
    height: '100%',
    color: Colors.primaryBlue950,
    fontWeight: '600',
    textAlign: 'left',
    padding: width * 0.04,
    fontSize: 16,
    textAlignVertical: 'top',
  },
  createPostButton: {
    position: 'absolute',
    bottom: Platform.OS == 'ios' ? width * 0.16 : width * 0.08,
    right: width * 0.08,
    backgroundColor: Colors.primaryBlue400,
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
  },
  createPostText: {
    fontWeight: '700',
    fontSize: 16,
    color: Colors.primaryBlue950,
  },
});
