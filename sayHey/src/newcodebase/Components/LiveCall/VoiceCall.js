import React, { useRef, useState, useEffect } from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';
import { PermissionsAndroid, Platform } from 'react-native';
import {
  createAgoraRtcEngine,
  ChannelProfileType,
  ClientRoleType,
  IRtcEngine,
  RtcConnection,
  IRtcEngineEventHandler,
} from 'react-native-agora';
import VoicCallView from './VoiceCallView';
import VoiceCallControls from './VoiceCallControls';
import Toast from 'react-native-toast-message';
import OnlineCallView from '../OnlineCallView/OnlineCallView';
import MatchListenerLoader from '../MatchListenerLoader/MatchListenerLoader';
import CallConnectionLoader from '../CallConnectionLoader/CallConnectionLoader';

// Define basic information
const appId = '12d9ef79b2f64664be83b3b86aa884a0';
const uid = 0; // Local user Uid, no need to modify
const tokenUrl = 'https://agora-token-service-production-9363b.up.railway.app';

const VoiceCall = props => {
  const agoraEngineRef = useRef(); // IRtcEngine instance
  const [isJoined, setIsJoined] = useState(false); // Whether the local user has joined the channel
  const [isHost, setIsHost] = useState(true); // User role
  const [remoteUid, setRemoteUid] = useState(0); // Uid of the remote user
  const [message, setMessage] = useState(''); // User prompt message
  const eventHandler = useRef(); // Callback functions
  const [muteAudio, setMuteAudio] = useState(false);
  const [token, setToken] = useState(null);

  useEffect(() => {
    getPermission();
    generateAgoraToken();

    // Release memory when the App is closed
    return () => {
      leave();
      agoraEngineRef.current?.unregisterEventHandler();
      agoraEngineRef.current?.release();
    };
  }, []);

  const generateAgoraToken = async () => {
    const channel = props.data.sessionId;
    const UID = 0;
    await fetch(`${tokenUrl}/rtc/${channel}/publisher/uid/${UID}`)
      .then(response => {
        response.json().then(data => {
          console.log('rtcToken', data.rtcToken);
          setToken(data.rtcToken);
          // Initialize the engine when the App starts
          setupAudioSDKEngine(data.rtcToken);
        });
      })
      .catch(function (err) {
        console.log('Fetch Error generateAgoraToken', err);
      });
  };

  const getPermission = async () => {
    if (Platform.OS === 'android') {
      let granted = await PermissionsAndroid.requestMultiple([
        PermissionsAndroid.PERMISSIONS.RECORD_AUDIO,
      ]);
      console.log('getPermission called', granted);
    }
  };

  // Define the setupAudioSDKEngine method called when the App starts
  const setupAudioSDKEngine = async agoraToken => {
    try {
      // Create RtcEngine after obtaining device permissions
      //   if (Platform.OS === 'android') {
      //     await getPermission();
      //   }
      agoraEngineRef.current = createAgoraRtcEngine();
      const agoraEngine = agoraEngineRef.current;
      eventHandler.current = {
        onJoinChannelSuccess: () => {
          console.log('Successfully joined channel: ' + props.data.sessionId);
          setIsJoined(true);
        },
        onUserJoined: (_connection, uid) => {
          console.log('Remote user ' + uid + ' joined');
          setRemoteUid(uid);
        },
        onUserOffline: (_connection, uid) => {
          console.log('Remote user ' + uid + ' left the channel');
          setRemoteUid(0);
        },
        onNetworkQuality: async (...args) => {
          console.log('onNetworkQuality', args);

          if (args[1] == 0 && args[2] != 1)
            Toast.show({
              type: 'error',
              text1: 'Network connection is poor',
              text2: 'Please check your network connection!',
            });
          if (args[1] != 0 && args[2] != 1)
            Toast.show({
              type: 'info',
              text1: 'Listener facing network issues',
              text2:
                'Please stay on the call. Listener will join the call shortly!',
            });

          if (args[1] == 0 && args[2] == 1) props.userNetworkQualityStatus();
          if (args[1] != 0 && args[2] == 1)
            props.listenerNetworkQualityStatus();
        },
      };
      // Register the event handler
      agoraEngine.registerEventHandler(eventHandler.current);
      // Initialize the engine
      agoraEngine.initialize({
        appId: appId,
      });
      join(agoraToken);
    } catch (e) {
      console.log(e);
    }
  };

  // Define the join method called after clicking the join channel button
  const join = async agoraToken => {
    if (isJoined) {
      console.log('Already joined');
      return;
    }
    try {
      if (isHost) {
        console.log('AgoraJoinHostInit', agoraToken);
        // Join the channel as a broadcaster
        agoraEngineRef.current?.joinChannel(
          agoraToken,
          props.data.sessionId,
          uid,
          {
            // Set channel profile to live broadcast
            channelProfile: ChannelProfileType.ChannelProfileCommunication,
            // Set user role to broadcaster
            clientRoleType: ClientRoleType.ClientRoleBroadcaster,
            // Publish audio collected by the microphone
            publishMicrophoneTrack: true,
            // Automatically subscribe to all audio streams
            autoSubscribeAudio: true,
          },
        );
      } else {
        console.log('AgoraJoinAudienceInit');
        // Join the channel as an audience
        agoraEngineRef.current?.joinChannel(
          agoraToken,
          props.data.sessionId,
          uid,
          {
            // Set channel profile to live broadcast
            channelProfile: ChannelProfileType.ChannelProfileCommunication,
            // Set user role to audience
            clientRoleType: ClientRoleType.ClientRoleAudience,
            // Do not publish audio collected by the microphone
            publishMicrophoneTrack: false,
            // Automatically subscribe to all audio streams
            autoSubscribeAudio: true,
          },
        );
      }
    } catch (e) {
      console.log('agoraJoinError', e);
    }
  };
  // Define the leave method called after clicking the leave channel button
  const leave = () => {
    try {
      // Call leaveChannel method to leave the channel
      agoraEngineRef.current?.leaveChannel();
      setRemoteUid(0);
      setIsJoined(false);
      console.log('Left the channel');
      props.onEndCall();
    } catch (e) {
      console.log(e);
    }
  };

  const toggleMuteAudio = async () => {
    let muteStatus = await agoraEngineRef.current?.muteLocalAudioStream(
      !muteAudio,
    );
    console.log('muteStatus', muteStatus);
    setMuteAudio(!muteAudio);
  };

  useEffect(() => {
    if (muteAudio) {
      Toast.show({
        type: 'info',
        text1: 'Microphone muted!',
      });
    } else {
      Toast.show({
        type: 'info',
        text1: 'Microphone is on!',
      });
    }
  }, [muteAudio]);

  if (props.timerOn)
    return (
      <OnlineCallView
        listenerDetails={props.listenerDetails}
        data={{
          listenerName: props.data.listenerName,
          profilePhoto: props.data.profilePhoto,
        }}
        timer={props.timer}
        timerOn={props.timerOn}
        muteAudio={muteAudio}
        toggleMuteAudio={() => toggleMuteAudio()}
        endCall={() => leave()}
      />
    );
  else return <CallConnectionLoader data={props.listenerDetails} />;
  // Render user interface
  // return (
  //   <View
  //     style={{
  //       height: '100%',
  //       display: 'flex',
  //       flexDirection: 'column',
  //       justifyContent: 'space-between',
  //     }}>
  //     <VoicCallView
  //       data={{
  //         listenerName: props.data.listenerName,
  //         profilePhoto: props.data.profilePhoto,
  //       }}
  //       timer={props.timer}
  //       timerOn={props.timerOn}
  //     />
  //     {props.timerOn && (
  //       <VoiceCallControls
  //         muteAudio={muteAudio}
  //         toggleMuteAudio={() => toggleMuteAudio()}
  //         endCall={() => leave()}
  //       />
  //     )}
  //   </View>
  // );
};

export default VoiceCall;
