

/* ==========================================
   1. API CONFIGURATION
========================================== */

const API_KEY = WEATHER_API_KEY;

const CURRENT_WEATHER_URL =
    "https://api.openweathermap.org/data/2.5/weather";

const FORECAST_URL =
    "https://api.openweathermap.org/data/2.5/forecast";


/* ==========================================
   2. HTML ELEMENTS
========================================== */

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");

const loading = document.getElementById("loading");
const errorMessage = document.getElementById("errorMessage");

const weatherDashboard =
    document.getElementById("weatherDashboard");

const welcomeMessage =
    document.getElementById("welcomeMessage");

const headerLocation =
    document.getElementById("headerLocation");

const temperature =
    document.getElementById("temperature");

const cityWeatherDescription =
    document.getElementById("weatherDescription");

const currentDate =
    document.getElementById("currentDate");

const feelsLike =
    document.getElementById("feelsLike");

const weatherIcon =
    document.getElementById("weatherIcon");

const windSpeed =
    document.getElementById("windSpeed");

const humidity =
    document.getElementById("humidity");

const pressure =
    document.getElementById("pressure");

const cloudCoverage =
    document.getElementById("cloudCoverage");

const visibility =
    document.getElementById("visibility");

const highlightFeelsLike =
    document.getElementById("highlightFeelsLike");

const forecastContainer =
    document.getElementById("forecastContainer");

const hourlyContainer =
    document.getElementById("hourlyContainer");

const otherCities =
    document.getElementById("otherCities");

const sunrise =
    document.getElementById("sunrise");

const sunset =
    document.getElementById("sunset");

const themeToggle =
    document.getElementById("themeToggle");


/* ==========================================
   3. EVENT LISTENERS
========================================== */

searchBtn.addEventListener("click", searchWeather);

cityInput.addEventListener("keydown", function (event) {

    if (event.key === "Enter") {
        searchWeather();
    }

});

themeToggle.addEventListener("click", function () {

    document.body.classList.toggle("dark-mode");

    themeToggle.textContent =
        document.body.classList.contains("dark-mode")
            ? "☀"
            : "☾";

});


/* ==========================================
   4. SEARCH WEATHER
========================================== */

async function searchWeather(cityOverride) {

    const city = cityOverride || cityInput.value.trim();

    if (!city) {

        showError("Please enter a city name.");

        return;

    }

    cityInput.value = city;

    loading.classList.remove("hidden");
    errorMessage.classList.add("hidden");
    weatherDashboard.classList.add("hidden");
    welcomeMessage.classList.add("hidden");

    try {

        const currentData = await getCurrentWeather(city);

        const forecastData = await getForecast(
            currentData.coord.lat,
            currentData.coord.lon
        );

        displayCurrentWeather(currentData);

        displayForecast(forecastData, currentData.timezone);

        displayHourlyForecast(forecastData, currentData.timezone);

        displaySunTimes(currentData);

        changeBackground(
            currentData.weather[0].main,
            currentData.weather[0].icon
        );

        weatherDashboard.classList.remove("hidden");

        headerLocation.textContent =
            `${currentData.name}, ${currentData.sys.country}`;

        // Load other city cards after the main weather appears.
        loadOtherCities(currentData.name);

    }

    catch (error) {

        console.error(error);

        weatherDashboard.classList.add("hidden");

        showError(error.message);

    }

    finally {

        loading.classList.add("hidden");

    }

}


/* ==========================================
   5. FETCH CURRENT WEATHER
========================================== */

async function getCurrentWeather(city) {

    const url =
        `${CURRENT_WEATHER_URL}?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`;

    const response = await fetch(url);

    const data = await response.json();

    if (!response.ok) {

        if (response.status === 404) {

            throw new Error(
                "City not found. Please enter a valid city name."
            );

        }

        if (response.status === 401) {

            throw new Error(
                "Invalid or inactive API key. Please check your API key."
            );

        }

        throw new Error(
            data.message || "Unable to get current weather."
        );

    }

    return data;

}


