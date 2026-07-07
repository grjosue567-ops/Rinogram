import {
    GithubAuthProvider,
    signInWithPopup
} from "https://www.gstatic.com/firebasejs/12.15.0/firebase-auth.js";

import { auth } from "./firebase.js";

const githubBtn = document.querySelector("#github-login");

githubBtn.addEventListener("click", async () => {

    githubBtn.disabled = true;
    githubBtn.textContent = "Cargando...";

    const provider = new GithubAuthProvider();

    try{

        const credenciales = await signInWithPopup(auth, provider);

        console.log("GitHub", credenciales);

        document.querySelector("#login2-form").reset();

        const modal = bootstrap.Modal.getInstance(
            document.querySelector("#singup-modal")
        );

        modal.hide();

    }catch(error){

        console.error("GitHub Error", error);

        if(error.code==="auth/popup-closed-by-user"){
            alert("Cancelaste el inicio de sesión.");
        }else{
            alert("No fue posible iniciar sesión.");
        }

    }finally{

        githubBtn.disabled=false;
        githubBtn.textContent="Iniciar con GitHub";

    }

});