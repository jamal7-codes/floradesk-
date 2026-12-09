const plantsLoader = document.getElementById("plants-loader");
const plantsError = document.getElementById("plants-error");
const plantsGrid = document.getElementById("plants-grid");
const emptyState = document.getElementById("empty-state");

export function updateKpis(plants) {

    const kpiReferences = document.getElementById("kpi-references");
    const kpiQuantity = document.getElementById("kpi-quantity");
    const kpiValue = document.getElementById("kpi-value");

    // Count plants with stock
    const references = plants.filter((plant) => {
        return plant.quantity > 0;
    });
    // Calculate total quantity
    const totalQuantity = plants.reduce((total, plant) => {
        return total + plant.quantity;
    }, 0);

    // Calculate total stock value
    const totalValue = plants.reduce((total, plant) => {
        return total + (plant.quantity * plant.price);
    }, 0);

    // Update HTML
    kpiReferences.textContent = references.length;
    kpiQuantity.textContent = totalQuantity;
    kpiValue.textContent = totalValue.toFixed(2) + ` DH`;
}

// Display plants
export function displayPlants(plants) {
    plantsGrid.innerHTML = "";

    plantsLoader.classList.add("hidden");
    plantsError.classList.add("hidden");

    // Check if plants array is empty
    if (plants.length === 0) {
        emptyState.classList.remove("hidden");
        return;
    }

    emptyState.classList.add("hidden");

    plants.forEach((plant) => {
        const card = document.createElement("div");

        card.className = "bg-white rounded-xl shadow p-4";
        card.dataset.id = plant.id;

        card.innerHTML = `
            <img src="${plant.image}" alt="${plant.name}" class="w-full h-56 object-cover rounded-t-xl" onerror="this.remove()">

            <h3 class="text-lg font-bold mb-2">${plant.name}</h3>

            <p class="text-sm text-gray-500">${plant.scientificName || "Unknown"}</p>

            <p class="text-sm text-gray-500 mb-2">${plant.category}</p>

            <p class="text-green-600 font-semibold text-lg">${plant.price} DH</p>

            <p class="text-sm">Stock: ${plant.quantity}</p>

            ${plant.quantity <= 5 ? `
                <span class="bg-red-100 text-red-700 px-2 py-1 rounded">
                    Critical Stock
                </span>
            ` : ""}

            <div class="flex gap-2 mt-4">

                <button
                    type="button"
                    class="edit-btn bg-green-600 text-white px-3 py-2 rounded"
                    data-id="${plant.id}">
                    Edit
                </button>

                <button
                    type="button"
                    class="delete-btn bg-red-400 text-white px-3 py-2 rounded"
                    data-id="${plant.id}">
                    Delete
                </button>

            </div>
        `;

        plantsGrid.appendChild(card);
    });
}

// Show the error message under a field
export function showError(input, errorElement, message) {
    errorElement.textContent = message;
    errorElement.classList.remove("hidden");
    input.setAttribute("aria-invalid", "true");
}

// Hide the error message
export function hideError(input, errorElement) {
    errorElement.textContent = "";
    errorElement.classList.add("hidden");
    input.setAttribute("aria-invalid", "false");
}

// Weather
export function showWeather(city, weather) {

    const weatherCity = document.getElementById("weather-city");
    weatherCity.textContent = city;

    const weatherTemp = document.getElementById("weather-temp");
    weatherTemp.textContent = `${weather.temperature_2m} °C`;

    const weatherWind = document.getElementById("weather-wind");
    weatherWind.textContent = `${weather.wind_speed_10m} km/h`;

    const weatherRain = document.getElementById("weather-rain");
    weatherRain.textContent = `${weather.precipitation} mm`;

    const weatherAdvice = document.getElementById("weather-advice");
    const weatherResult = document.getElementById("weather-result");

    if (weather.precipitation > 0) {
        weatherAdvice.textContent = "Risk of rain: reduce outdoor watering.";
    } else if (weather.temperature_2m >= 35) {
        weatherAdvice.textContent = "High heat: watch the hydration of your plants.";
    } else if (weather.temperature_2m <= 5) {
        weatherAdvice.textContent = "Cold: protect your plants from frost.";
    } else if (weather.wind_speed_10m >= 30) {
        weatherAdvice.textContent = "Strong wind: protect fragile plants.";
    } else {
        weatherAdvice.textContent = "Good conditions: water your plants as usual.";
    }

    weatherResult.classList.remove("hidden");
}
