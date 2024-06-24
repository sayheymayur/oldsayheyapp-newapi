import React, { useState, useEffect } from 'react';
import { View, Text, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import ZegoUIKitPrebuiltCallService, {
  ZegoMenuBarButtonName,
  ZegoCountdownLabel,
} from '@zegocloud/zego-uikit-prebuilt-call-rn';
import { ZegoLayoutMode } from '@zegocloud/zego-uikit-rn';
import * as ZIM from 'zego-zim-react-native';
import * as ZPNs from 'zego-zpns-react-native';
import { ApiUrl, AsynstorageKey, KeyCenter } from '../services';
import moment from 'moment';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';

export const OnVoiceCall = async (userID, userName, props) => {
  return ZegoUIKitPrebuiltCallService.init(
    712575983,
    'ed4f44bfe200b145a1d6c9548e7db8b97b8b52cbe62415080263a6b99b332118',
    userID,
    userName,
    [ZIM, ZPNs],
    {
      ringtoneConfig: {
        incomingCallFileName: 'zego_incoming.mp3',
        outgoingCallFileName: 'zego_outgoing.mp3',
      },
      notifyWhenAppRunningInBackgroundOrQuit: true,

      androidNotificationConfig: {
        channelID: 'zego_uikit_call',
        channelName: 'zego_uikit_call',
      },

      avatarBuilder: ({ userInfo }) => {
        return (
          <View style={{ width: '100%', height: '100%' }}>
            <Image
              style={{ width: '100%', height: '100%' }}
              resizeMode="cover"
              // source={{ uri: `https://robohash.org/${userInfo.userID}.png` }}
              source={{ uri: `https://sayhey.co.in/img/user_logo.png` }}
            // source={{
            //   uri: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1288&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
            // }}
            />
          </View>
        );
      },

      requireConfig: data => {
        // console.log('danish',);

        return {
          onHangUp: duration => {
            console.log('danish', duration);
            OnClickEndVoiceCall()
            props.navigation.navigate('ListenerRatingReviewScreen');
            // console.log('Call End----', new Date());
          },

          // foregroundBuilder: () => (
          //   <ZegoCountdownLabel
          //     maxDuration={1 * 60}
          //     onCountdownFinished={() => {
          //       console.log('Countdown finished!!');
          //       ZegoUIKitPrebuiltCallService.hangUp();
          //     }}
          //   />
          // ),
          timingConfig: {
            isDurationVisible: true,
            // onDurationUpdate: duration => {
            //   console.log(
            //     '########CallWithInvitation onDurationUpdate',
            //     duration,
            //   );
            //   if (duration === 1 * 60) {
            //     ZegoUIKitPrebuiltCallService.hangUp();
            //   }
            // },
          },

          // durationConfig: {
          //   isVisible: true,
          //   onDurationUpdate: duration => {
          //     console.log(
          //       '########CallWithInvitation onDurationUpdate',
          //       duration,
          //     );
          //     if (duration === 10) {
          //       // ZegoUIKitPrebuiltCallService.hangUp(true);
          //       alert('Please topUp');
          //     } else if (duration === 15) {
          //       ZegoUIKitPrebuiltCallService.hangUp(true);
          //     }
          //   },
          // },
          topMenuBarConfig: {
            buttons: [ZegoMenuBarButtonName.minimizingButton],
          },
          onWindowMinimized: () => {
            // console.log('[Demo]CallInvitation onWindowMinimized');
            // props.navigation.navigate('ListenerScreen');
          },
          onWindowMaximized: () => {
            // console.log('[Demo]CallInvitation onWindowMaximized');
            props.navigation.navigate('ZegoUIKitPrebuiltCallInCallScreen');
          },
        };
      },
    },
  );
};


const OnClickEndVoiceCall = async () => {
  console.log("OnClickEndVoiceCall_functions")
  const _userToken = await AsyncStorage.getItem(AsynstorageKey.userToken)
  
  const dataBody = {
    SessionId: await AsyncStorage.getItem(AsynstorageKey.sessionId),
    SessionTime: moment(new Date()).format('YYYY-MM-DDTHH:mm:ss'),
    SessionType: 2,
  };
  console.log("OnClickEndVoiceCall_functions","body  ",dataBody,_userToken)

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
          'SeassionStartEnd_Api  Done',response.data
        );

        // props.navigation.navigate('LrBottomNavigation');

        try {
        } catch (e) { }
      }
    })
    .catch(error => {
      // console.log('error-- ', error);
    });
};