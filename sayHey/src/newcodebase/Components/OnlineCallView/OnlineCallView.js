import {
  Dimensions,
  View,
  StyleSheet,
  Text,
  TouchableOpacity,
  Image,
  Modal,
  AppState,
  Platform,
} from 'react-native';
import BackgroundBlue from '../Background/BackgroundBlue';
import AvatarGroup from '../AvatarGroup/AvatarGroup';
import Colors from '../../Styles/Colors';
import { useNavigation } from '@react-navigation/native';
import ListenerPreview from '../ListenerPreview/ListenerPreview';
import PaymentPopup from '../PaymentPopup/PaymentPopup';
import { useEffect, useState } from 'react';
import InCallManager from 'react-native-incall-manager';
import Toast from 'react-native-toast-message';
import Banner from '../CallWindow/Banner';
import EndCallPopup from './EndCallPopup';

const { width, height } = Dimensions.get('window');

InCallManager.start({ media: 'audio' });

const OnlineCallView = props => {
  const navigation = useNavigation();
  const [showFullBio, setShowFullBio] = useState(false);
  const [showGobackPopup, setShowGobackPopup] = useState(false);
  // const [showPaymentPopup, setShowPaymentPopup] = useState(true);
  const [displayStatus, setDisplayStatus] = useState('Window');
  const [speakerOn, setSpeakerOn] = useState(false);

  const toggleSpeaker = () => {
    InCallManager.setSpeakerphoneOn(!speakerOn);
    setSpeakerOn(!speakerOn);
  };
  useEffect(() => {
    InCallManager.start({ media: 'audio' });
    InCallManager.startProximitySensor();
    return () => {
      setSpeakerOn(false);
      InCallManager.stopProximitySensor();
      InCallManager.stop();
      console.log('Incallmanager cleaned up');
    };
  }, []);

  useEffect(() => {
    if (speakerOn) {
      Toast.show({
        type: 'info',
        text1: 'Loudspeaker is on!',
      });
    } else {
      Toast.show({
        type: 'info',
        text1: 'Loudspeaker is off!',
      });
    }
  }, [speakerOn]);

    const toggleMuteAudio = async () => {
    let muteStatus = await agoraEngineRef.current?.muteLocalAudioStream(
      !muteAudio,
    );
    console.log('muteStatus', muteStatus);
    setMuteAudio(!muteAudio);
  };
  const handleEndCallPress = () => {
    console.log('-----------------------------')
    props.endCall();
  };
  if (props.backgroundMode) {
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
                {props.data.listenerName}
              </Text>
              <Image
                source={{
                  uri: props.data.profilePhoto,
                }}
                style={{
                  width: 60,
                  height: 60,
                  borderRadius: 60,
                  borderColor: 'white',
                  borderWidth: 1,
                  resizeMode: 'contain',
                  marginTop: 20,
                  marginBottom: 20,
                }}
              />
              <Text
                style={{
                  fontWeight: '500',
                  color: Colors.black,
                  fontSize: 10,
                  textAlign: 'center',
                }}>
                {!props.timerOn
                  ? 'Connecting...'
                  : new Date(props.timer * 1000)
                      .toISOString()
                      .substring(14, 19)}
              </Text>
            </View>
          </View>
        </View>
      </Modal>
    );
  } else
    return (
      <>
        {props.timerOn && props.displayStatus == 'Window' && (
          <Modal
            onRequestClose={() => setShowGobackPopup(true)}
            animationType="none"
            transparent={true}
            visible={true}>
            <View style={styles.popupBackground}>
              {showGobackPopup && (
                <EndCallPopup
                  endCallPress={() => handleEndCallPress()}
                  continueCallPress={() => setShowGobackPopup(false)}
                />
              )}
              {Platform.OS == 'android' && (
                <TouchableOpacity onPress={() => setShowGobackPopup(true)}>
                  <Image
                    source={require('../../assets/closeIcon1.png')}
                    style={{ width: 16, height: 12, margin: 20 }}
                  />
                </TouchableOpacity>
              )}

              <View style={styles.container}>
                {Platform.OS == 'ios' && (
                  <View
                    style={{
                      width: width,
                      position: 'absolute',
                      backgroundColor: 'white',
                      height: 100,
                      justifyContent: 'flex-end',
                    }}>
                    <TouchableOpacity onPress={() => setShowGobackPopup(true)}>
                      <Image
                        resizeMethod="auto"
                        source={require('../../assets/backIcon.png')}
                        style={{ width: 12, height: 17, margin: 20 }}
                      />
                    </TouchableOpacity>
                  </View>
                )}
                <BackgroundBlue
                  width={width}
                  height={height}
                  style={{ zIndex: -1, elevation: -1, position: 'absolute' }}
                />
                <View style={styles.listenerNameWrapper}>
                  <Text style={styles.listenerName}>
                    {props.data.listenerName}
                  </Text>
                  <View style={styles.listenerStatusWrapper}>
                    <Image
                      source={require('../../assets/onlineIcon.png')}
                      style={styles.listenerStatusIndicator}
                    />
                    <Text style={styles.listenerStatusText}>
                      Listener status
                    </Text>
                  </View>

                  <Text style={styles.callDurationText}>
                    {!props.timerOn
                      ? 'Connecting...'
                      : new Date(props.timer * 1000)
                          .toISOString()
                          .substring(14, 19)}
                  </Text>
                </View>
                <View style={styles.profileImageWrapper}>
                  <Image
                    source={{
                      uri: props.data.profilePhoto,
                    }}
                    style={
                      showFullBio
                        ? styles.profileImageSmall
                        : styles.profileImage
                    }
                  />

                  <View
                    style={{
                      backgroundColor: '#E9F8FC',
                      borderRadius: 8,
                      padding: 20,

                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginTop: 20,
                    }}>
                    <View
                      style={{
                        width: '100%',
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                        alignItems: 'flex-start',
                      }}>
                      <View
                        style={{
                          display: 'flex',
                          flexDirection: 'column',
                          justifyContent: 'flex-start',
                          alignItems: 'flex-start',
                        }}>
                        <Text
                          style={{
                            fontSize: 16,
                            fontWeight: '500',
                            color: Colors.black,
                          }}>
                          {props.listenerDetails.fullName}
                        </Text>
                        <View
                          style={{
                            marginTop: 2,
                            flexDirection: 'row',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}>
                          {props.listenerDetails.gender.length > 0 && (
                            <Text
                              style={{
                                fontSize: 12,
                                fontWeight: '400',
                                color: Colors.black,
                              }}>
                              {props.listenerDetails.gender},{' '}
                              {props.listenerDetails.age} years
                            </Text>
                          )}

                          {props.listenerDetails.gender.length > 0 && (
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
                          <Text
                            style={{
                              fontSize: 12,
                              fontWeight: '400',
                              color: Colors.black,
                            }}>
                            {props.listenerDetails.totalSessions} people helped
                          </Text>
                        </View>
                        {props.listenerDetails.languageKnown.length > 0 && (
                          <View style={styles.listenerDetails}>
                            <Text
                              style={[
                                styles.listenerDetailsText,
                                { fontSize: 10 },
                              ]}>
                              {props.listenerDetails.languageKnown.trim()}
                            </Text>
                          </View>
                        )}
                      </View>
                      <View
                        style={{
                          display: 'flex',
                          flexDirection: 'row',
                          justifyContent: 'center',
                          alignItems: 'center',
                          backgroundColor: '#DDF3F6',
                          padding: 4,
                          paddingLeft: 6,
                          paddingRight: 6,
                          borderRadius: 4,
                        }}>
                        <Text
                          style={{
                            marginRight: 5,
                            fontSize: 12,
                            fontWeight: 600,
                            color: Colors.primaryBlue950,
                          }}>
                          {props.listenerDetails.userRating}
                        </Text>
                        <Image
                          source={require('../../assets/starIcon.png')}
                          style={{ width: 12, height: 12 }}
                        />
                      </View>
                    </View>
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
                          width: '100%',
                          color: Colors.black,
                          fontWeight: '400',
                          fontSize:
                            props.listenerDetails.bio.length > 500 &&
                            showFullBio
                              ? 10
                              : 12,
                          textAlign: 'left',
                        }}>
                        {showFullBio
                          ? props.listenerDetails.bio
                          : props.listenerDetails.bio.slice(0, 200)}
                      </Text>
                      {props.listenerDetails.bio.length > 200 &&
                        !showFullBio && (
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
                </View>
                <View style={styles.actionButtonWrapper}>
                  <TouchableOpacity
                    onPress={() => toggleSpeaker()}
                    style={[
                      styles.loudSpeakerBtn,
                      {
                        backgroundColor: speakerOn
                          ? Colors.primaryGreen400
                          : '#EBEFED',
                      },
                    ]}>
                    <Image
                      source={
                        speakerOn
                          ? require('../../assets/speakerOn.png')
                          : require('../../assets/speakerOff.png')
                      }
                      style={{ width: 18, height: 18 }}
                    />
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => props.endCall()}
                    style={styles.endCallBtn}>
                    <Image
                      source={require('../../assets/endCallIcon.png')}
                      style={{ width: 24, height: 9 }}
                    />
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => props.toggleMuteAudio()}
                    style={[
                      styles.microphoneBtn,
                      {
                        backgroundColor: props.muteAudio
                          ? '#EBEFED'
                          : Colors.primaryGreen400,
                      },
                    ]}>
                    <Image
                      source={
                        props.muteAudio
                          ? require('../../assets/muteIcon.png')
                          : require('../../assets/unmuteIcon.png')
                      }
                      style={{ width: 24, height: 24 }}
                    />
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </Modal>
        )}

        {props.listenerDetails && (
          <CallConnectionLoader
            displayStatus={props.displayStatus}
            updateDisplayStatus={status => props.updateDisplayStatus(status)}
            data={props.listenerDetails}
            sessionData={props.data}
          />
        )}
        {props.displayStatus == 'Banner' && (
          <Banner
            displayTime={
              !props.timerOn
                ? 'Connecting...'
                : new Date(props.timer * 1000).toISOString().substring(14, 19)
            }
            listenerDetails={props.listenerDetails}
            backToCall={() => props.updateDisplayStatus('Window')}
            endCall={() => props.endCall()}
          />
        )}
      </>
    );
};

