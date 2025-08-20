// Import the functions you need from the SDKs you need
import AsyncStorage from '@react-native-async-storage/async-storage';
// import { getAnalytics } from "firebase/analytics";
import { initializeApp } from "firebase/app";
import { getReactNativePersistence, initializeAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyD5VhfItVb_NxdcRl_A-DD8ZYu2azgQCJU",
  authDomain: "backstage-hq-fe0fa.firebaseapp.com",
  projectId: "backstage-hq-fe0fa",
  storageBucket: "backstage-hq-fe0fa.firebasestorage.app",
  messagingSenderId: "224889559277",
  appId: "1:224889559277:web:ac62a46850e589f74d54e4",
  measurementId: "G-21W8XK92T6"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app);

//auth
export const auth = initializeAuth(app, {
    persistence: getReactNativePersistence(AsyncStorage)
})

//db
export const firestore = getFirestore(app)