import { fetchPlants } from "./api.js";
import { displayPlants } from "./ui.js";

async function init() {
  const plants = await fetchPlants();

  displayPlants(plants)

  console.log(plants.length)

const searchInput = document.getElementById("search-input")


searchInput.addEventListener("input", (e) => {
  const searchTerm = e.target.value.trim().toLowerCase();

  const filtredPlants = plants.filter((plant) => {

    return plant.name.toLowerCase().includes(searchTerm)
  })
  displayPlants(filtredPlants)
})




// see More event
  let visiblePlants = 8;

  const seeMoreBtn = document.getElementById("see-more");

  displayPlants(plants.slice(0, visiblePlants));

  seeMoreBtn.classList.toggle("hidden", visiblePlants >= plants.length);

  seeMoreBtn.addEventListener("click", () => {

    visiblePlants += 8;

    const visible = plants.slice(0, visiblePlants);

    displayPlants(visible);

    seeMoreBtn.classList.toggle("hidden", visiblePlants >= plants.length);
  });


}

init();



