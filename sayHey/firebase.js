// Import the functions you need from the SDKs you need
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: 'AIzaSyBzI2_8Qvzj6oms2f8_Y5qiq4HOZsFfl6g',
  authDomain: 'kmr-and-friends.firebaseapp.com',
  projectId: 'kmr-and-friends',
  storageBucket: 'kmr-and-friends.appspot.com',
  messagingSenderId: '581410365650',
  appId: '1:581410365650:web:46e9e71c0d527dfd7dcd0b',
  measurementId: 'G-T5MNKM960Q',
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);

export { db, auth };
