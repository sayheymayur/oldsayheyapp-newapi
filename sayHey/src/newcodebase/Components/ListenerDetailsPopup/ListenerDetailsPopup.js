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
import { icons } from '../../../theme';
import { appsFlyerLogEvent } from '../../../services/AppsFlyerConfig';
import { AppEventsLogger } from 'react-native-fbsdk-next';
import ListenerCallWaitingTimerPopup from '../ListenerCallWaitingTimerPopup/ListenerCallWaitingTimerPopup';
import Colors from '../../Styles/Colors';

const windowHeight = Dimensions.get('window').height;

export default ListenerDetailsPopup = ({
  updateSessionData,
  listenerData,
  closePopup,
  OnRefresh,
}) => {
  console.log('listenerData', listenerData);
  const [callBook, setCallBook] = useState(listenerData.immediateRequest);

  useEffect(() => {
    if (callBook) {
      // AppsFlyerTracking
      appsFlyerLogEvent({ eventName: 'StartCallButtonClicked' });
      AppEventsLogger.logEvent('StartCallButtonClicked');
    }
  }, [callBook]);

  return callBook ? (
    <ListenerCallWaitingTimerPopup
      updateSessionData={data => updateSessionData(data)}
      OnRefresh={() => OnRefresh()}
      listenerData={listenerData}
      closePopup={() => closePopup()}
    />
  ) : (
    <Modal animationType="slide" transparent={true} visible={true}>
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
                <Text style={styles.listenerDetailsText}>xxxx, xx years</Text>
                <Image
                  source={require('../../assets/dotIcon1.png')}
                  style={{ width: 4, height: 4, marginLeft: 4, marginRight: 4 }}
                />
                <Text style={styles.listenerDetailsText}>
                  xxx people helped
                </Text>
              </View>
              <Text style={styles.listenerBioText}>
                {listenerData.bio?.slice(0, 250)}
              </Text>
              <View style={styles.buttonsWrapper}>
                <TouchableOpacity
                  onPress={() =>
                    listenerData.availStatus == 1 ||
                    listenerData.availStatus == 3
                      ? setCallBook(true)
                      : null
                  }
                  style={[
                    GlobalStyle.smallBtn,
                    { backgroundColor: '#DDF3F6', width: '48%' },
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
                    { backgroundColor: '#DDF3F6', width: '48%' },
                  ]}>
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
                  sdfsd sdfsdfds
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
            <View
              style={{
                backgroundColor: '#F4FBFF',
                height: 180,
                width: '100%',
                borderTopWidth: 1,
                borderTopColor: Colors.primaryBlue400,

                alignItems: 'center',
              }}>
              <View
                style={{
                  backgroundColor: 'white',
                  height: 80,
                  width: '80%',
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
                    alignItems: 'center',
                  }}>
                  <Text
                    style={{
                      fontWeight: '400',
                      fontSize: 14,
                      color: Colors.black,
                      marginRight: 10,
                    }}>
                    Feedback text...
                  </Text>
                  <Text
                    style={{
                      fontWeight: '500',
                      fontSize: 12,
                      color: '#8E8E8E',
                    }}>
                    Yesterday
                  </Text>
                </View>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <Image
                    source={require('../../assets/starIcon.png')}
                    style={{ width: 12, height: 12 }}
                  />
                  <Image
                    source={require('../../assets/starIcon.png')}
                    style={{ width: 12, height: 12 }}
                  />
                  <Image
                    source={require('../../assets/starIcon.png')}
                    style={{ width: 12, height: 12 }}
                  />
                  <Image
                    source={require('../../assets/starIcon.png')}
                    style={{ width: 12, height: 12 }}
                  />
                </View>
              </View>
            </View>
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
    marginBottom: 20,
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
    marginBottom: 20,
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
    marginBottom: 20,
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
