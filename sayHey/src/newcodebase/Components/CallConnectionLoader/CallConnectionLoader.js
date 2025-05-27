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
import Colors from '../../Styles/Colors';
import { useNavigation } from '@react-navigation/native';
import Banner from '../CallWindow/Banner';
import { useEffect, useState } from 'react';
import GoBackPopup from './GoBackPopup';
import PipHandler, { usePipModeListener } from 'react-native-pip-android';
const { width, height } = Dimensions.get('window');

var Sound = require('react-native-sound');

Sound.setCategory('Playback');

var tone = new Sound('tone.mp3', Sound.MAIN_BUNDLE, error => {
  if (error) {
    console.log('failed to load the sound', error);
    return;
  }
  // if loaded successfully
  console.log(
    'duration in seconds: ' +
      tone.getDuration() +
      'number of channels: ' +
      tone.getNumberOfChannels(),
  );
});

export default CallConnectionLoader = props => {
  const [showFullBio, setShowFullBio] = useState(false);
  const inPipMode = usePipModeListener();
  const navigation = useNavigation();
  const [showGobackPopup, setShowGobackPopup] = useState(false);
  const [backgroundMode, setBackgroundMode] = useState(false);

  // const pipWidth = Math.round(width * 0.4); // 40% of the screen width
  // const pipHeight = Math.round((pipWidth * 9) / 16); // Maintain a 16:9 aspect ratio

  const pipWidth = 180;
  const pipHeight = 320;

  useEffect(() => {
    let appStateListener;
    if (Platform.OS == 'android')
      appStateListener = AppState.addEventListener(
        'change',
        _handleAppStateChange,
      );

    tone.setVolume(1);
    tone.setNumberOfLoops(-1);
    playPause();

    return () => {
      tone.stop();
      if (Platform.OS == 'android') appStateListener.remove();
    };
  }, []);

  const playPause = () => {
    tone.play(success => {
      if (success) {
        console.log('successfully finished playing');
      } else {
        console.log('playback failed due to audio decoding errors');
      }
    });
  };

  const _handleAppStateChange = nextAppState => {
    console.log('App state at connection loader:', nextAppState);
    if (nextAppState === 'background') {
      setBackgroundMode(true);
      PipHandler.enterPipMode(pipWidth, pipHeight); // Enter PiP mode with calculated dimensions
    } else setBackgroundMode(false);
  };

  const handleGoBackPress = () => {
    setShowGobackPopup(false);
    props.updateDisplayStatus('Banner');
  };

  // if (inPipMode) {
  //   return (
  //     <Modal>
  //       <View
  //         style={{
  //           flex: 1,
  //           width: '100%',
  //           backgroundColor: 'grey',
  //           justifyContent: 'center',
  //           alignItems: 'center',
  //         }}>
  //         <Text style={{ textAlign: 'center' }}>Waiting...</Text>
  //       </View>
  //     </Modal>
  //   );
  // } else

  if (inPipMode) {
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
                {props.data.fullName}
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
                Please Wait
              </Text>
            </View>
          </View>
        </View>
      </Modal>
    );
  } else
    return (
      <>
        {props.displayStatus == 'Window' && (
          <Modal
            onRequestClose={() => setShowGobackPopup(true)}
            animationType="none"
            transparent={true}
            visible={true}>
            <View style={styles.popupBackground}>
              {showGobackPopup && (
                <GoBackPopup
                  listenerName={props.data.fullName}
                  goBackPress={() => handleGoBackPress()}
                  keepWaitingPress={() => setShowGobackPopup(false)}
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
                  <Text style={styles.listenerName}>{props.data.fullName}</Text>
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
                    Waiting for {props.data.fullName} to join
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
                          {props.data.fullName}
                        </Text>
                        <View
                          style={{
                            marginTop: 2,
                            flexDirection: 'row',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}>
                          {props.data.gender.length > 0 && (
                            <Text
                              style={{
                                fontSize: 12,
                                fontWeight: '400',
                                color: Colors.black,
                              }}>
                              {props.data.gender}, {props.data.age} years
                            </Text>
                          )}

                          {props.data.gender.length > 0 && (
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
                            {props.data.totalSessions} people helped
                          </Text>
                        </View>
                        {props.data.languageKnown.length > 0 && (
                          <View style={styles.listenerDetails}>
                            <Text
                              style={[
                                styles.listenerDetailsText,
                                { fontSize: 10 },
                              ]}>
                              {props.data.languageKnown.trim()}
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
                          {props.data.userRating}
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
                          color: Colors.black,
                          fontWeight: '400',
                          fontSize:
                            props.data.bio.length > 500 && showFullBio
                              ? 10
                              : 12,

                          textAlign: 'start',
                          width: '100%',
                        }}>
                        {showFullBio
                          ? props.data.bio
                          : props.data.bio.slice(0, 200)}
                      </Text>
                      {props.data.bio.length > 200 && !showFullBio && (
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
                  <Image
                    source={require('../../assets/smallshader.png')}
                    style={{ width: 60, height: 60 }}
                  />

                  <Image
                    source={require('../../assets/smallshader.png')}
                    style={{ width: 60, height: 60 }}
                  />

                  <Image
                    source={require('../../assets/smallshader.png')}
                    style={{ width: 60, height: 60 }}
                  />
                </View>
              </View>
            </View>
          </Modal>
        )}
        {props.displayStatus == 'Banner' && (
          <Banner
            displayStatus={props.displayStatus}
            listenerDetails={props.data}
            backToCall={() => props.updateDisplayStatus('Window')}
            cancelSessionRequest={reasonCode =>
              props.cancelSessionRequest(reasonCode)
            }
          />
        )}
      </>
    );
};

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
    fontSize: 20,
    color: Colors.primaryGreen900,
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
});
