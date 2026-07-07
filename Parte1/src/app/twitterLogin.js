import {
    TwitterAuthProvider,
    signInWithPopup
} from "https://www.gstatic.com/firebasejs/12.15.0/firebase-auth.js";

import { auth } from "./firebase.js";

const twitterBtn = document.querySelector("#twitter-login");

twitterBtn.addEventListener("click", async () => {

    twitterBtn.disabled = true;
    twitterBtn.textContent = "Cargando...";

    const provider = new TwitterAuthProvider();

    try {

        const credenciales = await signInWithPopup(auth, provider);

        console.log("Twitter:", credenciales);

        document.querySelector("#login2-form").reset();

        const modal = bootstrap.Modal.getInstance(
            document.querySelector("#singup-modal")
        );

        modal.hide();

    } catch (error) {

        console.error("Twitter Error");
        console.error("Código:", error.code);
        console.error("Mensaje:", error.message);

        if (error.code === "auth/popup-closed-by-user") {
            alert("Cancelaste el inicio de sesión.");
        } else if (error.code === "auth/account-exists-with-different-credential") {
            alert("Este correo ya está vinculado a otro método de acceso.");
        } else {
            alert("No fue posible iniciar sesión con X (Twitter).");
        }

    } finally {

        twitterBtn.disabled = false;
        twitterBtn.textContent = "Iniciar con X";

    }

});