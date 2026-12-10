alert(typeof window.supabaseClient);
const loginForm = document.getElementById("admin-login-form");
const message = document.getElementById("login-message");

loginForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    message.textContent = "Signing in...";

    try {
        const { data, error } = await window.supabaseClient.auth.signInWithPassword({
            email,
            password
        });

        if (error) {
            message.textContent = error.message;
            return;
        }

        if (data.user.email !== "bdrautos5@gmail.com") {
            await window.supabaseClient.auth.signOut();
            message.textContent = "You are not authorised.";
            return;
        }

        window.location.href = "dashboard.html";

    } catch (error) {
        message.textContent = "Login failed: " + error.message;
    }
});