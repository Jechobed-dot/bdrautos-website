const form = document.getElementById("vehicle-form");
const message = document.createElement("p");

form.appendChild(message);

async function checkAdminAccess() {
    const { data: { user }, error } =
        await window.supabaseClient.auth.getUser();

    if (error || !user || user.email !== "bdrautos5@gmail.com") {
        window.location.replace("admin.html");
        return false;
    }

    return true;
}

form.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (!await checkAdminAccess()) return;

    const button = form.querySelector('button[type="submit"]');
    const imageFile = document.getElementById("bdrautosvehicle").files[0];

    if (!imageFile) {
        message.textContent = "Please select a vehicle image.";
        return;
    }

    button.disabled = true;
    message.textContent = "Uploading vehicle image...";

    try {
        const extension = imageFile.name.split(".").pop();
        const imagePath = `${Date.now()}-${Math.random().toString(36).slice(2)}.${extension}`;

        const { error: uploadError } = await window.supabaseClient
            .storage
            .from("bdrautosvehicle")
            .upload(imagePath, imageFile);

        if (uploadError) throw uploadError;

        const { data: imageData } = window.supabaseClient
            .storage
            .from("bdrautosvehicle")
            .getPublicUrl(imagePath);

        const vehicle = {
            "brand-id": document.getElementById("brand").value.trim(),
            model: document.getElementById("model").value.trim(),
            year: Number(document.getElementById("year").value),
            prices: Number(document.getElementById("price").value),
            condition: document.getElementById("condition").value,
            description: document.getElementById("description").value.trim(),
            mileage: Number(document.getElementById("mileage").value),
            transmission: document.getElementById("transmission").value,
            availability: document.getElementById("availability").value,
            vehicle_image: imageData.publicUrl
        };

        message.textContent = "Saving vehicle details...";

        const { error: insertError } = await window.supabaseClient
            .from("vehicles")
            .insert([vehicle]);

        if (insertError) throw insertError;

        message.textContent = "Vehicle and image saved successfully!";
        form.reset();

    } catch (error) {
        message.textContent = "Error: " + error.message;
    } finally {
        button.disabled = false;
    }
});

checkAdminAccess();