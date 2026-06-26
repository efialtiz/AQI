const apiKey = "68ed323b5dbb125242ec6e034f03b69b";
const cityInput =
    document.getElementById("city");

const suggestions =
    document.getElementById("suggestions");

async function getSuggestions() {

    const query = cityInput.value.trim();

    if(query.length < 2){
        suggestions.style.display = "none";
        return;
    }

    const url =
    `https://api.openweathermap.org/geo/1.0/direct?q=${query}&limit=8&appid=${apiKey}`;

    try{    

        const response = await fetch(url);
        const cities = await response.json();

        suggestions.innerHTML = "";
        cities.forEach(city => {

            const div = document.createElement("div");

            div.classList.add("suggestion-item");

            div.textContent =`${city.name}${city.state ? ", " + city.state : ""}, ${city.country}`;

            div.addEventListener("click", () => {
                cityInput.value = city.name;
                suggestions.style.display = "none";
                const latitude = city.lat;
                const longitude = city.lon;
                searchCity(latitude, longitude);

            });

            suggestions.appendChild(div);
        });

        suggestions.style.display =
            cities.length ? "block" : "none";

    }
    catch(error){
        console.error(error);
    }
}

let timer;

cityInput.addEventListener("input", () => {

    clearTimeout(timer);

    timer = setTimeout(() => {
        getSuggestions();
    }, 300);

});


async function searchCity(latitude , longitude){

    // if(!latitude || longitude ){
    //     alert("Enter a city");
    //     return;
    // };
    
    const url =`https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&lang=en&units=metric&appid=${apiKey}`;
    
    const aqiUrl =`https://api.openweathermap.org/data/2.5/air_pollution?lat=${latitude}&lon=${longitude}&appid=${apiKey}`;
    
    const forecasturl = `https://api.openweathermap.org/data/2.5/forecast?lat=${latitude}&lon=${longitude}&appid=${apiKey}&units=metric`;

    try {

        const response = await fetch(url);
        const data = await response.json();
        const aqiResponse = await fetch(aqiUrl);
        const aqiData = await aqiResponse.json();

        cityInput.value = data.name;
        // console.log(data);
        // console.log(aqiData);

        document.getElementById("temp").innerText =
            Math.round(data.main.temp) + "°C";

        document.getElementById("location").innerText =
            data.name;
        document.getElementById("weather").innerText = data.weather[0].description;

        const currentIcon = data.weather[0].icon;

        document.getElementById("weatherIcon").src =
        `https://openweathermap.org/img/wn/${currentIcon}@4x.png`;

        document.getElementById("weatherIcon").alt =
        data.weather[0].main;

        document.getElementById("tempCard").innerText = data.main.temp.toFixed(1) + "°C";

        document.getElementById("wind").innerText = data.wind.speed.toFixed(1) + " m/s";

        document.getElementById("humidity").innerText = data.main.humidity + "%";
        
        // features section
        document.getElementById("feelsLike").innerText = Math.round(data.main.feels_like) + "°C";
        document.getElementById("maxTemp").innerText = Math.round(data.main.temp_max) + "°C";
        document.getElementById("minTemp").innerText = Math.round(data.main.temp_min) + "°C";
        let avgtemp = (data.main.temp_max + data.main.temp_min)/2;
        document.getElementById("avgTemp").innerText = Math.round(avgtemp) + "°C";

        // AQI section

        // AQI calculation:
        const pm25 = aqiData.list[0].components.pm2_5;
        const aqiValue = calculateAQI(pm25);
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
        else if(aqiValue <= 300)
            status = "Very Unhealthy";
        else
            status = "Hazardous";

        document.getElementById("aqiStatus").innerText = status;

        // AQI components 
        const comp = aqiData.list[0].components;

        document.getElementById("pm25Value").innerText =
            pm25.toFixed(1) + " µg/m³";

        document.getElementById("pm10Value").innerText =
            comp.pm10.toFixed(1) + " µg/m³";

        document.getElementById("o3Value").innerText =
            comp.o3.toFixed(1) + " µg/m³";

        document.getElementById("no2Value").innerText =
            comp.no2.toFixed(1) + " µg/m³";

        document.getElementById("coValue").innerText = comp.co.toFixed(1) + " µg/m³";
        document.getElementById("nh3Value").innerText = comp.nh3.toFixed(1) + " µg/m³";
        document.getElementById("noValue").innerText = comp.no.toFixed(1) + " µg/m³";
        document.getElementById("so2Value").innerText = comp.so2.toFixed(1) + " µg/m³";

        document.getElementById("pm25Bar").style.width =
            Math.min((comp.pm2_5 / 150) * 100, 100) + "%";

        document.getElementById("pm10Bar").style.width =
            Math.min((comp.pm10 / 200) * 100, 100) + "%";

        document.getElementById("o3Bar").style.width =
            Math.min((comp.o3 / 180) * 100, 100) + "%";

        document.getElementById("no2Bar").style.width =
            Math.min((comp.no2 / 200) * 100, 100) + "%";

        document.getElementById("coBar").style.width =
            Math.min((comp.co / 10000) * 100, 100) + "%";

        document.getElementById("so2Bar").style.width =
            Math.min((comp.so2 / 350) * 100, 100) + "%";

        document.getElementById("nh3Bar").style.width =
            Math.min((comp.nh3 / 200) * 100, 100) + "%";

        document.getElementById("noBar").style.width =
            Math.min((comp.no / 100) * 100, 100) + "%";

        // forecast section
        const forecaseResponse = await fetch(forecasturl);
        const forecastData = await forecaseResponse.json();
        console.log(forecastData);

        const forecastCards = document.getElementById("forecastCards");
        forecastCards.innerHTML = "";

        for (let i = 0; i < forecastData.list.length; i += 8) {

            const item = forecastData.list[i];

            const day = new Date(item.dt * 1000)
                .toLocaleDateString("en-US", {
                    weekday: "short"
                });

            const icon = item.weather[0].icon;

            const card = document.createElement("div");

            card.className = "forecast-card";

            card.innerHTML = `
                <h3>${day}</h3>

                <img
                    src="https://openweathermap.org/img/wn/${icon}@2x.png"
                    alt="weather">

                <div class="stat-value">
                    ${Math.round(item.main.temp)}°C
                </div>

                <p>${item.weather[0].main}</p>
            `;

            forecastCards.appendChild(card);
        }

        document.getElementById("loader").style.opacity = "0";

        setTimeout(() => {

            document.getElementById("loader").style.display = "none";

        },500);
    }
    catch(error) {
        console.error("Error:", error);
        document.getElementById("loader").style.display = "none";
    }


document.getElementById("time")
.innerText =
new Date().toLocaleString();
}


