import AsyncStorage from '@react-native-async-storage/async-storage';
import appsFlyer from 'react-native-appsflyer';
import Common from '../data/common';
import axios from 'axios';

let userId=null

export const initAppsFlyer=()=>{
appsFlyer.initSdk(
    {
      devKey: 'kaUSVVhBENtxQoVbuuTsfG',
      isDebug: false,
      appId: 'id1673720181',
      onInstallConversionDataListener: true, //Optional
      onDeepLinkListener: true, //Optional
      timeToWaitForATTUserAuthorization: 10 //for iOS 14.5
    },
    (result) => {
      console.log("appsFlyerConfig", result)
    },
    (error) => {
      console.error("appsFlyerConfig", error)
    }
  )
}

export const appsFlyerLogEvent=async(data)=>{
  let values={}
  values.trackedAt=new Date().toISOString()

  userId=await AsyncStorage.getItem('userId')
  console.log('userId',userId)
  if(!userId){
    getUserProfile(data,values)
  }
  else{
  
    values.userId=userId
  
    console.log('values1',values)
    appsFlyer.logEvent(
      data.eventName,
      values, 
      (result) => {
      console.log(`${data.eventName} event logged:`, result);
      }, 
      (error) => {
        console.error(`Error logging ${data.eventName} event:`, error);
      }
    );
  }
}


const getUserProfile=async(data,values)=> {
  let token = await AsyncStorage.getItem('accessToken')
  console.log('token2',token)
  axios
    .get(`${Common.getURL()}sayhey/getUserProfile`, {
      headers: {
        'content-type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
    })
    .then(res => {
      if (res.data.success === true) {
      values.userId=res.data.data.userData.userId.toString()
      console.log('values2',values)
      appsFlyer.logEvent(
      data.eventName,
      values, 
      (result) => {
      console.log(`${data.eventName} event logged:`, result);
      }, 
      (error) => {
        console.error(`Error logging ${data.eventName} event:`, error);
      }
    );
        
        AsyncStorage.setItem('userId', res.data.data.userData.userId.toString());
      }
    })
    .catch(err => {
      console.log('error in getUserProfile at appsflyerconfig',err)
    });
}