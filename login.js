// Demo login only: there is no server, so the password is never checked or saved.
document.getElementById("login-form").addEventListener("submit", function (e) {
    e.preventDefault();
    const username = document.getElementById("username").value.trim();
    if (!username) {
        alert("Please enter a username.");
        return;
    }
    sessionStorage.setItem("username", username);
    location.href = "home.html";
});
