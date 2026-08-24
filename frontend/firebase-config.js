// Firebase configuration

const firebaseConfig = {

    apiKey: "AIzaSyDry0h8ldfbpnCOIRTwI_WfzoiA0lisr9Q",

    authDomain: "attendify-5f2e3.firebaseapp.com",

    projectId: "attendify-5f2e3",

    storageBucket: "attendify-5f2e3.firebasestorage.app",

    messagingSenderId: "721286261894",

    appId: "1:721286261894:web:97983303d8f5b33365b507"

};


// Initialize Firebase

firebase.initializeApp(firebaseConfig);


// Initialize services

// Initialize services

const db = firebase.firestore();

let auth = null;

if (firebase.auth) {
    auth = firebase.auth();
}