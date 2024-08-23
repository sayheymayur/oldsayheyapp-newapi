import { db } from "../firebase";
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
} from "firebase/firestore";

import { getUser } from "./utils/user";
import { parseTimeStamp } from "./utils/chat";

import messaging from "@react-native-firebase/messaging";

async function updateFcmToken(user, localToken) {
  let AS = new Date().getTime();
  const userRef = doc(db, "users", user.userId.toString());
  let token = localToken ? localToken : await messaging().getToken();
  let tokens = [];
  let existingTokens = await getTargetFcmToken(user);
  console.log("Previous Tokens : " + JSON.stringify(existingTokens));
  if (existingTokens)
    tokens =
      typeof existingTokens == typeof "a"
        ? [existingTokens]
        : [...existingTokens];
  if (!tokens.includes(token)) tokens.push(token);
  console.log("TOKENS : " + tokens);
  try {
    setDoc(userRef, { fcmToken: tokens });
  } catch (e) {
    console.log(e);
  }

  let BS = new Date().getTime();
  console.log("UPDATE FCM TOKEN TIME TAKEN " + (BS - AS));
}

async function getTargetFcmToken(target) {
  const docRef = doc(db, "users", target.userId.toString());
  const docSnap = await getDoc(docRef);
  if (docSnap.exists()) {
    return docSnap.data().fcmToken;
  }
  return false;
}

export async function getUserDocument(user, listener) {
  const userRef = doc(
    db,
    "users",
    user.userId.toString(),
    "chats",
    listener.userId.toString()
  );
  const userSnap = await getDoc(userRef);

  const listenerRef = doc(
    db,
    "users",
    listener.userId.toString(),
    "chats",
    user.userId.toString()
  );
  const listenerSnap = await getDoc(listenerRef);

  return {
    userData: userSnap.data(),
    listenerData: listenerSnap.data(),
  };
}

export async function updateUserChat(status, userObj, listenerObj, chatId) {
  let AS = new Date().getTime();
  let user = userObj;
  let listener = listenerObj;

  const userRef = doc(
    db,
    "users",
    user.userId.toString(),
    "chats",
    listener.userId.toString()
  );

  const listenerRef = doc(
    db,
    "users",
    listener.userId.toString(),
    "chats",
    user.userId.toString()
  );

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
      console.log("FIRESTORE SUCCESS : Updated user document");

      let BS = new Date().getTime();
      console.log("UPDATE YUPDATE USER TIME TAKEN " + (BS - AS));
    })
    .catch(e => {
      console.log(
        "FIRESTORE ERROR : Couldn't update user document \n" + e.message
      );
    });

  setDoc(listenerRef, data2)
    .then(a => {
      let BS = new Date().getTime();
      console.log("UPDATE UPDATE USER TAKEN " + (BS - AS));

      console.log("FIRESTORE SUCCESS : Updated listener document");
    })
    .catch(e => {
      console.log(
        "FIRESTORE ERROR : Couldn't update listener document \n" + e.message
      );
    });
}

export { updateFcmToken, getTargetFcmToken };
