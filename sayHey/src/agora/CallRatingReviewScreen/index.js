import React, { useState, createRef, useEffect } from 'react';
import {
  TextInput,
  View,
  Text,
  Dimensions,
  SafeAreaView,
  TouchableOpacity,
  ActivityIndicator,
  BackHandler,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import Moment from 'moment';
import FastImage from 'react-native-fast-image';
import Toast from 'react-native-simple-toast';


import { ApiUrl, AsynstorageKey } from '../../services';

import {
  colorName,
  icons,
  commonText,
  fontName,
  screenName,
} from '../../theme';

import styles from './style';
import LrCommonStyle from '../../style/LrCommonStyle';

const screenWidth = Dimensions.get('screen').width;

const CallRatingReviewScreen = props => {
  const [_userToken, _setUserToken] = useState();
  const [_sessionId, _setSessionId] = useState();
  const [_userRatingDetails, _setUserRatingDetails] = useState(null);

  const [_inputReview, _setInputReview] = useState('');
  const [_rating, _setRating] = useState(0);
  const [_loadingVisible, _setLoadingVisible] = useState(false);

  useEffect(() => {
    BackHandler.addEventListener('hardwareBackPress', OnClickBack);

    GetLocalData();
    BackHandler.removeEventListener('hardwareBackPress', OnClickBack);
  }, []);

  // On Click Back Function
  const OnClickBack = () => {
    // props.navigation.goBack();

    // props.navigation.replace(screenName.BottomNavigation, {
    //   screen: screenName.ListenerScreen,
    // });

    props.navigation.reset({
      index: 0,
      routes: [{ name: screenName.BottomNavigation }],
    });
    return true;
  };

  // ================================== GetLocalData Function ==================================
  // get user Local Data function
  const GetLocalData = async () => {
    try {
      const _userToken = await AsyncStorage.getItem(AsynstorageKey.userToken);

      _setSessionId(await AsyncStorage.getItem(AsynstorageKey.sessionId));
      _setUserToken(await AsyncStorage.getItem(AsynstorageKey.userToken));

      // SESSION END API CALL
      OnClickEndVoiceCall(
        Moment(new Date()).format('YYYY-MM-DDTHH:mm:ss'),
        await AsyncStorage.getItem(AsynstorageKey.userToken),
      );

      const userCallDetails = await AsyncStorage.getItem(
        AsynstorageKey.listnerDetailsObject,
      );
      const userValue = JSON.parse(userCallDetails);
      _setUserRatingDetails(userValue);
    } catch (e) {
      // error reading value
    }
  };

  // ================================== End Session API CALL Function ==================================

  const OnClickEndVoiceCall = async (endTime, _userToken) => {
    const dataBody = {
      SessionId: await AsyncStorage.getItem(AsynstorageKey.sessionId),
      SessionTime: endTime,
      SessionType: 2,
    };

    axios
      .post(ApiUrl.SeassionStartEnd, dataBody, {
        headers: {
          'content-type': 'application/json',
          Authorization: `Bearer ${_userToken}`,
        },
      })
      .then(async response => {
        if (response.data.success == true) {
          console.log(
            ' user REVIEW End Api Call------------------------------------------------',
          );

          // props.navigation.navigate('LrBottomNavigation');

          try {
          } catch (e) {}
        }
      })
      .catch(error => {
        // console.log('error-- ', error);
      });
  };

  // ================================== Add Rating & Review Function ==================================
  // Add Rating & Review Api call Function
  const OnClickAddRatingReview = () => {
    _setLoadingVisible(true);

    const dataBody = {
      ToUserId: _userRatingDetails.userId,
      Rating: _rating,
      Comment: _inputReview,
    };

    // console.log('dataBody----', dataBody);
    axios
      .post(ApiUrl.AddSaveListenerRating, dataBody, {
        headers: {
          'content-type': 'application/json',
          Authorization: `Bearer ${_userToken}`,
        },
      })
      .then(async response => {
        if (response.data.success == true) {
          Toast.show('Success', Toast.SHORT);

          OnClickBack();
          await AsyncStorage.removeItem(AsynstorageKey.sessionId);
        }
        _setLoadingVisible(false);
      })
      .catch(error => {
        console.log('error---', error);
        _setLoadingVisible(false);
      });
  };

  // ==================================  Add Rating Function ==================================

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
            <FastImage
              style={styles.icStarStyle}
              source={require('../../../assets/images/starFill.png')}
              resizeMode={FastImage.resizeMode.contain}
            />
          ) : (
            <FastImage
              style={styles.icStarStyle}
              source={icons.icStarUnFill}
              resizeMode={FastImage.resizeMode.contain}
            />
          )}
        </TouchableOpacity>,
      );
    }
    return _isEmptyRating;
  };

  return (
    <SafeAreaView>
      <View style={[LrCommonStyle.mainViewStyle, LrCommonStyle.uIViewStyle]}>
        {/* <LrHeaderSignIn
          icBack={icons.ic_arrow_left}
          onClick={OnClickBack}
          title={'Review'}
        /> */}

<View style={[styles.headerViewStyle,{justifyContent:'center',height:80}]}>
        

          <Text style={{color:'white',fontWeight:'bold',fontSize:16}}>
           Thank you!
          </Text>
        
       
        </View>

        <View style={LrCommonStyle.roundUIViewStyle}>
          {/* UI View */}
          <View style={styles.uiViewStyle}>
            
              <FastImage
                style={[styles.imgUserStyle,{marginTop:20,marginBottom:20}]}
                source={{
                  uri: _userRatingDetails?.profilePhoto,
                  priority: FastImage.priority.high,
                  cache: FastImage.cacheControl.immutable,
                }}
                resizeMode={FastImage.resizeMode.cover}
              />

         
            <Text style={{color:'#2E1730',fontWeight:'500'}}>
                Rate your experience with {_userRatingDetails?.fullName}!
              </Text>



            <View style={styles.starViewStyle}>{AddUserRating()}</View>
            <View
              style={[
                styles.textInputViewStyle,
                { height: screenWidth / 3, paddingTop: 12, marginTop:30 },
              ]}>
              <TextInput
                placeholder="describe your experience..."
                value={_inputReview}
                multiline={true}
                numberOfLines={5}
                blurOnSubmit={true}
                maxLength={1000}
                textAlignVertical="top"
                placeholderTextColor="#8A8A8A"
                onChangeText={_inputReview => {
                  _setInputReview(_inputReview);
                }}
                style={styles.titleTextInputStyle}
                allowFontScaling={false}
              />
            </View>

            {/* <View style={styles.btnSkipViewStyle}>
              <TouchableOpacity
                style={styles.btnSkipTuchableStyle}
                onPress={() => OnClickBack()}>
                <Text style={styles.btnSkipTextStyle}>Skip</Text>
              </TouchableOpacity>
            </View> */}

            {_loadingVisible == true && (
              <ActivityIndicator size="large" color={colorName.yellowColor} />
            )}


            <View style={styles.btnViewStyle}>
              {/* <LrCustomButton
                title={'Submit'}
                Onclick={OnClickAddRatingReview}
              /> */}
              <View style={{marginTop:20,display:'flex',flexDirection:'row',justifyContent:'space-between',alignItems:'center'}}>
                        <TouchableOpacity onPress={OnClickAddRatingReview} style={{marginRight:20,display:'flex',flexDirection:'row',justifyContent:'center',alignItems:'center',width:'45%',borderColor:'#2E1730',borderWidth:1,borderRadius:5}}>
                        
                            <Text style={{color:'#2E1730',textAlign:'center',padding:10,fontWeight:'bold'}}>submit</Text>
                        </TouchableOpacity>
                        <TouchableOpacity onPress={()=>OnClickBack()} style={{display:'flex',flexDirection:'row',justifyContent:'center',alignItems:'center',width:'45%',backgroundColor:'#2E1730',borderRadius:5}}>
                        
                            <Text style={{color:'white',textAlign:'center',padding:10,fontWeight:'bold'}}>Skip</Text>
                        </TouchableOpacity>
                </View>
            </View>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
};
export default CallRatingReviewScreen;
