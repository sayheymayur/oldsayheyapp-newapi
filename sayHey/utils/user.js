import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import common from '../src/data/common';

export let getUser = async function () {
  let session = await AsyncStorage.getItem('accessToken');

  if (!session) return false;
  let res = await axios.get(`${common.getURL()}sayhey/getUserProfile`, {
    headers: {
      'content-type': 'application/json',
      Authorization: `Bearer ${session}`,
    },
  });

  if (res.data.success === true) {
    let a = {
      userId: res.data.data.userData.userId,
      username: res.data.data.userData.username,
      mobileNo: res.data.data.userData.mobileNo,
      emailId: res.data.data.userData.emailId,
      fullName: res.data.data.userData.fullName,
      dob: res.data.data.userData.dob,
      gender: res.data.data.userData.gender,
      referralCode: res.data.data.userData.referralCode,
      profilePhoto: res.data.data.userData.profilePhoto,
      status: res.data.data.userData.status,
      bio: res.data.data.userData.bio,
      postCount: res.data.data.userData.postCount,
      followersCount: res.data.data.userData.followersCount,
      followingCount: res.data.data.userData.followingCount,
      totalPoints: res.data.data.userData.totalPoints,
      showAlert: false,
    };
    AsyncStorage.setItem('userdetails', JSON.stringify(a));
    return a;
  } else {
    return false;
  }
};
