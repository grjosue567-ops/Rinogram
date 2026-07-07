import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/12.15.0/firebase-auth.js";
import { auth } from "./app/firebase.js";
import { loginCheck } from "./app/loginCheck.js";

import './app/firebase.js';
import './app/singupForm.js';
import './app/logout.js';
import './app/loginCheck.js';
import './app/singinForm.js'
import './app/googleLogin.js';
import './app/githubLogin.js';
import './app/facebookLogin.js';
import './app/twitterLogin.js';
import './app/addTask.js';
import { loadTasks } from "./app/readTask.js";

onAuthStateChanged(auth, async (user) => {

    loginCheck(user);

    if (user) {
        loadTasks();
    }

    console.log(user);

});

//console.log("Texto de prueba");