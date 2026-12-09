const KEY = "floraDeskPlants";

export function savePlants(plants) {
    localStorage.setItem(KEY, JSON.stringify(plants))
}

export function getSavedPlants() {
    const savedPlants = localStorage.getItem(KEY)

    if (savePlants) {
        return JSON.parse(savedPlants)
    }

    return null;
}