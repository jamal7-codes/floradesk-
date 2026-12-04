const STORAGE_KEY = "floraDeskPlants";

export function savePlants(plants){
    localStorage.setItem(STORAGE_KEY, JSON.stringify(plants))
}


export function getSavedPlants(){
    const savedPlants = localStorage.getItem(STORAGE_KEY)

    if(savePlants){
        return JSON.parse(savedPlants)
    }

    return null;
}