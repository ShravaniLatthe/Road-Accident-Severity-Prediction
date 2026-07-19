const form = document.getElementById("signupForm");

form.addEventListener("submit", async function (e) {

    e.preventDefault();

    const data = {

        name: document.getElementById("name").value,

        email: document.getElementById("email").value,

        password: document.getElementById("password").value

    };

    try {

        const response = await fetch("http://127.0.0.1:8000/signup", {

            method: "POST",

            headers: {

                "Content-Type": "application/json"

            },

            body: JSON.stringify(data)

        });

        const result = await response.json();

        if (response.ok) {

            alert("Account Created Successfully!");

            window.location.href = "/";

        }

        else {

            alert(result.detail);

        }

    }

    catch (error) {

        console.log(error);

        alert("Signup Failed");

    }

});