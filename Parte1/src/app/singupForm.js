import { createUserWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/12.15.0/firebase-auth.js";
import { auth } from "./firebase.js";
const SingupForm = document.querySelector('#login-form');

SingupForm.addEventListener('submit', async (e)=>{
    e.preventDefault();
    const email = SingupForm['email'].value
    const password = SingupForm['password'].value
    console.log(email, password);

    const btn = SingupForm.querySelector("button");
    btn.disabled = true;
    btn.textContent = "Registrando...";

    try{
    const userCredentials = await createUserWithEmailAndPassword(auth,email,password);
    console.log(userCredentials);
    const singupModal = document.querySelector('#singin-modal');
    const modal = bootstrap.Modal.getInstance(singupModal);
    modal.hide()
    document.getElementById("email").value="";
    document.getElementById("password").value="";
    } catch(error){
        console.log(error);

        if(error.code == 'auth/weak-password'){
            alert("La contraseña debe ser de al menos 6 caracteres");
        } else if(error.code == 'auth/email-already-in-use'){
            alert("El correo ya se encuentra registrado");
        } else{
            alert("Algo ha salido mal, intenta más tarde");
        }

    } finally{

        btn.disabled = false;
        btn.textContent = "Registrar";

    }
})