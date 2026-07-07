 // Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/12.15.0/firebase-app.js";
  import { getAuth } from "https://www.gstatic.com/firebasejs/12.15.0/firebase-auth.js";
  import { getFirestore } from "https://www.gstatic.com/firebasejs/12.15.0/firebase-firestore.js";
  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
  const firebaseConfig = {
    apiKey: "AIzaSyDzFdu_bh8oXljAoM3l3pE0fj0SiyAIbA0",
    authDomain: "loginjosue.firebaseapp.com",
    projectId: "loginjosue",
    storageBucket: "loginjosue.firebasestorage.app",
    messagingSenderId: "168906020239",
    appId: "1:168906020239:web:876be428c2383ce917a7fa"
  };

  // Initialize Firebase
  export const app = initializeApp(firebaseConfig);
  export const auth = getAuth(app);
  export const db = getFirestore(app);
  console.log("Texto de prueba");