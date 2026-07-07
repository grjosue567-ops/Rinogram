import {
    FacebookAuthProvider,
    signInWithPopup
} from "https://www.gstatic.com/firebasejs/12.15.0/firebase-auth.js";

import { auth } from "./firebase.js";

const facebookBtn=document.querySelector("#facebook-login");

facebookBtn.addEventListener("click",async()=>{

    facebookBtn.disabled=true;
    facebookBtn.textContent="Cargando...";

    const provider=new FacebookAuthProvider();

    try{

        const credenciales=await signInWithPopup(auth,provider);

        console.log("Facebook",credenciales);

        document.querySelector("#login2-form").reset();

        const modal=bootstrap.Modal.getInstance(
            document.querySelector("#singup-modal")
        );

        modal.hide();

    }catch(error){

        console.error(error);

        if(error.code==="auth/popup-closed-by-user"){
            alert("Cancelaste el inicio de sesión.");
        }else{
            alert("Error al iniciar sesión.");
        }

    }finally{

        facebookBtn.disabled=false;
        facebookBtn.textContent="Iniciar con Facebook";

    }

});