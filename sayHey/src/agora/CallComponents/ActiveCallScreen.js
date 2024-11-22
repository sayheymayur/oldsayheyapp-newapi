import React, { useState, useEffect } from 'react';
import {
  View,
  Image,
  TouchableOpacity,
  Text,
  SafeAreaView,
  Dimensions,
  BackHandler,
  Alert,
  ActivityIndicator,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import ActiveCallWindow from './ActiveCallWindow';


const ActiveCallScreen = props => {
  const [_userToken, _setUserToken] = useState('');
  const [_listenerDetails, _setListenerDetails] = useState(null);
  const [_sessionId, _setSessionId] = useState('');
  const [_joinCall,_setJoinCall]=useState(false)




  useEffect(() => {
    console.log('listenerDetails',props.route.params)
    _setListenerDetails(JSON.parse(props.route.params?.listenerDetails))
    _setSessionId(props.route.params?.sessionId)
    _setJoinCall('online')
    const backHandler = BackHandler.addEventListener('hardwareBackPress', () => true)

    return () => {
      backHandler.remove()
    };
  
  }, []);

 

  return (
    _joinCall=='online'&&_listenerDetails?<ActiveCallWindow data={{profilePhoto:_listenerDetails?.profilePhoto,listenerName:_listenerDetails?.fullName,topupBalanceAvailable:_listenerDetails?.topupBalanceAvailable,sessionId:_sessionId}} closeCall={()=>_setJoinCall(false)}/>:<View style={{width:'100%',backgroundColor:'white',padding:20,borderRadius:15,display:'flex',flex:1,justifyContent:'center',alignItems:'center'}}><ActivityIndicator size={32} color={'#2E1730'} /></View>
   
  );
};

export default ActiveCallScreen;
