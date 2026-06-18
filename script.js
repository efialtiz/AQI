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


    try {

        const response = await fetch(url);
        const data = await response.json();
        const aqiResponse = await fetch(aqiUrl);
        const aqiData = await aqiResponse.json();

        console.log(data);
        console.log(aqiData);

        document.getElementById("temp").innerText =
            data.main.temp + "°C";

        document.getElementById("location").innerText =
            data.name;

        document.getElementById("tempCard").innerText = data.main.temp + "°C";

        document.getElementById("wind").innerText = data.wind.speed + " km/h";

        document.getElementById("humidity").innerText = data.main.humidity + "%";
        
        // features section
        document.getElementById("feelsLike").innerText = data.main.feels_like + "%";
        document.getElementById("maxTemp").innerText = data.main.temp_max + "%";
        document.getElementById("minTemp").innerText = data.main.temp_min + "%";
        let avgtemp = (data.main.temp_max + data.main.temp_min)/2;
        document.getElementById("avgTemp").innerText = avgtemp + "%";

        // AQI section
        const aqi = aqiData.list[0].main.aqi
        document.getElementById("aqi").innerText = aqi;
        let status="Good";

        if(aqi<=50)
            status="Good";
        else if(aqi<=100)
            status="Moderate";
        else if(aqi<=150)
            status="Unhealthy For Sensitive";
        else if(aqi<=200)
            status="Unhealthy";
        else
            status="Very Unhealthy";

        document.getElementById("aqiStatus")
        .innerText = status;

    }
    catch(error) {
        console.error("Error:", error);
    }


document.getElementById("time")
.innerText =
new Date().toLocaleString();
}