export default OnlineCallView;

const styles = StyleSheet.create({
  popupBackground: {
    height: height,
    backgroundColor: 'white',
  },
  centeredView: {
    flex: 1,
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
  },
  modalView: {
    width: '100%',
    backgroundColor: 'white',
  },
  container: {
    position: 'absolute',
    width: width,
    height: height,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    padding: width * 0.08,
    paddingTop: Platform.OS == 'ios' ? width * 0.08 * 2 : width * 0.08,
  },
  listenerNameWrapper: {
    marginTop: Platform.OS == 'ios' ? 120 : 30,
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  listenerName: {
    fontWeight: '500',
    color: Colors.black,
    fontSize: 28,
  },
  listenerStatusWrapper: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 15,
  },
  listenerStatusIndicator: { width: 7, height: 7, marginRight: 5 },
  listenerStatusText: {
    fontWeight: '500',
    color: Colors.black,
    fontSize: 16,
  },
  callDurationText: {
    fontSize: 24,
    color: Colors.black,
    fontWeight: '500',
  },
  profileImageWrapper: {
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  profileImage: {
    width: 190,
    height: 190,
    borderRadius: 190,
    borderColor: 'white',
    borderWidth: 2,
    resizeMode: 'contain',
  },
  profileImageSmall: {
    width: 80,
    height: 80,
    borderRadius: 80,
    borderColor: 'white',
    borderWidth: 2,
    resizeMode: 'contain',
  },
  actionButtonWrapper: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 50,
  },
  loudSpeakerBtn: {
    minWidth: 60,
    minHeight: 60,
    borderRadius: 60,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  endCallBtn: {
    backgroundColor: '#FFBCB8',
    minWidth: 60,
    minHeight: 60,
    borderRadius: 60,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  microphoneBtn: {
    minWidth: 60,
    minHeight: 60,
    borderRadius: 60,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  listenerPreview: {
    container: {
      marginTop: 20,
      backgroundColor: '#E9F8FC',
      borderRadius: 8,
      padding: 20,
      marginBottom: 20,
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    headerWrapper: {
      width: '100%',
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
    },
    avatar: {
      width: 40,
      height: 40,
      backgroundColor: 'black',
      borderRadius: 20,
      borderColor: 'black',
      borderWidth: 2,
    },
    listenerDataWrapper: {
      marginLeft: 10,
      width: '70%',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'flex-start',
      alignItems: 'flex-start',
    },
    listenerName: { fontSize: 16, fontWeight: '500', color: Colors.black },
    listenerDetails: {
      marginTop: 2,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
    },
    listenerDetailsText: {
      fontSize: 12,
      fontWeight: '400',
      color: Colors.black,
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
  },
});
