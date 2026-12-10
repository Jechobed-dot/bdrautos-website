
// BDR AUTOS - CAR SEARCH FUNCTION

const brandFilter = document.getElementById("brand-filter");
const modelFilter = document.getElementById("model-filter");
const yearFilter = document.getElementById("year-filter");
const conditionFilter = document.getElementById("condition-filter");
const priceFilter = document.getElementById("price-filter");
const searchButton = document.getElementById("search-cars-btn");

searchButton.addEventListener("click", function () {
    const carCards = document.querySelectorAll(".car-card");
    const selectedBrand = brandFilter.value;
    const selectedModel = modelFilter.value;
    const selectedYear = yearFilter.value;
    const selectedCondition = conditionFilter.value;
    const selectedPrice = priceFilter.value;

    let matchingCars = 0;

    carCards.forEach(function (car) {

        const brand = car.dataset.brand;
        const model = car.dataset.model;
        const year = car.dataset.year;
        const condition = car.dataset.condition;
        const price = Number(car.dataset.price);

        let matches = true;

        if (selectedBrand && brand !== selectedBrand) {
            matches = false;
        }

        if (selectedModel && model !== selectedModel) {
            matches = false;
        }

        if (selectedYear && year !== selectedYear) {
            matches = false;
        }

        if (selectedCondition && condition !== selectedCondition) {
            matches = false;
        }

        if (selectedPrice) {
            const [minPrice, maxPrice] = selectedPrice.split("-").map(Number);

            if (!price || price < minPrice || price > maxPrice) {
                matches = false;
            }
        }

        car.style.display = matches ? "" : "none";

        if (matches) {
            matchingCars++;
        }

    });

    let resultMessage = document.getElementById("search-results");

    if (!resultMessage) {
        resultMessage = document.createElement("p");
        resultMessage.id = "search-results";
        resultMessage.style.textAlign = "center";
        resultMessage.style.margin = "20px 0";
        document.getElementById("inventory").prepend(resultMessage);
    }

    resultMessage.textContent = matchingCars + " vehicle(s) found.";

    document.getElementById("inventory").scrollIntoView({
        behavior: "smooth"
    });

});
// LOAD VEHICLES FROM SUPABASE

async function loadVehicles() {
    const carGrid = document.querySelector(".car-grid");

    const { data: vehicles, error } = await window.supabaseClient
        .from("vehicles")
        .select("*")
        .eq("availability", "Available");

    if (error) {
        console.error("Could not load vehicles:", error.message);
        return;
    }

    carGrid.innerHTML = "";

    vehicles.forEach(function (vehicle) {
        const car = document.createElement("article");

        car.className = "car-card";
        car.dataset.brand = vehicle["brand-id"];
        car.dataset.model = vehicle.model;
        car.dataset.year = vehicle.year;
        car.dataset.condition = vehicle.condition;
        car.dataset.price = vehicle.prices;

        car.innerHTML = `
            <img src="${vehicle.vehicle_image}" alt="${vehicle["brand-id"]} ${vehicle.model}">
            <div class="car-info">
                <p class="car-category">PREMIUM VEHICLE</p>
                <h3>${vehicle["brand-id"]} ${vehicle.model}</h3>
                <p class="car-details">${vehicle.year} • ${vehicle.transmission || ""} • ${vehicle.condition}</p>
                <div class="car-bottom">
                    <span>₦${Number(vehicle.prices).toLocaleString("en-NG")}</span>
                    <a href="#contact">VIEW DETAILS →</a>
                </div>
            </div>
        `;

        carGrid.appendChild(car);
    });
}

loadVehicles();