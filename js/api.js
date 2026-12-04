export async function fetchPlants() {
    try {
        const res = await fetch("data/plants.json")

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
 


export async function requestCityPositionAPI(city) {
    const response = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`
    );

    if (!response.ok) {
        throw new Error("Could not find city");
    }

    const data = await response.json();

    if (!data.results || data.results.length === 0) {
        throw new Error("City not found");
    }

    return data.results[0];
}

export async function requestCityWeatherFromPosition(latitude, longitude) {
    const response = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,wind_speed_10m,precipitation`
    );

    if (!response.ok) {
        throw new Error("Could not load weather");
    }

    const data = await response.json();

    return data.current;
}

export async function fetchWeather(city) {
    const cityPosition = await requestCityPositionAPI(city);

    const weather = await requestCityWeatherFromPosition(
        cityPosition.latitude,
        cityPosition.longitude
    );

    return weather;
}

 