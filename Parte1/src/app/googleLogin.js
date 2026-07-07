import { GoogleAuthProvider, signInWithPopup } from "https://www.gstatic.com/firebasejs/12.15.0/firebase-auth.js";
import { auth } from "./firebase.js";

const googleButton = document.querySelector('#google-login');

googleButton.addEventListener('click', async () => {
    
    googleButton.disabled = true;
    googleButton.textContent = "Cargando...";

    const provider = new GoogleAuthProvider();
    
    try {
        const credenciales = await signInWithPopup(auth, provider);
        console.log(credenciales);
        
        document.querySelector("#login2-form").reset();
        
        const modal = bootstrap.Modal.getInstance(document.querySelector('#singup-modal'));
        modal.hide();

    } catch (error) {
        console.error(error);
        if (error.code === "auth/popup-closed-by-user") {
            alert("Cancelaste el inicio de sesión.");
        } else if (error.code === "auth/account-exists-with-different-credential") {
            alert("Este correo ya está vinculado a otro método.");
        } else {
            alert("Error al iniciar sesión con Google.");
        }
    } finally {
        googleButton.disabled = false;
        googleButton.textContent = "Iniciar con Google";
    }
});