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
      appId: 'kaUSVVhBENtxQoVbuuTsfG',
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
  let values=data
  values.trackedAt=new Date().toISOString()

  userId=await AsyncStorage.getItem('userId')
  
  if(!userId){
    getUserProfile()
  }
  if(userId){
    values.userId=userId
  }

    appsFlyer.logEvent(
      data.eventName,
      values, 
      (result) => {
      console.log(`${values.eventName} event logged:`, result, values);
      }, 
      (error) => {
        console.error(`Error logging ${values.eventName} event:`, error);
      }
    );

}


const getUserProfile=async()=> {
  let token = await AsyncStorage.getItem('accessToken')
  axios
    .get(`${Common.getURL()}sayhey/getUserProfile`, {
      headers: {
        'content-type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
    })
    .then(res => {
      if (res.data.success === true) {
        userId=es.data.data.userId.toString()
        AsyncStorage.setItem('userId', res.data.data.userId.toString());
      }
    })
    .catch(err => {
      console.log('error in getUserProfile at appsflyerconfig',err)
    });
}