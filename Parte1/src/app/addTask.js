import { auth, db } from "./firebase.js";

import {
    collection,
    addDoc
} from "https://www.gstatic.com/firebasejs/12.15.0/firebase-firestore.js";

const taskForm = document.querySelector("#task-form");

taskForm.addEventListener("submit", async (e) => {

    e.preventDefault();

    const task = document.querySelector("#task").value;

    try {

        await addDoc(collection(db, "tasks"), {

            text: task,
            uid: auth.currentUser.uid,
            createdAt: Date.now()

        });

        taskForm.reset();

        alert("Nota guardada correctamente.");

    } catch (error) {

        console.log(error);
        alert("Ocurrió un error al guardar.");

    }

});