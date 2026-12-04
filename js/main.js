import { fetchPlants, fetchWeather } from "./api.js";
import { displayPlants, showWeather, updateKpis, showError, hideError } from "./ui.js";
import { savePlants, getSavedPlants } from "./storage.js";


async function init() {

    let plants = getSavedPlants()
    if(plants === null){
        plants = await fetchPlants()
        savePlants(plants)
    }
 
    updateKpis(plants)
    displayPlants(plants)

    console.log(plants.length)

    // regex
    const plantRegex = {
        name: /^[A-Za-zÀ-ÿ\s'-]{2,40}$/,
        category: /^[A-Za-zÀ-ÿ\s'-]{2,30}$/,
        quantity: /^(0|[1-9]\d*)$/,
        price: /^\d+(\.\d{1,2})?$/
    };

    function validatePlant() {

        let isValid = true;

        const name = document.getElementById("plant-name");
        const category = document.getElementById("plant-category");
        const quantity = document.getElementById("plant-quantity");
        const price = document.getElementById("plant-price");

        const nameError = document.getElementById("plant-name-error");
        const categoryError = document.getElementById("plant-category-error");
        const quantityError = document.getElementById("plant-quantity-error");
        const priceError = document.getElementById("plant-price-error");

        if (!plantRegex.name.test(name.value.trim())) {
            showError(name, nameError, "Name must contain 2 to 40 letters.");
            isValid = false;
        } else {
            hideError(name, nameError);
        }

        if (!plantRegex.category.test(category.value.trim())) {
            showError(category, categoryError, "Invalid category.");
            isValid = false;
        } else {
            hideError(category, categoryError);
        }

        if (!plantRegex.quantity.test(quantity.value.trim())) {
            showError(quantity, quantityError, "Quantity must be a positive integer.");
            isValid = false;
        } else {
            hideError(quantity, quantityError);
        }

        if (!plantRegex.price.test(price.value.trim())) {
            showError(price, priceError, "Enter a valid price.");
            isValid = false;
        } else {
            hideError(price, priceError);
        }

        return isValid;
    }

    // search input and category
    const searchInput = document.getElementById("search-input");
    const categoryFilter = document.getElementById("category-filter");
    const seeMoreBtn = document.getElementById("see-more");

    // sort select
    const sortSelect = document.querySelector("#sort-select");

    let visibleCount = 8;

    function getFilteredPlants() {
        const searchTerm = searchInput.value.trim().toLowerCase();
        const selectedCategory = categoryFilter.value;

        return plants.filter((plant) => {

            const matchSearch =
                plant.name.toLowerCase().includes(searchTerm);

            const matchCategory =
                selectedCategory === "all" ||
                plant.category === selectedCategory;

            return matchSearch && matchCategory;
        });
    }

    function renderPlants() {
        const filteredPlants = getFilteredPlants();

        // copy of plants
        let sortedPlants = [...filteredPlants];

        if (sortSelect.value === "price-asc") {
            sortedPlants.sort((a, b) => a.price - b.price)
        }
        if (sortSelect.value === "price-desc") {
            sortedPlants.sort((a, b) => b.price - a.price)
        }

        if (sortSelect.value === "name-asc") {
            sortedPlants.sort((a, b) => {
                if (a.name < b.name) return -1;
                if (a.name > b.name) return 1;
                return 0;
            });
        }
        if (sortSelect.value === "name-desc") {
            sortedPlants.sort((a, b) => {
                if (a.name < b.name) return 1;
                if (a.name > b.name) return -1;
                return 0;
            });
        }

        const visiblePlants = sortedPlants.slice(0, visibleCount);

        displayPlants(visiblePlants);

        seeMoreBtn.classList.toggle(
            "hidden",
            visibleCount >= sortedPlants.length
        );
    }

    // Search
    searchInput.addEventListener("input", () => {
        visibleCount = 8;
        renderPlants();
    });

    // Category
    categoryFilter.addEventListener("change", () => {
        visibleCount = 8;
        renderPlants();
    });

    // See More
    seeMoreBtn.addEventListener("click", () => {
        visibleCount += 8;
        renderPlants();
    })

    renderPlants();

    // weather
    const cityInput = document.getElementById("city-input");
    const weatherBtn = document.getElementById("weather-btn");
    const weatherLoader = document.getElementById("weather-loader");
    const weatherError = document.getElementById("weather-error");

    weatherBtn.addEventListener("click", async () => {
        const city = cityInput.value.trim();

        if (!city) {

            weatherError.textContent = "Please enter a city"
            weatherError.classList.remove("hidden");
            return;
        }

        try {
            weatherLoader.classList.remove("hidden");
            weatherError.classList.add("hidden");
            weatherBtn.disabled = true;

            const weather = await fetchWeather(city);

            showWeather(city, weather);

        } catch (error) {
            weatherError.textContent = error.message;
            weatherError.classList.remove("hidden");

        } finally {
            weatherLoader.classList.add("hidden");
            weatherBtn.disabled = false;
        }
    });

    // sort select
    sortSelect.addEventListener("change", () => {
        visibleCount = 8;
        renderPlants();
    });

    const plantForm = document.getElementById("plant-form");
    const formSection = document.getElementById("form-section");
    const addPlantBtn = document.getElementById("add-plant-btn");
    const cancelBtn = document.getElementById("cancel-btn");
    const plantsGrid = document.getElementById("plants-grid");
    const plantId = document.getElementById("plant-id");

    // Show form for adding
    addPlantBtn.addEventListener("click", () => {
        plantForm.reset();
        plantId.value = "";
        formSection.classList.remove("hidden");
    });

    // Cancel form
    cancelBtn.addEventListener("click", () => {
        formSection.classList.add("hidden");
        plantForm.reset();
        plantId.value = "";
    });

    // add or edite plants

    plantForm.addEventListener("submit", (e) => {
        e.preventDefault();

        if (!validatePlant()) {
            return;
        }

        const id = plantId.value;

        const newPlant = {
            id: id ? id : Date.now(),
            name: document.getElementById("plant-name").value.trim(),
            category: document.getElementById("plant-category").value.trim(),
            exposition: document.getElementById("plant-exposition").value,
            quantity: Number(document.getElementById("plant-quantity").value),
            price: Number(document.getElementById("plant-price").value),
            image: document.getElementById("plant-image").value
        };

        if (id) {
            const index = plants.findIndex((plant) => plant.id == id);

            if (index !== -1) {
                plants[index] = newPlant;
            }

        } else {
            plants.unshift(newPlant);
        }

        savePlants(plants);
        updateKpis(plants);
        renderPlants();

        plantForm.reset();
        plantId.value = "";
        formSection.classList.add("hidden");
    });

    // Delete and edit

    plantsGrid.addEventListener("click", (e) => {

        // Delete
        if (e.target.classList.contains("delete-btn")) {
            const id = e.target.dataset.id;

            if (confirm("Are you sure you want to delete this plant?")) {
                plants = plants.filter((plant) => plant.id != id);

                updateKpis(plants);
                 renderPlants();
            }
        }

        // Edite
        if (e.target.classList.contains("edit-btn")) {
            const id = e.target.dataset.id;

            const plant = plants.find((plant) => plant.id == id);

            if (plant) {
                plantId.value = plant.id;

                document.getElementById("plant-name").value = plant.name;
                document.getElementById("plant-category").value = plant.category;
                document.getElementById("plant-exposition").value = plant.exposition || "";
                document.getElementById("plant-quantity").value = plant.quantity;
                document.getElementById("plant-price").value = plant.price;
                document.getElementById("plant-image").value = plant.image;

                formSection.classList.remove("hidden");
            }
        }
    });

    
    renderPlants();

}

init();
 