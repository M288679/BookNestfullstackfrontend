document.addEventListener("DOMContentLoaded", () => {

    const loginForm = document.getElementById("loginForm");

    loginForm.addEventListener("submit", async function (e) {

        e.preventDefault();

        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value.trim();

        if (email === "" || password === "") {
            alert("Please enter Email and Password");
            return;
        }

        try {

            const response = await fetch("https://booknestfullstack-o0qm.onrender.com/auth/login", {

                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    email: email,
                    password: password
                })

            });

            const data = await response.json();

            console.log("Login Response:", data);

            if (response.ok) {

                // Save JWT Token
                localStorage.setItem("token", data.token);

                // Save Email
                localStorage.setItem("email", email);

                alert("Login Successful");

                // Redirect to Dashboard
                window.location.href = "dashboard.html";

            } else {

                alert(data.message);

            }

        } catch (error) {

            console.error(error);
            alert("Unable to connect to server.");

        }

    });

});