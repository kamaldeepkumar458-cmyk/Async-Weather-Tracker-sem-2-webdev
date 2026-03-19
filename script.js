const input = document.getElementById("cityInput");
const result = document.getElementById("weatherResult");
const historyDiv = document.getElementById("history");

document.getElementById("searchBtn").addEventListener("click", () => {
    const city = input.value.trim();

    if (city === "") {
        result.innerHTML = "Enter a city name";
        return;
    }

    getWeather(city);
});

async function getWeather(city) {
    try {
       
        const geoResponse = await fetch(
            `https://geocoding-api.open-meteo.com/v1/search?name=${city}`
        );
        const geoData = await geoResponse.json();

        if (!geoData.results || geoData.results.length === 0) {
            throw new Error("City not found");
        }

        const { latitude, longitude, name } = geoData.results[0];

      
        const weatherResponse = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`
        );

        const weatherData = await weatherResponse.json();

        const temp = weatherData.current_weather.temperature;
        const wind = weatherData.current_weather.windspeed;

        result.innerHTML = `
        <p><b>City:</b> ${name}</p>
        <p><b>Temperature:</b> ${temp} °C</p>
        <p><b>Wind Speed:</b> ${wind} km/h</p>
        `;

        saveHistory(name);

    } catch (error) {
        result.innerHTML = "❌ City not found";
    }
}

function saveHistory(city) {
    let cities = JSON.parse(localStorage.getItem("cities")) || [];

    if (!cities.includes(city)) {
        cities.push(city);
    }

    localStorage.setItem("cities", JSON.stringify(cities));

    showHistory();
}

function showHistory() {
    let cities = JSON.parse(localStorage.getItem("cities")) || [];

    historyDiv.innerHTML = "";

    cities.forEach(city => {
        let span = document.createElement("span");
        span.innerText = city;
        span.classList.add("history-item");

        span.onclick = () => getWeather(city);

        historyDiv.appendChild(span);
    });
}

showHistory();