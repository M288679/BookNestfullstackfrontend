// Check Login
window.onload = function () {

    const token = localStorage.getItem("token");

    if (!token) {
        alert("Please Login First");
        window.location.href = "login.html";
    }

};

// Logout
function logout() {

    localStorage.removeItem("token");

    localStorage.removeItem("role");

    localStorage.removeItem("username");

    alert("Logout Successfully");

    window.location.href = "login.html";

}