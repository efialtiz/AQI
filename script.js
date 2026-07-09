async function searchCity(latitude , longitude){
    
    const aqiUrl =`https://api.openweathermap.org/data/2.5/air_pollution?lat=${latitude}&lon=${longitude}&appid=${apiKey}`;
    
    const forecasturl = `https://api.openweathermap.org/data/2.5/forecast?lat=${latitude}&lon=${longitude}&appid=${apiKey}&units=metric`;

    try {
        const aqiResponse = await fetch(aqiUrl);
        const aqiData = await aqiResponse.json();
        const forecaseResponse = await fetch(forecasturl);
        const forecastData = await forecaseResponse.json();
        console.log(forecastData);

        cityInput.value = forecastData.city.name;

        document.getElementById("temp").innerText =
            Math.round(forecastData.list[0].main.temp) + "°C";

        document.getElementById("location").innerText =
            forecastData.city.name;
        document.getElementById("weather").innerText = forecastData.list[0].weather[0].description;

        const currentIcon = forecastData.list[0].weather[0].icon;

        document.getElementById("weatherIcon").src =
        `https://openweathermap.org/img/wn/${currentIcon}@4x.png`;

        document.getElementById("weatherIcon").alt =
        forecastData.list[0].weather[0].main;

        //hero background video call
        changeHeroVideo(forecastData.list[0].weather[0].main);
        //Hero Right Section
        document.getElementById("maxTemp").innerText = Math.round(forecastData.list[0].main.temp_max) + "°C";
        document.getElementById("minTemp").innerText = Math.round(forecastData.list[0].main.temp_min) + "°C";
        document.getElementById("feelsLike").innerText = Math.round(forecastData.list[0].main.feels_like) + "°C";

        // today's highlights
        document.getElementById("wind").innerText = forecastData.list[0].wind.speed.toFixed(1) + " m/s";
        document.getElementById("humidity").innerText = forecastData.list[0].main.humidity + "%";
        document.getElementById("pressure").innerText = forecastData.list[0].main.pressure + " hPa";
        document.getElementById("visibility").innerText = (forecastData.list[0].visibility / 1000).toFixed(1) + " km";

        // AQI calculation:
        const pm25 = aqiData.list[0].components.pm2_5;
        const pm10 = aqiData.list[0].components.pm10;
        const co = aqiData.list[0].components.co;
        const no2 = aqiData.list[0].components.no2;
        const o3 = aqiData.list[0].components.o3;
        const so2 = aqiData.list[0].components.so2;
        const currentAqiLevel = aqiData.list[0].main.aqi; // Assuming this is the current AQI level from the API
        const aqiValue = calculateAQI(pm25, pm10, co, no2, o3, so2, currentAqiLevel);
        document.getElementById("aqi").innerText = aqiValue;
        
        let status = "";
        if(aqiValue <= 50)
            status = "Good";
        else if(aqiValue <= 100)
            status = "Moderate";
        else if(aqiValue <= 150)
            status = "Unhealthy for Sensitive";
        else if(aqiValue <= 200)
            status = "Unhealthy";
        else if(aqiValue > 200)
            status = "Very Unhealthy";
        else
            status = "Hazardous";

        document.getElementById("aqiStatus").innerText = status;

        // AQI components 
        const comp = aqiData.list[0].components;
        document.getElementById("pm25Value").innerText =
            pm25.toFixed(1) + " µg/m³";

        document.getElementById("pm10Value").innerText =
            pm10.toFixed(1) + " µg/m³";

        document.getElementById("o3Value").innerText =
            o3.toFixed(1) + " µg/m³";

        document.getElementById("no2Value").innerText =
            no2.toFixed(1) + " µg/m³";

        document.getElementById("coValue").innerText = co.toFixed(1) + " µg/m³";
        document.getElementById("nh3Value").innerText = comp.nh3.toFixed(1) + " µg/m³";
        document.getElementById("noValue").innerText = comp.no.toFixed(1) + " µg/m³";
        document.getElementById("so2Value").innerText = so2.toFixed(1) + " µg/m³";

        document.getElementById("pm25Bar").style.width =
            Math.min((pm25 / 150) * 100, 100) + "%";

        document.getElementById("pm10Bar").style.width =
            Math.min((pm10 / 200) * 100, 100) + "%";

        document.getElementById("o3Bar").style.width =
            Math.min((o3 / 180) * 100, 100) + "%";

        document.getElementById("no2Bar").style.width =
            Math.min((no2 / 200) * 100, 100) + "%";

        document.getElementById("coBar").style.width =
            Math.min((co / 10000) * 100, 100) + "%";

        document.getElementById("so2Bar").style.width =
            Math.min((so2 / 350) * 100, 100) + "%";

        document.getElementById("nh3Bar").style.width =
            Math.min((comp.nh3 / 200) * 100, 100) + "%";

        document.getElementById("noBar").style.width =
            Math.min((comp.no / 100) * 100, 100) + "%";

        // forecast section

        const forecastCards = document.getElementById("forecastCards");
        forecastCards.innerHTML = "";

        // Group forecast by date
        const grouped = {};

        forecastData.list.forEach(item => {

            const date = item.dt_txt.split(" ")[0];

            if (!grouped[date]) {
                grouped[date] = [];
            }

            grouped[date].push(item);

        });

        // Only first 5 days
        const dates = Object.keys(grouped).slice(0, 5);

        // Weather priority
        const weatherPriority = {
            Tornado: 8,
            Thunderstorm: 7,
            Snow: 6,
            Rain: 5,
            Drizzle: 4,
            Mist: 3,
            Fog: 3,
            Haze: 3,
            Smoke: 3,
            Dust: 3,
            Sand: 3,
            Ash: 3,
            Squall: 3,
            Clouds: 2,
            Clear: 1
        };

        dates.forEach(date => {

            const dayForecast = grouped[date];

            let representative = dayForecast[0];

            let maxTemp = -Infinity;

            dayForecast.forEach(item => {

                maxTemp = Math.max(maxTemp, item.main.temp_max);

                if (
                    weatherPriority[item.weather[0].main] >
                    weatherPriority[representative.weather[0].main]
                ) {
                    representative = item;
                }

            });


            const dayName = new Date(date).toLocaleDateString("en-US", {
                weekday: "short"
            });

            const card = document.createElement("div");
            card.className = "forecast-card";

            card.innerHTML = `
                <h3>${dayName}</h3>

                <img
                    src="https://openweathermap.org/img/wn/${representative.weather[0].icon}@2x.png"
                    alt="${representative.weather[0].main}">

                <div class="stat-value">
                    ${Math.round(maxTemp)}°
                </div>

                <p>${representative.weather[0].main}</p>
            `;

            forecastCards.appendChild(card);

        });

    }
    catch(error) {
        console.error("Error:", error);
    }


document.getElementById("time")
.innerText =
new Date().toLocaleString();
}   

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    if (!sessionStorage.getItem("loaderShown")) {

        loader.style.display = "flex";

        setTimeout(() => {
            loader.style.opacity = "0";

            setTimeout(() => {
                loader.style.display = "none";
            }, 500);

        }, 2500);

        sessionStorage.setItem("loaderShown", "true");

    } else {

        loader.style.display = "none";

    }

});

window.onload = () => {

    const lat = localStorage.getItem("latitude");
    const lon = localStorage.getItem("longitude");

    if(lat && lon){

        updateLocationIcon(localStorage.getItem("locationAccess") === "true");

        searchCity(lat, lon);

    }else{

        updateLocationIcon(localStorage.getItem("locationAccess") === "true");

        getCurrentLocation();

    }

};

// hero background video change based on weather
const heroVideo =
document.getElementById("heroVideo");

function changeHeroVideo(weather){

    let video = "back_videos/wind.mp4";

    switch(weather){

        case "Clouds":
            video="back_videos/cloudy.mp4";
            break;

        case "Rain":
        case "Drizzle":
            video="back_videos/rain.mp4";
            break;

        case "Thunderstorm":
            video="back_videos/extreme.mp4";
            break;

        case "Snow":
            video="back_videos/snow.mp4";
            break;

        case "Mist":
        case "Fog":
        case "Haze":
            video="back_videos/fog.mp4";
            break;

    }

    heroVideo.src = video;

    heroVideo.load();

}