/* ==========================================
   6. FETCH FIVE-DAY FORECAST
========================================== */

async function getForecast(latitude, longitude) {

    const url =
        `${FORECAST_URL}?lat=${latitude}&lon=${longitude}&appid=${API_KEY}&units=metric`;

    const response = await fetch(url);

    const data = await response.json();

    if (!response.ok) {

        throw new Error(
            data.message || "Unable to get forecast data."
        );

    }

    return data;

}


/* ==========================================
   7. DISPLAY CURRENT WEATHER
========================================== */

function displayCurrentWeather(data) {

    cityWeatherDescription.textContent =
        data.weather[0].description;

    temperature.textContent =
        `${Math.round(data.main.temp)}°C`;

    feelsLike.textContent =
        `Feels like ${Math.round(data.main.feels_like)}°C`;

    highlightFeelsLike.textContent =
        `${Math.round(data.main.feels_like)}°C`;

    weatherIcon.src =
        `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

    weatherIcon.alt =
        data.weather[0].description;

    windSpeed.textContent =
        `${data.wind.speed} m/s`;

    humidity.textContent =
        `${data.main.humidity}%`;

    pressure.textContent =
        `${data.main.pressure} hPa`;

    cloudCoverage.textContent =
        `${data.clouds.all}%`;

    visibility.textContent =
        `${(data.visibility / 1000).toFixed(1)} km`;

    const localDate = new Date(
        (data.dt + data.timezone) * 1000
    );

    currentDate.textContent =
        localDate.toLocaleDateString("en-US", {
            weekday: "long",
            day: "numeric",
            month: "long",
            timeZone: "UTC"
        });

}


/* ==========================================
   8. DISPLAY FIVE-DAY FORECAST
========================================== */

function displayForecast(data, timezoneOffset) {

    forecastContainer.innerHTML = "";

    const dailyData = {};

    data.list.forEach(function (item) {

        const localDate = new Date(
            (item.dt + timezoneOffset) * 1000
        );

        const dateKey =
            localDate.toISOString().split("T")[0];

        if (!dailyData[dateKey]) {
            dailyData[dateKey] = [];
        }

        dailyData[dateKey].push(item);

    });


    const today = new Date(
        (data.list[0].dt + timezoneOffset) * 1000
    ).toISOString().split("T")[0];

    const dates = Object.keys(dailyData).sort();

    const selectedDates = dates.slice(0, 5);


    selectedDates.forEach(function (date) {

        const records = dailyData[date];

        let selected = records[0];

        let smallestDifference = Infinity;

        records.forEach(function (item) {

            const hour = new Date(
                (item.dt + timezoneOffset) * 1000
            ).getUTCHours();

            const difference = Math.abs(hour - 12);

            if (difference < smallestDifference) {

                smallestDifference = difference;

                selected = item;

            }

        });


        const dateObject = new Date(date + "T12:00:00Z");

        const dayName = date === today
            ? "Today"
            : dateObject.toLocaleDateString("en-US", {
                weekday: "short",
                timeZone: "UTC"
            });


        const card = document.createElement("div");

        card.className = "forecast-card";

        const day = document.createElement("p");
        day.className = "forecast-day";
        day.textContent = dayName;

        const icon = document.createElement("img");
        icon.src =
            `https://openweathermap.org/img/wn/${selected.weather[0].icon}@2x.png`;
        icon.alt = selected.weather[0].description;

        const description = document.createElement("p");
        description.className = "forecast-description";
        description.textContent = selected.weather[0].description;

        const temp = document.createElement("p");
        temp.className = "forecast-temperature";
        temp.textContent = `${Math.round(selected.main.temp)}°C`;

        card.append(day, icon, description, temp);

        forecastContainer.appendChild(card);

    });

}


/* ==========================================
   9. DISPLAY HOURLY FORECAST
========================================== */