function calculateAQI(pm25){

    const breakpoints = [

        {cLow:0.0, cHigh:12.0, iLow:0, iHigh:50},

        {cLow:12.1, cHigh:35.4, iLow:51, iHigh:100},

        {cLow:35.5, cHigh:55.4, iLow:101, iHigh:150},

        {cLow:55.5, cHigh:150.4, iLow:151, iHigh:200},

        {cLow:150.5, cHigh:250.4, iLow:201, iHigh:300},

        {cLow:250.5, cHigh:350.4, iLow:301, iHigh:400},

        {cLow:350.5, cHigh:500.4, iLow:401, iHigh:500}

    ];

    for(const bp of breakpoints){

        if(pm25 >= bp.cLow && pm25 <= bp.cHigh){

            return Math.round(

                ((bp.iHigh-bp.iLow)/(bp.cHigh-bp.cLow))
                *
                (pm25-bp.cLow)
                +
                bp.iLow

            );

        }

    }

    return 500;
}

window.onload = () => {
    getCurrentLocation();   
};

function getCurrentLocation(){

    if(!navigator.geolocation){

        alert("Geolocation is not supported by this browser.");
        return;

    }

    navigator.geolocation.getCurrentPosition(

        successLocation,

        errorLocation,

        {
            enableHighAccuracy: true,
            timeout: 10000,
            maximumAge: 0
        }

    );

}

function successLocation(position){

    const latitude = position.coords.latitude;
    const longitude = position.coords.longitude;

    searchCity(latitude, longitude);

}

function errorLocation(error){

    switch(error.code){

        case error.PERMISSION_DENIED:

            searchCity(25.2425,86.9842);
            break;

        case error.POSITION_UNAVAILABLE:

            searchCity(25.2425,86.9842);
            break;

        case error.TIMEOUT:

            searchCity(25.2425,86.9842);
            break;

        default:

            searchCity(25.2425,86.9842);

    }

}