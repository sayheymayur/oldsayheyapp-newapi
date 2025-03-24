import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import RNCallKeep from 'react-native-callkeep';
// import { ApiUrl } from '../src/services';
import { doc, onSnapshot, updateDoc } from 'firebase/firestore';
// import { db } from '../firebase';
import { db } from '../../../firebase';
import { BaseUrl } from '../Api/Url';
// import { useNavigation } from "@react-navigation/native";

const setupCallNotification = async () => {
  const options = {
    ios: {
      appName: 'sayHey',
    },
    android: {
      alertTitle: 'Permissions required',
      alertDescription: 'This application needs to access your phone accounts',
      cancelButton: 'Cancel',
      okButton: 'ok',
      imageName: 'phone_account_icon',
    },
  };
  await RNCallKeep.setup(options).then(accepted => {
    console.log('callkepp status', accepted);
  });
  RNCallKeep.setAvailable(true);
};

const displayListenerCall = async sessionId => {
  console.log('displayListenerCall called ' + sessionId);
  // const { navigate } = useNavigation();
  let listenerData = JSON.parse(await AsyncStorage.getItem(sessionId));
  console.log('callkeep data', listenerData);
  if (listenerData.callLocalStatus) {
    console.log('call already started');
    return;
  } else
    RNCallKeep.displayIncomingCall(
      sessionId,
      listenerData.fullName,
      'sayhey listener',
      'test listener',
      false,
      null,
    );
  RNCallKeep.addEventListener('endCall', ({ callUUID }) => {
    console.log('call ended', callUUID);
    console.log('callkeep data2', listenerData);
    OnClickCancelCallRequestByCallkeepDecline(callUUID);
  });
  RNCallKeep.addEventListener('answerCall', async ({ callUUID }) => {
    console.log('callkeep data3', listenerData);
    console.log('answercall');
    RNCallKeep.backToForeground();
    RNCallKeep.reportEndCallWithUUID(callUUID, 4);
    // navigate('ListenerScreen')
    // OnClickCallJoin(callUUID);
  });
};

const cancelCallNotification = callUUID => {
  RNCallKeep.reportEndCallWithUUID(callUUID, 4);
};
// const displayListenerCall=async(sessionId)=>{
//     // let listenerData=JSON.parse(await AsyncStorage.getItem(sessionId))
//     // console.log('callkeep data',listenerData)
//     RNCallKeep.displayIncomingCall(
//       "Test Listener",
//       "Test Listener",
//       'sayhey listener',
//       "test listener",
//       false,
//       null
//     );
//     }

const OnClickCallJoin = _sessionId => {
  updateDoc(doc(db, 'calls', _sessionId), {
    userJoinStatus: 'online',
  });
};

// ================================== OnClick Cancel Call Request Function ==================================

const OnClickCancelCallRequestByCallkeepDecline = async _sessionId => {
  const _userToken = await AsyncStorage.getItem('accessToken');
  const params = {};
  await axios
    .post(
      BaseUrl +
        'sayhey/RequestListenerSessionCancel?sessionId=' +
        _sessionId +
        '&cancellationType=2',
      params,
      {
        headers: {
          'content-type': 'application/json',
          Authorization: `Bearer ${_userToken}`,
        },
      },
    )
    .then(async response => {
      if (response.data.success == true) {
        updateDoc(doc(db, 'calls', _sessionId), {
          userJoinStatus: 'declined',
        });
        console.log('call cancelled by callkeep decline', _sessionId);
      }
    })
    .catch(error => {
      console.log('Cancel call callkeep error: ', error);
    });
};

export { setupCallNotification, displayListenerCall, cancelCallNotification };
