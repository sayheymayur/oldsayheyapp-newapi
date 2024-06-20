import { db } from '../firebase';
import {
  collection,
  addDoc,
  setDoc,
  getDoc,
  getDocs,
  doc,
  query,
  orderBy,
  onSnapshot,
  Timestamp,
} from 'firebase/firestore';

import { getUser } from './utils/user';
import { parseTimeStamp } from './utils/chat';

import messaging from '@react-native-firebase/messaging';

async function updateFcmToken(user) {
  const userRef = doc(db, 'users', user.userId.toString());
  let token = await messaging().getToken();
  let tokens = [];
  let existingTokens = getTargetFcmToken(user);
  if (existingTokens)
    tokens = typeof token == typeof 'a' ? [token] : [...existingTokens];
  if (!tokens.includes(token)) tokens.push(token);
  try {
    setDoc(userRef, { fcmToken: tokens });
  } catch (e) {
    console.log(e);
  }
}

async function getTargetFcmToken(target) {
  const docRef = doc(db, 'users', target.userId.toString());
  const docSnap = await getDoc(docRef);
  if (docSnap.exists()) {
    return docSnap.data().fcmToken;
  }
  return false;
}

export async function getUserDocument(user, listener) {
  const userRef = doc(
    db,
    'users',
    user.userId.toString(),
    'chats',
    listener.userId.toString(),
  );
  const userSnap = await getDoc(userRef);

  const listenerRef = doc(
    db,
    'users',
    listener.userId.toString(),
    'chats',
    user.userId.toString(),
  );
  const listenerSnap = await getDoc(listenerRef);

  return {
    userData: userSnap.data(),
    listenerData: listenerSnap.data(),
  };
}

export async function updateUserChat(status, userObj, listenerObj, chatId) {
  let user = userObj;
  let listener = listenerObj;

  const userRef = doc(
    db,
    'users',
    user.userId.toString(),
    'chats',
    listener.userId.toString(),
  );
  const userSnap = await getDoc(userRef);

  const listenerRef = doc(
    db,
    'users',
    listener.userId.toString(),
    'chats',
    user.userId.toString(),
  );
  const targetSnap = await getDoc(listenerRef);

  let data = {
    name: listener.fullName,
    id: listener.userId.toString(),
    lastUpdated: new Date(),
    chatId: chatId,
    status: status,
  };

  let data2 = {
    name: user.fullName,
    id: user.userId.toString(),
    lastUpdated: new Date(),
    chatId: chatId,
    status: status,
  };

  setDoc(userRef, data)
    .then(a => {
      console.log('FIRESTORE SUCCESS : Updated user document');
    })
    .catch(e => {
      console.log(
        "FIRESTORE ERROR : Couldn't update user document \n" + e.message,
      );
    });

  setDoc(listenerRef, data2)
    .then(a => {
      console.log('FIRESTORE SUCCESS : Updated listener document');
    })
    .catch(e => {
      console.log(
        "FIRESTORE ERROR : Couldn't update listener document \n" + e.message,
      );
    });
}

export { updateFcmToken, getTargetFcmToken };
