import React,{useState} from 'react';
import {Image,View,TouchableOpacity} from 'react-native'
import BtnTemplate from '../BtnTemplate';
import styles from '../../Style';
import InCallManager from 'react-native-incall-manager';

InCallManager.start({media: 'audio'});
InCallManager.stopProximitySensor()

const LoudSpeakerMute=()=> {
  const [speakerOn,setSpeakerOn]= useState(false)

const toggleSpeaker=()=>{
  InCallManager.setSpeakerphoneOn(!speakerOn)
  setSpeakerOn(!speakerOn)
  
}
  

  return (
//     <BtnTemplate
//     icon={'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABIAAAARCAYAAADQWvz5AAAACXBIWXMAAAsTAAALEwEAmpwYAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAADmSURBVHgBpZOBDcIgEEWhcQDdACeoG8gGOoIb6AgdgQ2ME6gT2A2qE8gIOgH+n0DEWi2lP/k5Sso7ODgheuScm8J7+Chy5SGNe0uJoeKiFuQDxCSpkLv7VgyqeOTwPfGTW4RFxNKw6slnYO5YSylrQrRLl/KJjY8b+MJxkZC5SyUAK8QTT8J6FSJPZ3iNIz0QLbzMBRGgovEsF8Srf0bfNhfE+oSXruErQVYM1w31OfDWMK5ZK8lZTOwQyuhHLbpvc45F1q/h8Rq4IrQzXeLLNuE9/VVCr6mkfgvbd2O7vwU0oRV+6QVPLhE4UrxeQwAAAABJRU5ErkJggg=='
// }
   
//       style={{
//         ...styles.localBtn,
//         backgroundColor:speakerOn ? '#2E1730' : '#616161',
//           borderColor:speakerOn ? '#2E1730' : '#616161',
      
//       }}
//       onPress={() => toggleSpeaker()}
//     />
<TouchableOpacity onPress={() => toggleSpeaker()} style={[styles.localBtn,{display:'flex',width:48,height:48,justifyConent:'center',alignItems:'center',backgroundColor:speakerOn ? '#2E1730' : '#616161',borderColor:speakerOn ? '#2E1730' : '#616161'}]}>
    <View style={{display:'flex',width:48,height:48,justifyConent:'center',alignItems:'center'}}><Image source={require('./speaker_icon.png')} style={{width:24,height:24,margin:10}} /></View>
    </TouchableOpacity>
  );
};


export default LoudSpeakerMute;
