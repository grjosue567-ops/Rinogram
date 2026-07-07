const loggedOutLinks = document.querySelectorAll('.logged-out');
const loggedInLinks = document.querySelectorAll('.logged-in');

const dashboard = document.querySelector("#dashboard");
const welcome = document.querySelector("#welcome");

export const loginCheck = (user) => {

    if (user) {

        loggedInLinks.forEach(link => link.style.display = "block");
        loggedOutLinks.forEach(link => link.style.display = "none");

        dashboard.style.display = "block";

        welcome.textContent = `Bienvenido ${user.displayName || user.email || 'Usuario'}`;

    } else {

        loggedInLinks.forEach(link => link.style.display = "none");
        loggedOutLinks.forEach(link => link.style.display = "block");

        dashboard.style.display = "none";

        welcome.textContent = "";

    }

}