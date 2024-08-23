import React,{useState,useEffect} from 'react';
import {Image,View,TouchableOpacity} from 'react-native'
import BtnTemplate from '../BtnTemplate';
import styles from '../../Style';
import InCallManager from 'react-native-incall-manager';

InCallManager.start({media: 'audio'});
// InCallManager.stopProximitySensor()

const LoudSpeakerMute=()=> {
  const [speakerOn,setSpeakerOn]= useState(false)

const toggleSpeaker=()=>{
  InCallManager.setSpeakerphoneOn(!speakerOn)
  setSpeakerOn(!speakerOn)
  
}

useEffect(()=>{

  InCallManager.start({media: 'audio'});
  InCallManager.startProximitySensor()
  return ()=>{
    setSpeakerOn(false)
    InCallManager.stopProximitySensor()
    InCallManager.stop()
    console.log('Incallmanager cleaned up')
  }
},[])
  

  return (
<TouchableOpacity onPress={() => toggleSpeaker()} style={[styles.localBtn,{display:'flex',width:48,height:48,justifyConent:'center',alignItems:'center',backgroundColor:speakerOn ? '#2E1730' : '#616161',borderColor:speakerOn ? '#2E1730' : '#616161'}]}>
    <View style={{display:'flex',width:48,height:48,justifyConent:'center',alignItems:'center'}}><Image source={require('./speaker_icon.png')} style={{width:24,height:24,margin:10}} /></View>
    </TouchableOpacity>
  );
};


export default LoudSpeakerMute;
