export async function fetchPlants() {
    try {
        const res = await fetch("/data/plants.json")

        if(!res.ok){
            throw new Error("could not load plants.json");
        }

        const data = await res.json()
        return data.plants

        
    } catch (error) {
        console.error(error)
        return [];
    }
}
 
 


 
 