function displayHourlyForecast(data, timezoneOffset) {

    hourlyContainer.innerHTML = "";

    const hours = data.list.slice(0, 6);

    hours.forEach(function (item) {

        const localDate = new Date(
            (item.dt + timezoneOffset) * 1000
        );

        const time = localDate.toLocaleTimeString("en-US", {
            hour: "numeric",
            hour12: true,
            timeZone: "UTC"
        });

        const card = document.createElement("div");

        card.className = "hourly-card";

        const timeElement = document.createElement("p");
        timeElement.textContent = time;

        const icon = document.createElement("img");

        icon.src =
            `https://openweathermap.org/img/wn/${item.weather[0].icon}.png`;

        icon.alt = item.weather[0].description;

        const temp = document.createElement("h3");

        temp.textContent =
            `${Math.round(item.main.temp)}°`;

        card.append(timeElement, icon, temp);

        hourlyContainer.appendChild(card);

    });

}


/* ==========================================
   10. DISPLAY SUNRISE AND SUNSET
========================================== */

function displaySunTimes(data) {

    function formatTime(timestamp) {

        return new Date(
            (timestamp + data.timezone) * 1000
        ).toLocaleTimeString("en-US", {
            hour: "2-digit",
            minute: "2-digit",
            hour12: true,
            timeZone: "UTC"
        });

    }

    sunrise.textContent =
        formatTime(data.sys.sunrise);

    sunset.textContent =
        formatTime(data.sys.sunset);

}


/* ==========================================
   11. OTHER CITIES
========================================== */

async function loadOtherCities(currentCity) {

    otherCities.innerHTML = "";

    const cities = ["Mumbai", "Tokyo", "New York"];

    const filteredCities = cities.filter(function (city) {

        return city.toLowerCase() !== currentCity.toLowerCase();

    });

    const cityPromises = filteredCities.map(async function (city) {

        try {

            const data = await getCurrentWeather(city);

            return data;

        }

        catch (error) {

            console.error(
                `Unable to load ${city}:`,
                error
            );

            return null;

        }

    });

    const results = await Promise.all(cityPromises);

    results.forEach(function (data) {

        if (!data) return;

        const card = document.createElement("button");

        card.className = "city-card";

        const info = document.createElement("div");

        const name = document.createElement("h3");
        name.textContent = data.name;

        const description = document.createElement("p");
        description.textContent = data.weather[0].description;

        info.append(name, description);

        const temp = document.createElement("strong");

        temp.textContent =
            `${Math.round(data.main.temp)}°`;

        card.append(info, temp);

        card.addEventListener("click", function () {

            searchWeather(data.name);

        });

        otherCities.appendChild(card);

    });

    if (otherCities.children.length === 0) {

        otherCities.textContent =
            "Other cities are currently unavailable.";

    }

}


/* ==========================================
   12. DYNAMIC BACKGROUND
========================================== */

function changeBackground(condition, iconCode) {

    if (document.body.classList.contains("dark-mode")) {
        return;
    }

    const isNight = iconCode.endsWith("n");

    if (isNight) {

        document.body.style.background = "#EDEDFC";

    }

    else if (condition === "Clear") {

        document.body.style.background = "#F0F3FF";

    }

    else if (condition === "Clouds") {

        document.body.style.background = "#F0F1F8";

    }

    else if (
        condition === "Rain" ||
        condition === "Drizzle" ||
        condition === "Thunderstorm"
    ) {

        document.body.style.background = "#E8ECF5";

    }

    else if (condition === "Snow") {

        document.body.style.background = "#EDF5FC";

    }

    else {

        document.body.style.background = "#F5F6FC";

    }

}


/* ==========================================
   13. ERROR MESSAGE
========================================== */

function showError(message) {

    errorMessage.textContent = message;

    errorMessage.classList.remove("hidden");

}


/* ==========================================
   14. INITIAL PAGE SETUP
========================================== */

weatherDashboard.classList.add("hidden");

loading.classList.add("hidden");

errorMessage.classList.add("hidden");

welcomeMessage.classList.remove("hidden");
