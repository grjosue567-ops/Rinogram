import { signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/12.15.0/firebase-auth.js";
import { auth } from "./firebase.js";
const singinForm = document.querySelector('#login2-form');

singinForm.addEventListener('submit', async e=>{
    e.preventDefault()
    const btn = singinForm.querySelector("button");

btn.disabled = true;
btn.textContent = "Cargando...";

    try{
    const email = singinForm['login-email'].value
    const password = singinForm['login-password'].value
    const credenciales = await signInWithEmailAndPassword(auth,email,password);
    console.log(credenciales);
    const modal = bootstrap.Modal.getInstance(
    document.querySelector('#singup-modal')
    );
    modal.hide();
    singinForm.reset();

    }catch(error){
    console.log(error)
    }finally{

    btn.disabled = false;
    btn.textContent = "Iniciar sesion";

    }
})
