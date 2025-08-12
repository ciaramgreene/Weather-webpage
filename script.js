async function fetchWeather() {
    const searchInput = document.getElementById("search").value.trim();
    const weatherDataSection = document.getElementById("weather-data");
    weatherDataSection.style.display = "block";
    const apiKey = "32c3f8239c0e56425efdac0f51b9d1fd";

    if (searchInput === "") {
        weatherDataSection.innerHTML = `
            <div>
                <h2>Empty Input!</h2>
                <p>Please try again with a valid <u>city name</u>.</p>
            </div>
        `;
        return;
    }

    try {
        const countryCode = 353; // This looks like Ireland; adjust as needed
        const geocodeURL = `https://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(searchInput)},${countryCode}&limit=1&appid=${apiKey}`;
        
        const geoResponse = await fetch(geocodeURL);
        if (!geoResponse.ok) throw new Error("Failed to fetch geolocation");

        const geoData = await geoResponse.json();
        if (!geoData.length) throw new Error("Location not found");

        const { lat, lon, name } = geoData[0];

        const weatherURL = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}`;
        const weatherResponse = await fetch(weatherURL);
        if (!weatherResponse.ok) throw new Error("Failed to fetch weather data");

        const weatherData = await weatherResponse.json();

        weatherDataSection.innerHTML = `
            <img src="https://openweathermap.org/img/wn/${weatherData.weather[0].icon}.png" alt="${weatherData.weather[0].description}" width="100" />
            <div>
                <h2>${name}</h2>
                <p><strong>Temperature:</strong> ${Math.round(weatherData.main.temp - 273.15)}°C</p>
                <p><strong>Description:</strong> ${weatherData.weather[0].description}</p>
            </div>
        `;

        document.getElementById("search").value = "";

    } catch (error) {
        weatherDataSection.innerHTML = `
            <div>
                <h2>Error</h2>
                <p>${error.message}</p>
            </div>
        `;
        console.error(error);
    }
}
