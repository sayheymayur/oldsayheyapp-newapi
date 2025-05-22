import React, { useEffect, useState } from 'react';
import {
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Dimensions,
  Image,
  ActivityIndicator,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

import axios from 'axios';
import PaymentPopup from '../PaymentPopup/PaymentPopup';
import { useNavigation } from '@react-navigation/native';
import { BaseUrl } from '../../Api/Url';
import Toast from 'react-native-toast-message';

const windowHeight = Dimensions.get('window').height;

const SECONDS_COUNT = 300;

export default ListenerCallWaitingTimerPopup = ({
  updateSessionData,
  listenerData,
  OnRefresh,
  closePopup,
}) => {
  const navigation = useNavigation();
  const [userToken, setUserToken] = useState('');
  const [walletModelVisible, setWalletModelVisibile] = useState(false);
  const [loading, setLoading] = useState(true);
  const [_seconds, _setSeconds] = useState(null);
  const [_isRunning, _setIsRunning] = useState(false);
  const [_minuteSecond, _setMinuteSecond] = useState(null);
  const [_sessionId, _setSessionId] = useState(null);
  const [walletBalanceLoading, setWalletBalanceLoading] = useState(true);
  const [cancelPressed, setCancelPressed] = useState(false);
  const [availableUserBalance, setAvailableUserBalance] = useState(null);

  useEffect(() => {
    console.log('listenerData', listenerData);
    GetUserWalletApiCall(listenerData?.userRate * 10, listenerData?.userId);
  }, []);

  // useEffect(() => {
  //   let interval;

  //   if (_isRunning && _seconds > 0) {
  //     interval = BackgroundTimer.setInterval(() => {
  //       _setSeconds(prevSeconds => prevSeconds - 1);
  //       secondsToMinutes(_seconds);
  //     }, 1000);
  //   }
  //   if (_seconds === 0) {
  //     OnClickCancelCallRequest(3);
  //     closeCurrentPopup();
  //   }

  //   return () => {
  //     BackgroundTimer.clearInterval(interval);
  //   };
  // }, [_isRunning, _seconds]);

  // const secondsToMinutes = timerSecond => {
  //   const minutes = Math.floor(timerSecond / 60);
  //   const remainingSeconds = timerSecond % 60;

  //   _setMinuteSecond(
  //     minutes.toString().padStart(2, '0') +
  //       ':' +
  //       remainingSeconds.toString().padStart(2, '0'),
  //   );
  //   return `${minutes
  //     .toString()
  //     .padStart(2, '0')} minutes ${remainingSeconds} seconds`;
  // };

  // ================================== Get User Wallet Balance Function ==================================
  // Get User Wallet Balance Api call Function
  const GetUserWalletApiCall = async (balanceRequired, userId) => {
    let token = await AsyncStorage.getItem('accessToken');
    setUserToken(token);

    await axios
      .get(BaseUrl + 'sayhey/GetWalletBalance', {
        headers: {
          'content-type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
      })
      .then(async response => {
        if (response.data.success == true) {
          if (
            balanceRequired <= response.data.data.amount ||
            response.data.data.freeSessionAvailable > 0
          ) {
            // alert('balance available')
            let topupBalanceAvailable =
              response.data.data.amount / balanceRequired;
            BookListernerApiCall(userId, token, topupBalanceAvailable);
          } else {
            setWalletModelVisibile(true);
            setAvailableUserBalance(response.data.data.amount);
            // OnClickCloseCallRequest();
          }
          setWalletBalanceLoading(false);
          // _setLoadingVisible(false);
        }
      })
      .catch(error => {
        // _setLoadingVisible(false);
      });
  };

  // ================================== Listener Session Book Function ==================================
  // Listener Session Book Api call Function
  const BookListernerApiCall = async (userId, token, topupBalanceAvailable) => {
    //  alert('token'+token)
    const params = {};
    console.log('listenerBookApi', userId, token);
    await axios
      .post(
        BaseUrl + 'sayhey/RequestListenerSession?listenerId=' + userId,
        params,
        {
          headers: {
            'content-type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
        },
      )
      .then(async response => {
        if (response.data.success == true) {
          // alert('booking session id',response.data.data)
          // _setSessionId(response.data.data);
          // _setSeconds(SECONDS_COUNT);
          // _setIsRunning(true);
          // setLoading(false);
          // OnRefresh();

          let data = {
            ...listenerData,
            topupBalanceAvailable,
            type: 'call',
          };
          AsyncStorage.setItem(response.data.data, JSON.stringify(data));

          AsyncStorage.setItem('sessionId', response.data.data);
          // Save local listener details Object
          AsyncStorage.setItem('listnerDetailsObject', JSON.stringify(data));

          // navigation.navigate('CallScreen', {
          //   listenerDetails: listenerData,
          //   sessionId: response.data.data,
          // });
          updateSessionData({
            sessionId: response.data.data,
            listenerDetails: listenerData,
          });
        } else if (response.data.success == false) {
          alert(response.data.message);
          Toast.show({
            type: 'error',
            text1: 'Unable to book listener session',
            text2: response.data.message,
          });
          closeCurrentPopup();
        }
      })
      .catch(error => {
        console.log('Call seassion true----', error);
        // alert('Call booking error : ', error);
        Toast.show({
          type: 'error',
          text1: 'Error in booking session',
          text2: error,
        });
        closeCurrentPopup();
      });
  };

  // ================================== OnClick Cancel Call Request Function ==================================

  // const OnClickCancelCallRequest = cancellationType => {
  //   const params = {};
  //   axios
  //     .post(
  //       ApiUrl.CancelSessionRequest +
  //         _sessionId +
  //         '&cancellationType=' +
  //         cancellationType,
  //       params,
  //       {
  //         headers: {
  //           'content-type': 'application/json',
  //           Authorization: `Bearer ${userToken}`,
  //         },
  //       },
  //     )
  //     .then(async response => {
  //       console.log('session cancelled after waiting timer', response);
  //     })
  //     .catch(error => {
  //       console.log('cancel after waiting timer error', error);
  //     });
  // };

  const closeCurrentPopup = () => {
    OnRefresh();
    closePopup();
  };
  // const cancelRequest = () => {
  //   OnClickCancelCallRequest(1);
  //   alert(
  //     'Oops, you canceled! Just remember . We’re here when you’re ready don’t wait too long to feel better!',
  //   );
  //   closeCurrentPopup();
  // };

  if (walletModelVisible)
    return (
      // <UserProfileView
      //   listenerDetails={listenerData}
      //   OnclickClose={closeCurrentPopup}
      //   viewProfileFlag={0}
      // />
      <PaymentPopup
        availableUserBalance={availableUserBalance}
        listenerDetails={listenerData}
        closePopup={closeCurrentPopup}
      />
    );

  if (!walletModelVisible && !walletBalanceLoading)
    return (
      <Modal
        animationType="slide"
        transparent={true}
        visible={true}
        // onRequestClose={() => {
        //   closeCurrentPopup();
        // }}
      >
        {/* <TouchableOpacity onPress={() => closeCurrentPopup()} style={styles.popupBackground}> */}
        <View style={styles.popupBackground}>
          <View style={styles.centeredView}>
            <View style={styles.modalView}>
              <View
                style={{
                  width: '100%',
                  backgroundColor: 'white',
                  padding: 20,
                  borderRadius: 15,
                  height: windowHeight,
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                }}>
                <ActivityIndicator size={32} color={'#2E1730'} />
              </View>
              {/* {loading ? (
                <View
                  style={{
                    width: '100%',
                    backgroundColor: 'white',
                    padding: 20,
                    borderRadius: 15,
                    height: 400,
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                  }}>
                  <ActivityIndicator size={32} color={'#2E1730'} />
                </View>
              ) : (
                <View
                  style={{
                    width: '100%',
                    backgroundColor: 'white',
                    padding: 20,
                    borderRadius: 15,
                  }}>
                  <View
                    style={{
                      marginTop: 20,
                      marginBottom: 50,
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'center',
                      alignItems: 'center',
                    }}>
                    <Image
                      source={require('../../../../assets/images/callPopup.png')}
                      style={{ width: 177, height: 120, marginBottom: 15 }}
                    />
                    <Text
                      style={{
                        color: '#2E1730',
                        width: '95%',
                        textAlign: 'center',
                        padding: 15,
                        fontWeight: 'bold',
                        fontSize: 20,
                      }}>
                      Whoohooo! Call request successfully sent{' '}
                    </Text>
                    <Text
                      style={{
                        color: '#2E1730',
                        textAlign: 'center',
                        padding: 15,
                        fontWeight: 'bold',
                        fontSize: 24,
                      }}>
                      {_minuteSecond}
                    </Text>
                    <View
                      style={{
                        padding: 15,
                        width: '90%',
                        display: 'flex',
                        flexDirection: 'row',
                        alignItems: 'flex-start',
                      }}>
                      <Image
                        source={require('../../../../assets/images/info.png')}
                        style={{ width: 24, height: 24, marginRight: 15 }}
                      />
                      <Text>
                        Buffer time for 5 mins has been initiated once the
                        listener joins you’ll be notified{' '}
                      </Text>
                    </View>
                    <View
                      style={{
                        padding: 15,
                        width: '90%',
                        display: 'flex',
                        flexDirection: 'row',
                        alignItems: 'flex-start',
                        marginBottom: 10,
                      }}>
                      <Image
                        source={require('../../../../assets/images/eye-off.png')}
                        style={{ width: 24, height: 24, marginRight: 12 }}
                      />
                      <Text>
                        Don’t worry! You can go back and use the app. You wont
                        be charged until your conversation starts{' '}
                      </Text>
                    </View>
                    {!cancelPressed && (
                      <TouchableOpacity
                        style={{
                          width: '100%',
                          borderColor: '#2E1730',
                          borderWidth: 1,
                          borderRadius: 5,
                        }}>
                        <Text
                          style={{
                            color: '#2E1730',
                            textAlign: 'center',
                            padding: 15,
                            fontWeight: 'bold',
                          }}>
                          Take a deep breath and wait
                        </Text>
                      </TouchableOpacity>
                    )}
                    {!cancelPressed && (
                      <TouchableOpacity
                        onPress={() => setCancelPressed(true)}
                        style={[
                          GlobalStyle.fullBtn,
                          {
                            marginTop: 20,
                            backgroundColor: '#F5B700',
                            borderColor: '#F5B700',
                          },
                        ]}>
                        <Text style={{ color: 'white', fontWeight: 'bold' }}>
                          Cancel Request
                        </Text>
                      </TouchableOpacity>
                    )}

                    {cancelPressed && (
                      <View
                        style={{
                          width: '100%',
                        }}>
                        <Text
                          style={{
                            color: '#2E1730',
                            textAlign: 'center',
                            padding: 15,
                            fontWeight: 'bold',
                          }}>
                          Someone's ready to listen to you. Don't hit
                          cancel—your story matters!
                        </Text>
                      </View>
                    )}
                    {cancelPressed && (
                      <TouchableOpacity
                        onPress={() => setCancelPressed(false)}
                        style={{
                          width: '100%',
                          borderColor: '#2E1730',
                          backgroundColor: '#2E1730',
                          borderWidth: 1,
                          borderRadius: 5,
                        }}>
                        <Text
                          style={{
                            color: 'white',
                            textAlign: 'center',
                            padding: 15,
                            fontWeight: 'bold',
                          }}>
                          Continue Request
                        </Text>
                      </TouchableOpacity>
                    )}
                    {cancelPressed && (
                      <TouchableOpacity
                        onPress={() => cancelRequest()}
                        style={[
                          GlobalStyle.fullBtn,
                          {
                            marginTop: 20,
                            backgroundColor: '#F5B700',
                            borderColor: '#F5B700',
                          },
                        ]}>
                        <Text style={{ color: 'white', fontWeight: 'bold' }}>
                          Cancel Request
                        </Text>
                      </TouchableOpacity>
                    )}
                  </View>
                </View>
              )} */}
            </View>
          </View>
        </View>
      </Modal>
    );
};

const styles = StyleSheet.create({
  popupBackground: {
    height: windowHeight,
    backgroundColor: 'rgba(0,0,0,0.3)',
  },
  proceedBtn: {
    width: '30%',
    height: 50,
    marginRight: 20,
    backgroundColor: 'blue',
    justifyContent: 'center',
    alignItems: 'center',
  },
  proceedBtnNo: {
    width: '30%',
    height: 50,
    marginRight: 20,
    borderWidth: 2,
    borderColor: 'blue',
    justifyContent: 'center',
    alignItems: 'center',
  },
  nextText: {
    fontWeight: 'bold',
    color: 'white',
  },
  centeredView: {
    flex: 1,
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
  modalText: {
    color: 'black',
    padding: 30,
    paddingBottom: 10,
    textAlign: 'center',
    fontWeight: 'bold',
  },
});
