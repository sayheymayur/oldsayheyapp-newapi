import AsyncStorage from "@react-native-async-storage/async-storage";
import RNCallKeep from "react-native-callkeep";


const options = {
  ios: {
    appName: "sayHey",
  },
  android: {
    alertTitle: "Permissions required",
    alertDescription:
      "This application needs to access your phone accounts",
    cancelButton: "Cancel",
    okButton: "ok",
    imageName: "phone_account_icon",
  },
};
RNCallKeep.setup(options);
RNCallKeep.setAvailable(true);

// const displayListenerCall=async(sessionId)=>{
// let listenerData=JSON.parse(await AsyncStorage.getItem(sessionId))
// console.log('callkeep data',listenerData)
// RNCallKeep.displayIncomingCall(
//   listenerData.fullName,
//   listenerData.fullName,
//   'sayhey listener',
//   "test listener",
//   false,
//   null
// );
// }
const displayListenerCall=async(sessionId)=>{
    // let listenerData=JSON.parse(await AsyncStorage.getItem(sessionId))
    // console.log('callkeep data',listenerData)
    RNCallKeep.displayIncomingCall(
      "Test Listener",
      "Test Listener",
      'sayhey listener',
      "test listener",
      false,
      null
    );
    }

export {displayListenerCall}