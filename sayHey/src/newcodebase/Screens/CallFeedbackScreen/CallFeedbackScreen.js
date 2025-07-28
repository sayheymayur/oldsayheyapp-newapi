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
  BackHandler,
  ActivityIndicator,
  Modal,
  AppState,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Colors from '../../Styles/Colors';
import { useEffect, useState } from 'react';
import FastImage from 'react-native-fast-image';
import { BaseUrl } from '../../Api/Url';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
const { width, height } = Dimensions.get('window');

export default CallFeedbackScreen = ({ route }) => {
  const [backgroundMode, setBackgroundMode] = useState(
    route.params.backgroundMode,
  );
  const listenerData = route.params?.listenerData;
  const navigation = useNavigation();
  const [userToken, setUserToken] = useState();
  const [showFullBio, setShowFullBio] = useState(false);
  const [_userRatingDetails, _setUserRatingDetails] = useState(null);
  const [_inputReview, _setInputReview] = useState('');
  const [_rating, _setRating] = useState(0);
  const [_loadingVisible, _setLoadingVisible] = useState(false);

  useEffect(() => {
    BackHandler.addEventListener('hardwareBackPress', OnClickBack);
    AppState.addEventListener('change', _handleAppStateChange);

    GetLocalData();
    () => BackHandler.removeEventListener('hardwareBackPress');
  }, []);

  const _handleAppStateChange = nextAppState => {
    console.log('App state at callFeedbackScreen:', nextAppState);
    if (nextAppState === 'background') {
      setBackgroundMode(true);
    } else setBackgroundMode(false);
  };

  const OnClickBack = async () => {
    await AsyncStorage.removeItem('sessionId');
    navigation.reset({
      index: 0,
      routes: [{ name: 'BottomNavigation' }],
    });
  };

  const GetLocalData = async () => {
    console.log('GetLocalData called in feedback screen!');
    setUserToken(await AsyncStorage.getItem('accessToken'));

    const userCallDetails = await AsyncStorage.getItem('listnerDetailsObject');
    const userValue = JSON.parse(userCallDetails);
    console.log('userValue', userValue);
    _setUserRatingDetails(userValue);
  };

  const OnClickAddRatingReview = async () => {
    _setLoadingVisible(true);
    const userCallDetails = await AsyncStorage.getItem('listnerDetailsObject');
    console.log('review data', userCallDetails, dataBody);
    const dataBody = {
      ToUserId: _userRatingDetails.userId,
      Rating: _rating,
      Comment: _inputReview,
    };
    console.log('review data', dataBody);

    axios
      .post(BaseUrl + 'sayhey/SaveListenerRating', dataBody, {
        headers: {
          'content-type': 'application/json',
          Authorization: `Bearer ${userToken}`,
        },
      })
      .then(async response => {
        if (response.data.success == true) {
          OnClickBack();
        }
        _setLoadingVisible(false);
      })
      .catch(error => {
        console.log('error---', error);
        _setLoadingVisible(false);
      });
  };

  const AddUserRating = () => {
    const _isEmptyRating = [];
    for (let i = 1; i <= 5; i++) {
      const isFilled = i <= _rating;

      _isEmptyRating.push(
        <TouchableOpacity
          key={i}
          onPress={() => {
            _setRating(i);
          }}>
          {isFilled ? (
            <Image
              style={styles.icStarStyle}
              source={require('../../assets/starFilledIcon.png')}
              resizeMode={FastImage.resizeMode.contain}
            />
          ) : (
            <Image
              style={styles.icStarStyle}
              source={require('../../assets/starUnfilledIcon.png')}
              resizeMode={FastImage.resizeMode.contain}
            />
          )}
        </TouchableOpacity>,
      );
    }
    return _isEmptyRating;
  };

  if (backgroundMode) {
    return (
      <Modal>
        <View
          style={{
            flex: 1,
            width: '100%',
            backgroundColor: 'white',
            justifyContent: 'center',
            alignItems: 'center',
          }}>
          <View
            style={{
              position: 'absolute',
              width: '100%',
              flex: 1,
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
              padding: 5,
            }}>
            <View
              style={{
                justifyContent: 'center',
                alignItems: 'center',
              }}>
              <Text
                style={{
                  fontWeight: '500',
                  color: Colors.black,
                  fontSize: 10,
                }}>
                Call Ended
              </Text>
            </View>
          </View>
        </View>
      </Modal>
    );
  } else
    return (
      <SafeAreaView style={styles.container}>
        {/* Scrollable Content */}
        <View style={styles.contentWrapper}>
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.scrollContent}>
            <View
              style={{
                marginTop: 20,
                flexDirection: 'row',
                alignItems: 'center',

                paddingLeft: width * 0.08,
              }}>
              <TouchableOpacity onPress={() => OnClickBack()}>
                <Image
                  source={require('../../assets/closeIcon1.png')}
                  style={{ width: 16, height: 12, marginRight: 10 }}
                />
              </TouchableOpacity>
            </View>

            <View style={styles.dataContainer}>
              <Image
                source={{ uri: listenerData?.profileImage }}
                style={styles.avatar}
              />

              <Text style={styles.listenerName}>
                {listenerData?.fullName}
              </Text>
              <View style={styles.listenerDetails}>
                {listenerData?.gender.length > 0 && (
                  <Text
                    style={{
                      fontSize: 12,
                      fontWeight: '400',
                      color: Colors.black,
                    }}>
                    {listenerData?.gender}, {listenerData.age} years
                  </Text>
                )}

                {listenerData?.gender.length > 0 && (
                  <Image
                    source={require('../../assets/dotIcon1.png')}
                    style={{
                      width: 4,
                      height: 4,
                      marginLeft: 4,
                      marginRight: 4,
                    }}
                  />
                )}
                <Text style={styles.listenerDetailsText}>
                  {_userRatingDetails?.totalSessions} people helped
                </Text>
              </View>
              {listenerData?.languageKnown.length > 0 && (
                <View style={styles.listenerDetails}>
                  <Text style={[styles.listenerDetailsText, { fontSize: 10 }]}>
                    {listenerData?.languageKnown.trim()}
                  </Text>
                </View>
              )}
              <TouchableOpacity
                onPress={() => setShowFullBio(!showFullBio)}
                style={{
                  width: '100%',
                  flexDirection: 'row',
                  justifyContent: 'flex-start',
                  alignItems: 'flex-start',
                  flexWrap: 'wrap',
                  marginTop: 15,
                }}>
                <Text
                  style={{
                    color: Colors.black,
                    fontWeight: '400',
                    fontSize:
                      _userRatingDetails?.bio.length > 500 && showFullBio
                        ? 10
                        : 12,
                    textAlign: 'start',
                    width: '100%',
                  }}>
                  {showFullBio
                    ? _userRatingDetails?.bio
                    : _userRatingDetails?.bio.slice(0, 200)}
                </Text>
                {_userRatingDetails?.bio.length > 200 && !showFullBio && (
                  <Text
                    style={{
                      fontSize: 14,
                      fontWeight: '600',
                      color: '#54A4C7',
                    }}>
                    ...read more
                  </Text>
                )}
              </TouchableOpacity>
            </View>
            <View
              style={{
                borderTopWidth: 8,
                borderTopColor: '#EEEEEE',
                padding: width * 0.08,
              }}>
              <Text
                style={{
                  fontSize: 16,
                  fontWeight: '500',
                  color: Colors.black,
                }}>
                Rate your experience
              </Text>
            </View>

            <View style={styles.starViewStyle}>{AddUserRating()}</View>

            <View style={styles.textInputContainer}>
              <View style={styles.textInputWrapper}>
                <TextInput
                  multiline={true}
                  numberOfLines={5}
                  placeholder="What was your favorite part about the session?"
                  keyboardType="default"
                  placeholderTextColor="#8A8A8A"
                  onChangeText={text => _setInputReview(text)}
                  style={styles.textInput}
                />
              </View>
            </View>
          </ScrollView>
        </View>

        {_rating > 0 && (
          <View
            style={{
              width: '100%',
              height: Platform.OS == 'ios' ? 120 : 80,
              justifyContent: 'center',
              alignItems: 'center',
              borderTopWidth: 1,
              borderColor: '#DDDDDD',
              paddingLeft: 25,
              paddingRight: 25,
            }}>
            {_loadingVisible == true && (
              <ActivityIndicator size="large" color={Colors.black} />
            )}
            {_loadingVisible == false && (
              <TouchableOpacity
                style={[
                  GlobalStyle.fullBtn,
                  {
                    backgroundColor: Colors.primaryBlue400,
                    borderWidth: 0,
                  },
                ]}
                onPress={() => OnClickAddRatingReview()}>
                <Text style={GlobalStyle.fullBtnText}>Save</Text>
              </TouchableOpacity>
            )}
          </View>
        )}
      </SafeAreaView>
    );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },

  contentWrapper: {
    flex: 1,
  },
  scrollContent: {
    paddingVertical: 0,
  },

  dataContainer: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    backgroundColor: 'white',
    padding: 25,
    paddingTop: 40,
    borderRadius: 15,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 100,
    marginBottom: 15,
  },
  listenerName: {
    fontSize: 24,
    fontWeight: '500',
    color: Colors.black,
    marginBottom: 10,
  },
  listenerDetails: {
    marginTop: 2,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  listenerDetailsText: {
    fontSize: 14,
    fontWeight: '400',
    color: Colors.black,
  },
  listenerBioText: {
    width: '100%',
    textAlign: 'left',
    fontSize: 12,
    fontWeight: '400',
    color: Colors.black,
    marginBottom: 20,
  },
  starViewStyle: {
    flexDirection: 'row',
    paddingHorizontal: width * 0.08,
    justifyContent: 'flex-start',
    marginBottom: 40,
  },
  icStarStyle: {
    width: 24,
    height: 24,
    marginRight: 10,
  },
  textInputContainer: {
    marginBottom: 20,
    paddingLeft: 25,
    paddingRight: 25,
  },
  textInputWrapper: {
    minHeight: 80,
    flexDirection: 'row',

    borderRadius: 12,
    borderWidth: 1,
    backgroundColor: Colors.inputBackground,
    borderColor: Colors.inputBackground,
    marginBottom: 5,
  },
  textInput: {
    color: Colors.primaryBlue950,
    fontWeight: '600',
    paddingHorizontal: 15,

    flex: 1,
    borderRadius: 5,
    borderWidth: 0,
    textAlignVertical: 'top',
    borderColor: 'transparent',

    lineHeight: 22,
    fontSize: 16,

    marginRight: 20,
  },
});
