import React, { useState, useEffect } from 'react';
import { Image, View, TouchableOpacity } from 'react-native';
import InCallManager from 'react-native-incall-manager';
import Toast from 'react-native-toast-message';

InCallManager.start({ media: 'audio' });

const VoiceCallControls = props => {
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
    <View
      style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        width: '100%',
        zIndex: 10,
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'space-evenly',
        alignItems: 'center',
        backgroundColor: 'white',
        height: '18%',
        margin: 0,
        padding: 0,
        borderTopRightRadius: 30,
        borderTopLeftRadius: 30,
      }}>
      <TouchableOpacity
        onPress={() => props.toggleMuteAudio()}
        style={[
          {
            display: 'flex',
            width: 48,
            height: 48,
            justifyConent: 'center',
            alignItems: 'center',
            backgroundColor: props.muteAudio ? '#2E1730' : '#616161',
            borderColor: props.muteAudio ? '#2E1730' : '#616161',
            borderRadius: 48,
          },
        ]}>
        <View
          style={{
            display: 'flex',
            width: 48,
            height: 48,
            justifyConent: 'center',
            alignItems: 'center',
          }}>
          <Image
            source={require('./micoff_icon.png')}
            style={{ width: 20, height: 20, margin: 14 }}
          />
        </View>
      </TouchableOpacity>
      <TouchableOpacity
        onPress={() => toggleSpeaker()}
        style={[
          {
            display: 'flex',
            width: 48,
            height: 48,
            justifyConent: 'center',
            alignItems: 'center',
            backgroundColor: speakerOn ? '#2E1730' : '#616161',
            borderColor: speakerOn ? '#2E1730' : '#616161',
            borderRadius: 48,
          },
        ]}>
        <View
          style={{
            display: 'flex',
            width: 48,
            height: 48,
            justifyConent: 'center',
            alignItems: 'center',
          }}>
          <Image
            source={require('./speaker_icon.png')}
            style={{ width: 24, height: 24, margin: 12 }}
          />
        </View>
      </TouchableOpacity>
      <TouchableOpacity
        onPress={() => props.endCall()}
        style={[
          {
            display: 'flex',
            width: 48,
            height: 48,
            justifyConent: 'center',
            alignItems: 'center',
            backgroundColor: '#EF4255',
            borderColor: '#EF4255',
            borderRadius: 48,
          },
        ]}>
        <View
          style={{
            display: 'flex',
            width: 48,
            height: 48,
            justifyConent: 'center',
            alignItems: 'center',
          }}>
          <Image
            source={require('./endcall_icon.png')}
            style={{ width: 24, height: 24, margin: 12 }}
          />
        </View>
      </TouchableOpacity>
    </View>
  );
};

export default VoiceCallControls;
