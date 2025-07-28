import React, { useEffect, useState } from 'react';
import {
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Dimensions,
  Image,
  ScrollView,
  Platform,
} from 'react-native';
import Moment from 'moment';
import { icons } from '../../../theme';
import { appsFlyerLogEvent } from '../../../services/AppsFlyerConfig';
import { AppEventsLogger } from 'react-native-fbsdk-next';
import ListenerCallWaitingTimerPopup from '../ListenerCallWaitingTimerPopup/ListenerCallWaitingTimerPopup';
import Colors from '../../Styles/Colors';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { BaseUrl } from '../../Api/Url';

const { width, height } = Dimensions.get('window');

export default ListenerDetailsPopup = ({
  updateSessionData,
  listenerData,
  closePopup,
  OnRefresh,
}) => {
  console.log('listenerData DPUP', listenerData);
  const [callBook, setCallBook] = useState(listenerData.immediateRequest);
  const [feedbackData, setFeedbackData] = useState(null);
  useEffect(() => {
    getListenerFeedback();
  }, []);

  useEffect(() => {
    if (callBook) {
      // AppsFlyerTracking
      appsFlyerLogEvent({ eventName: 'StartCallButtonClicked' });
      AppEventsLogger.logEvent('StartCallButtonClicked');
    }
  }, [callBook]);

  const getListenerFeedback = async () => {
    console.log('getlistenerfeedback1', listenerData.userId);
    let userToken = await AsyncStorage.getItem('accessToken');
    await axios
      .get(BaseUrl + 'sayhey/GetListenerFeedbackList/' + listenerData.userId, {
        headers: {
          'content-type': 'application/json',
          Authorization: `Bearer ${userToken}`,
        },
      })
      .then(async response => {
        if (response.data.success == true) {
          console.log(
            'GetListenerFeedbackList api response',
            response.data.data,
          );
          setFeedbackData(response.data.data);
        }
      })
      .catch(error => {
        console.log('GetListenerFeedbackList api error', error);
      });
  };

  convertDate = chatDateTime => {
    var msDiff = Moment(chatDateTime).fromNow();
    return msDiff;
  };

  return callBook ? (
    <ListenerCallWaitingTimerPopup
      updateSessionData={data => updateSessionData(data)}
      OnRefresh={() => OnRefresh()}
      listenerData={listenerData}
      closePopup={() => closePopup()}
    />
  ) : (
    <Modal
      onRequestClose={() => closePopup()}
      animationType="slide"
      transparent={true}
      visible={true}>
      <View style={styles.popupBackground}>
        <TouchableOpacity onPress={() => closePopup()} style={{ flex: 1 }}>
          {/* A pressable area to close the popup */}
        </TouchableOpacity>
        <View style={styles.centeredView}>
          <View style={styles.modalView}>
            <View style={styles.modelContent}>
              {listenerData.profilePhoto && (
                <Image
                  source={{ uri: listenerData.profilePhoto }}
                  style={styles.avatar}
                />
              )}

              <Text style={styles.listenerName}>{listenerData.fullName}</Text>
              <View style={styles.listenerDetails}>
                {listenerData.gender.length > 0 && (
                  <Text
                    style={{
                      fontSize: 12,
                      fontWeight: '400',
                      color: Colors.black,
                    }}>
                    {listenerData.gender}, {listenerData.age} years
                  </Text>
                )}

                {listenerData.gender.length > 0 && (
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
                  {listenerData.totalSessions} people helped
                </Text>
              </View>
              {listenerData.languageKnown.length > 0 && (
                <View style={styles.listenerDetails}>
                  <Text style={[styles.listenerDetailsText, { fontSize: 10 }]}>
                    {listenerData.languageKnown.trim()}
                  </Text>
                </View>
              )}
              <Text
                style={[
                  styles.listenerBioText,
                  { fontSize: listenerData.bio.length > 500 ? 10 : 12 },
                ]}>
                {listenerData.bio}
              </Text>

              <View
                pointerEvents={
                  listenerData.availStatus == 1 || listenerData.availStatus == 3
                    ? 'auto'
                    : 'none'
                }
                style={styles.buttonsWrapper}>
                <TouchableOpacity
                  onPress={() =>
                    listenerData.availStatus == 1 ||
                    listenerData.availStatus == 3
                      ? setCallBook(true)
                      : null
                  }
                  style={[
                    GlobalStyle.smallBtn,
                    {
                      backgroundColor:
                        listenerData.availStatus == 1 ||
                        listenerData.availStatus == 3
                          ? '#DDF3F6'
                          : '#e6e6e6',
                      width: '48%',
                      borderRadius: Platform.OS == 'ios' ? 70 : 12,
                    },
                  ]}>
                  <Image
                    source={require('../../assets/callIcon2.png')}
                    style={{ width: 12, height: 12 }}
                  />
                  <Text style={styles.btnText}>Call</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[
                    GlobalStyle.smallBtn,
                    {
                      backgroundColor: '#e6e6e6',
                      width: '48%',
                      borderRadius: Platform.OS == 'ios' ? 70 : 12,
                      opacity: 0.5,
                    },
                  ]}
                  disabled={true}>
                  <Image
                    source={require('../../assets/chatIcon1.png')}
                    style={{ width: 16, height: 16 }}
                  />
                  <Text style={styles.btnText}>Chat</Text>
                </TouchableOpacity>
              </View>

              <View style={styles.ratingContainer}>
                <Text
                  style={{
                    fontSize: 14,
                    fontWeight: 400,
                    color: Colors.black,
                  }}>
                  Overall rating after {listenerData.totalUserRated} ratings
                </Text>
                <View style={styles.ratingWrapper}>
                  <Text style={styles.ratingText}>
                    {listenerData.userRating}
                  </Text>
                  <Image
                    source={require('../../assets/starIcon.png')}
                    style={{ width: 12, height: 12 }}
                  />
                </View>
              </View>
            </View>
            {feedbackData && feedbackData.length > 0 && (
              <View
                style={{
                  backgroundColor: '#F4FBFF',
                  height: 200,
                  width: '100%',
                  borderTopWidth: 1,
                  borderTopColor: Colors.primaryBlue400,

                  alignItems: 'center',
                  paddingBottom: 50,
                }}>
                <ScrollView
                  showsVerticalScrollIndicator={false}
                  contentContainerStyle={{ width: '100%' }}>
                  {feedbackData.map((item, index) => {
                    return (
                      <View
                        key={index}
                        style={{
                          backgroundColor: 'white',

                          width: width - 50,
                          marginTop: 20,
                          borderRadius: 8,
                          borderWidth: 1,
                          borderColor: '#F1F1F1',
                          padding: 15,
                        }}>
                        <View
                          style={{
                            marginBottom: 10,
                            flexDirection: 'row',
                            justifyContent: 'space-between',
                            alignItems: 'flex-start',
                          }}>
                          {item.comment && (
                            <Text
                              style={{
                                width: '70%',
                                fontWeight: '400',
                                fontSize: 14,
                                color: Colors.black,
                                marginRight: 10,
                              }}>
                              {item.comment}
                            </Text>
                          )}
                          <Text
                            style={{
                              fontWeight: '500',
                              fontSize: 12,
                              color: '#8E8E8E',
                            }}>
                            {convertDate(item.createdDateTime)}
                          </Text>
                        </View>
                        <View
                          style={{
                            flexDirection: 'row',
                            alignItems: 'center',
                          }}>
                          {item.rating >= 1 && (
                            <Image
                              source={require('../../assets/starIcon.png')}
                              style={{ width: 12, height: 12 }}
                            />
                          )}
                          {item.rating >= 2 && (
                            <Image
                              source={require('../../assets/starIcon.png')}
                              style={{ width: 12, height: 12 }}
                            />
                          )}
                          {item.rating >= 3 && (
                            <Image
                              source={require('../../assets/starIcon.png')}
                              style={{ width: 12, height: 12 }}
                            />
                          )}
                          {item.rating >= 4 && (
                            <Image
                              source={require('../../assets/starIcon.png')}
                              style={{ width: 12, height: 12 }}
                            />
                          )}
                          {item.rating == 5 && (
                            <Image
                              source={require('../../assets/starIcon.png')}
                              style={{ width: 12, height: 12 }}
                            />
                          )}
                        </View>
                      </View>
                    );
                  })}
                </ScrollView>
              </View>
            )}
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  popupBackground: {
    height: height,
    backgroundColor: 'rgba(0,0,0,0.3)',
  },
  centeredView: {
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
    marginTop: 40,
  },
  modalView: {
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    borderTopRightRadius: 20,
    borderTopLeftRadius: 20,
    position: 'absolute',
    width: '100%',
    backgroundColor: 'white',
    bottom: 0,
    alignItems: 'center',
    shadowColor: 'lightgrey',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 10,
  },
  modelContent: {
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
  listenerName: { fontSize: 16, fontWeight: '500', color: Colors.black },
  listenerDetails: {
    marginTop: 2,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 5,
  },
  listenerDetailsText: {
    fontSize: 12,
    fontWeight: '400',
    color: Colors.black,
  },
  listenerBioText: {
    width: '100%',
    textAlign: 'left',
    fontSize: 12,
    fontWeight: '400',
    color: Colors.black,
    marginTop: 5,
    marginBottom: 15,
  },
  buttonsWrapper: {
    display: 'flex',
    justifyContent: 'space-between',
    width: '100%',
    flexDirection: 'row',
    marginBottom: 20,
  },
  btnText: {
    marginLeft: 10,
    fontSize: 12,
    fontWeight: '700',
    color: Colors.primaryBlue950,
  },
  ratingContainer: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 5,
  },
  ratingWrapper: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#DDF3F6',
    padding: 4,
    paddingLeft: 6,
    paddingRight: 6,
    borderRadius: 4,
  },
  ratingText: {
    marginRight: 5,
    fontSize: 12,
    fontWeight: '600',
    color: Colors.primaryBlue950,
  },
});
