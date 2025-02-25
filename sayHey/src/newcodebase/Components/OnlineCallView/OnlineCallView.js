import {
  Dimensions,
  View,
  StyleSheet,
  Text,
  TouchableOpacity,
  Image,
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
const { width, height } = Dimensions.get('window');

InCallManager.start({ media: 'audio' });

const OnlineCallView = props => {
  const navigation = useNavigation();
  // const [showPaymentPopup, setShowPaymentPopup] = useState(true);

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

  return (
    <View style={styles.container}>
      <BackgroundBlue
        width={width}
        height={height}
        style={{ zIndex: -1, elevation: -1, position: 'absolute' }}
      />
      {/* {showPaymentPopup && (
        <PaymentPopup closePopup={() => setShowPaymentPopup(false)} />
      )} */}
      <View style={styles.listenerNameWrapper}>
        <Text style={styles.listenerName}>{props.data.listenerName}</Text>
        <View style={styles.listenerStatusWrapper}>
          <Image
            source={require('../../assets/onlineIcon.png')}
            style={styles.listenerStatusIndicator}
          />
          <Text style={styles.listenerStatusText}>Listener status</Text>
        </View>

        <Text style={styles.callDurationText}>
          {!props.timerOn
            ? 'Connecting...'
            : new Date(props.timer * 1000).toISOString().substring(14, 19)}
        </Text>
      </View>
      <View style={styles.profileImageWrapper}>
        <Image
          source={{
            uri: props.data.profilePhoto,
          }}
          style={styles.profileImage}
        />
        {/* <View style={styles.listenerPreview.container}>
          <View style={styles.listenerPreview.headerWrapper}>
            <View style={styles.listenerPreview.listenerDataWrapper}>
              <Text style={styles.listenerPreview.listenerName}>
                Arun Muttha
              </Text>
              <View style={styles.listenerPreview.listenerDetails}>
                <Text style={styles.listenerPreview.listenerDetailsText}>
                  Male, 28 years
                </Text>
                <Image
                  source={require('../../assets/dotIcon1.png')}
                  style={{ width: 4, height: 4, marginLeft: 4, marginRight: 4 }}
                />
                <Text style={styles.listenerPreview.listenerDetailsText}>
                  297 people helped
                </Text>
              </View>
            </View>
            <View style={styles.listenerPreview.ratingWrapper}>
              <Text style={styles.listenerPreview.ratingText}>4.8</Text>
              <Image
                source={require('../../assets/starIcon.png')}
                style={{ width: 12, height: 12 }}
              />
            </View>
          </View>
          <View style={{ marginTop: 20, marginBottom: 20 }}>
            <Text style={styles.listenerPreview.listenerDetailsText}>
              I lost all my savings on stock trading, but managed to turn things
              around and get my life back. You can too!
            </Text>
          </View>
        </View> */}
        {/* <View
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
                Arun Muttha
              </Text>
              <View
                style={{
                  marginTop: 2,
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                <Text
                  style={{
                    fontSize: 12,
                    fontWeight: '400',
                    color: Colors.black,
                  }}>
                  Male, 28 years
                </Text>
                <Image
                  source={require('../../assets/dotIcon1.png')}
                  style={{ width: 4, height: 4, marginLeft: 4, marginRight: 4 }}
                />
                <Text
                  style={{
                    fontSize: 12,
                    fontWeight: '400',
                    color: Colors.black,
                  }}>
                  297 people helped
                </Text>
              </View>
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
                4.8
              </Text>
              <Image
                source={require('../../assets/starIcon.png')}
                style={{ width: 12, height: 12 }}
              />
            </View>
          </View>
          <View
            style={{
              width: '100%',
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
              marginTop: 15,
            }}>
            <Text
              style={{
                color: Colors.black,
                fontWeight: '400',
                fontSize: 12,
                textAlign: 'start',
                width: '100%',
              }}>
              I lost all my savings on stock trading, but managed to turn things
              around and get my life back. You can too!
            </Text>
          </View>
        </View> */}
      </View>
      <View style={styles.actionButtonWrapper}>
        <TouchableOpacity
          onPress={() => toggleSpeaker()}
          style={[
            styles.loudSpeakerBtn,
            {
              backgroundColor: speakerOn ? Colors.primaryGreen400 : '#EBEFED',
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
  );
};

export default OnlineCallView;

const styles = StyleSheet.create({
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
  listenerNameWrapper: { justifyContent: 'center', alignItems: 'center' },
  listenerName: {
    fontWeight: '500',
    color: Colors.black,
    fontSize: 28,
  },
  listenerStatusWrapper: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  listenerStatusIndicator: { width: 7, height: 7, marginRight: 5 },
  listenerStatusText: {
    fontWeight: '500',
    color: Colors.black,
    fontSize: 16,
    marginTop: 15,
    marginBottom: 15,
  },
  callDurationText: {
    fontSize: 12,
    color: Colors.black,
    fontWeight: '500',
  },
  profileImageWrapper: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileImage: {
    width: 150,
    height: 150,
    borderRadius: 150,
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
