import { auth, db } from "./firebase.js";

import {
    collection,
    query,
    where,
    onSnapshot
} from "https://www.gstatic.com/firebasejs/12.15.0/firebase-firestore.js";

const tasksContainer = document.querySelector("#tasks");

export const loadTasks = () => {

    const q = query(
        collection(db, "tasks"),
        where("uid", "==", auth.currentUser.uid)
    );

    onSnapshot(q, (snapshot) => {

        tasksContainer.innerHTML = "";

        snapshot.forEach((doc) => {

            const task = doc.data();

            tasksContainer.innerHTML += `
                <li class="list-group-item">
                    ${task.text}
                </li>
            `;

        });

    });

};