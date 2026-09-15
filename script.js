// =============================== // Password Show / Hide // ===============================
function togglePassword(id) {
const password =
    document.getElementById(id);

if (password.type === "password") {

    password.type = "text";

} else {

    password.type = "password";

}
}
// =============================== // Register // ===============================
const registerForm = document.getElementById("registerForm");
if (registerForm) {
registerForm.addEventListener("submit", function(event) {

    event.preventDefault();


    const name =
        document.getElementById("name").value;

    const email =
        document.getElementById("registerEmail").value;

    const password =
        document.getElementById("registerPassword").value;

    const confirmPassword =
        document.getElementById("confirmPassword").value;


    const message =
        document.getElementById("registerMessage");


    // Check passwords

    if (password !== confirmPassword) {

        message.innerText =
            "Passwords do not match.";

        message.style.color = "red";

        return;
    }


    // Create user object

    const user = {

        name: name,

        email: email,

        password: password

    };


    // Save user

    localStorage.setItem(
        "user",
        JSON.stringify(user)
    );


    message.innerText =
        "Account created successfully!";

    message.style.color = "green";


    // Go to login page

    setTimeout(function() {

        window.location.href = "index.html";

    }, 1000);

});
}
// =============================== // Login // ===============================
const loginForm = document.getElementById("loginForm");
if (loginForm) {
loginForm.addEventListener("submit", function(event) {

    event.preventDefault();


    const email =
        document.getElementById("loginEmail").value;

    const password =
        document.getElementById("loginPassword").value;


    const message =
        document.getElementById("loginMessage");


    // Get saved user

    const savedUser =
        localStorage.getItem("user");


    if (!savedUser) {

        message.innerText =
            "No account found. Please register first.";

        message.style.color = "red";

        return;
    }


    const user =
        JSON.parse(savedUser);


    // Check login

    if (
        email === user.email &&
        password === user.password
    ) {

        localStorage.setItem(
            "loggedIn",
            "true"
        );


        window.location.href =
            "home.html";

    } else {

        message.innerText =
            "Incorrect email or password.";

        message.style.color = "red";

    }

});
}
// =============================== // Home Page // ===============================
const welcomeMessage = document.getElementById("welcomeMessage");
if (welcomeMessage) {
const loggedIn =
    localStorage.getItem("loggedIn");


// Prevent access without login

if (loggedIn !== "true") {

    window.location.href =
        "index.html";

} else {

    const savedUser =
        localStorage.getItem("user");

    const user =
        JSON.parse(savedUser);


    welcomeMessage.innerText =
        "Welcome, " + user.name + "!";

}
}
// =============================== // Logout // ===============================
function logout() {
localStorage.removeItem("loggedIn");

window.location.href =
    "index.html";
}