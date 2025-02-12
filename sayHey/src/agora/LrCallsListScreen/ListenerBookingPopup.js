// To continue the the jobcard flow while adding customer request
import React, { useEffect, useState } from 'react';
import {
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Dimensions,
  Image,
} from 'react-native';
import ListenerCallBookingPopup from './ListenerCallBookingPopup';
import { icons } from '../../theme';
import { appsFlyerLogEvent } from '../../services/AppsFlyerConfig';
import { AppEventsLogger } from 'react-native-fbsdk-next';

const windowHeight = Dimensions.get('window').height;

const ListenerBookingPopup = ({ listenerData, closePopup, OnRefresh }) => {
  console.log('listenerData', listenerData);
  const [callBook, setCallBook] = useState(false);

  useEffect(() => {
    if (callBook) {
      // AppsFlyerTracking
      appsFlyerLogEvent({ eventName: 'StartCallButtonClicked' });
      AppEventsLogger.logEvent('StartCallButtonClicked');
    }
  }, [callBook]);

  return callBook ? (
    <ListenerCallBookingPopup
      OnRefresh={() => OnRefresh()}
      listenerData={listenerData}
      closePopup={() => closePopup()}
    />
  ) : (
    <Modal
      animationType="slide"
      transparent={true}
      visible={true}
      onRequestClose={() => {
        closePopup();
      }}>
      <TouchableOpacity
        onPress={() => closePopup()}
        style={styles.popupBackground}>
        <View style={styles.centeredView}>
          <View style={styles.modalView}>
            <View
              style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                width: '100%',
                backgroundColor: 'white',
                padding: 25,
                borderRadius: 15,
              }}>
              <View
                style={{
                  display: 'flex',
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}>
                <Image
                  source={{ uri: listenerData.profilePhoto }}
                  style={{
                    width: 80,
                    height: 80,
                    borderRadius: 40,
                    marginRight: 15,
                  }}
                />
                <View
                  style={{
                    flex: 1,
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'flex-start',
                  }}>
                  <View
                    style={{
                      display: 'flex',
                      flexDirection: 'row',
                      alignItems: 'center',
                    }}>
                    <Text
                      style={{
                        fontWeight: 'bold',
                        color: '#2E1730',
                        fontSize: 16,
                        marginRight: 5,
                        paddingLeft: 2,
                      }}>
                      {listenerData.fullName}
                    </Text>
                    <Image
                      source={icons.icVerifiedTick}
                      style={{ width: 15, height: 15 }}
                    />
                  </View>
                  <View
                    style={{
                      display: 'flex',
                      flexDirection: 'row',
                      alignItems: 'center',
                      marginTop: 5,
                    }}>
                    <Text style={{ fontWeight: 'bold', fontSize: 14 }}>
                      {listenerData.languageKnown}
                    </Text>
                  </View>
                  <View
                    style={{
                      display: 'flex',
                      flexDirection: 'row',
                      alignItems: 'center',
                      marginTop: 5,
                    }}>
                    <Text
                      style={{
                        fontWeight: 'bold',
                        color: '#2E1730',
                        marginRight: 5,
                        fontSize: 14,
                        paddingLeft: 2,
                      }}>
                      {listenerData.userRating}
                    </Text>
                    <Image
                      source={require('../../../assets/images/star_icon.png')}
                      style={{ width: 10, height: 10 }}
                    />
                  </View>
                </View>
                <View>
                  <Text
                    style={{
                      fontWeight: 'bold',
                      fontSize: 16,
                      color: '#2E1730',
                      textAlign: 'left',
                    }}>
                    ₹ {listenerData.userRate}/min
                  </Text>
                </View>
              </View>
              <View style={{ marginTop: 20, marginBottom: 20 }}>
                <Text>{listenerData.bio}</Text>
              </View>
              {/* <View style={{marginTop:20,marginBottom:30,display:'flex',flexDirection:'row',justifyContent:'space-between',alignItems:'center'}}>
                        <TouchableOpacity onPress={()=>alert('start chat')} style={{display:'flex',flexDirection:'row',justifyContent:'center',alignItems:'center',width:'46%',borderColor:'#2E1730',borderWidth:1,borderRadius:5}}>
                        <Image source={require('../../../assets/images/chat_icon.png')} style={{width:18,height:18}}/>
                            <Text style={{color:'#2E1730',textAlign:'center',padding:10,paddingLeft:5,fontWeight:'bold'}}>Send Message</Text>
                        </TouchableOpacity>
                        <TouchableOpacity onPress={()=>setCallBook(true)} style={{display:'flex',flexDirection:'row',justifyContent:'center',alignItems:'center',width:'46%',backgroundColor:'#2E1730',borderRadius:5}}>
                        <Image source={require('./call_icon.png')} style={{width:18,height:18}}/>
                            <Text style={{color:'white',textAlign:'center',padding:10,paddingLeft:5,fontWeight:'bold'}}>Start Call</Text>
                        </TouchableOpacity>
                </View> */}
              <View
                style={{
                  marginTop: 20,
                  marginBottom: 30,
                  display: 'flex',
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}>
                <TouchableOpacity
                  onPress={() => setCallBook(true)}
                  style={{
                    display: 'flex',
                    flexDirection: 'row',
                    justifyContent: 'center',
                    alignItems: 'center',
                    width: '100%',
                    backgroundColor: '#2E1730',
                    borderRadius: 5,
                  }}>
                  <Image
                    source={require('../../../assets/images/call_icon.png')}
                    style={{ width: 18, height: 18 }}
                  />
                  <Text
                    style={{
                      color: 'white',
                      textAlign: 'center',
                      padding: 10,
                      paddingLeft: 5,
                      fontWeight: 'bold',
                    }}>
                    Start Call
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
            {/* <View
              style={{
                flexDirection: 'row',
                width: '100%',
                justifyContent: 'center',
                padding: 20,
              }}>
              <TouchableOpacity
                style={styles.proceedBtn}
                onPress={() => alert('Yes')}>
                <Text style={styles.nextText}>YES</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.proceedBtnNo}
                onPress={() => alert('No')}>
                <Text style={[styles.nextText, {color: 'blue'}]}>NO</Text>
              </TouchableOpacity>
            </View> */}
          </View>
        </View>
      </TouchableOpacity>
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

export default ListenerBookingPopup;
