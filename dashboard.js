async function checkAdminAccess() {
    const { data: { user }, error } =
        await window.supabaseClient.auth.getUser();

    if (error || !user) {
        window.location.href = "admin.html";
        return;
    }

    const ADMIN_EMAIL = "bdrautos5@gmail.com";

    if (user.email !== ADMIN_EMAIL) {
        await window.supabaseClient.auth.signOut();
        window.location.href = "admin.html";
        return;
    }
}

checkAdminAccess();

document.getElementById("logout-btn").addEventListener("click", async () => {
    await window.supabaseClient.auth.signOut();
    window.location.href = "admin.html";
});
document.getElementById("add-vehicle-btn").addEventListener("click", () => {
    window.location.href = "add-vehicle.html";
});