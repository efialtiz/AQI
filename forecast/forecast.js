const apiKey = "68ed323b5dbb125242ec6e034f03b69b";
const cityInput =
    document.getElementById("city");

const suggestions = document.getElementById("suggestions");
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
                localStorage.setItem("latitude", city.lat);
                localStorage.setItem("longitude", city.lon);
                forecasting();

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

if(localStorage.getItem("latitude") && localStorage.getItem("longitude")) {
    forecasting();
}
const timeline = document.getElementById("timeline");
const tabBtns = document.querySelectorAll(".tab-btn");

let dayCards = [];

async function forecasting(){

    let latitude = localStorage.getItem("latitude");
    let longitude = localStorage.getItem("longitude");

    const forecastUrl =
    `https://api.openweathermap.org/data/2.5/forecast?lat=${latitude}&lon=${longitude}&appid=${apiKey}&units=metric`;

    const response = await fetch(forecastUrl);
    const data = await response.json();

    console.log(data);
    document.getElementById("currentLocation").innerText =
        `${data.city.name}, ${data.city.country}`;

    const currentIcon = data.list[0].weather[0].icon;

    document.getElementById("weatherIcon").src =
    `https://openweathermap.org/img/wn/${currentIcon}@4x.png`;

    document.getElementById("weatherIcon").alt =
    data.list[0].weather[0].main;

    // weather icon rotation
    const weatherIcon = document.querySelector(".weather-icon");

    weatherIcon.classList.remove("rotate");

    if(data.list[0].weather[0].main === "Clear"){
        weatherIcon.classList.add("rotate");
    }

    document.getElementById("heroTemp").innerText =
        `${Math.round(data.list[0].main.temp)}°`;

    document.getElementById("heroCondition").innerText =
        data.list[0].weather[0].description;

    document.getElementById("highTemp").innerText =
        `${Math.round(data.list[0].main.temp_max)}°`;

    document.getElementById("lowTemp").innerText =
        `${Math.round(data.list[0].main.temp_min)}°`;

    document.getElementById("feelsLike").innerText =
        `${Math.round(data.list[0].main.feels_like)}°`;
    
    // ----------------------------
    // Group forecast by date
    // ----------------------------

    const grouped = {};

    data.list.forEach(item => {

        const date = item.dt_txt.split(" ")[0];

        if(!grouped[date]){
            grouped[date] = [];
        }

        grouped[date].push(item);

    });

    const dates = Object.keys(grouped).slice(0,5);

    // ----------------------------
    // Tab names
    // ----------------------------

    tabBtns[0].textContent = "Today";
    tabBtns[1].textContent = "Tomorrow";

    for(let i=2;i<5;i++){

        if(dates[i]){

            tabBtns[i].textContent =
                new Date(dates[i]).toLocaleDateString(
                    "en-US",
                    {weekday:"long"}
                );

        }

    }

    // ----------------------------
    // Build timeline
    // ----------------------------

    timeline.innerHTML="";
    dayCards=[];

    dates.forEach((date , dayIndex)=>{

        grouped[date].forEach((item,index)=>{

            const card=document.createElement("div");

            card.className="timeline-card";

            card.dataset.day = dayIndex;

            if(index===0){

                dayCards.push(card);

            }

            const formatted=new Date(item.dt_txt)
            .toLocaleString("en-IN",{
                hour:"2-digit",
                minute:"2-digit"

            });

            const icon=item.weather[0].icon;

            card.innerHTML=`
                <p>${formatted}</p>

                <img
                src="https://openweathermap.org/img/wn/${icon}.png">

                <h3>${Math.round(item.main.temp)}°</h3>

                <span>${item.weather[0].main}</span>
            `;

            timeline.appendChild(card);

        });

    });
    highlightDay(0);
    updateButtons();

}

function highlightDay(dayIndex){

    document.querySelectorAll(".timeline-card")
    .forEach(card=>{

        if(Number(card.dataset.day) === dayIndex){
            card.classList.add("active-day");
        }
        else{
            card.classList.remove("active-day");
        }

    });

}

tabBtns.forEach((btn,index)=>{

    btn.addEventListener("click",()=>{

        tabBtns.forEach(b=>b.classList.remove("active"));

        btn.classList.add("active");

        highlightDay(index);   // <-- Add

        if(dayCards[index]){

            dayCards[index].scrollIntoView({

                behavior:"smooth",
                inline:"start",
                block:"nearest"

            });

        }

    });

});

timeline.addEventListener("scroll",()=>{

    let active=0;

    dayCards.forEach((card,index)=>{

        const rect=card.getBoundingClientRect();
        const timelineRect=timeline.getBoundingClientRect();

        if(rect.left<=timelineRect.left+60){

            active=index;

        }

    });

    tabBtns.forEach(btn=>btn.classList.remove("active"));

    if(tabBtns[active]){

        tabBtns[active].classList.add("active");
        highlightDay(active);

    }

    updateButtons();

});

const leftBtn = document.querySelector(".scroll-btn.left");
const rightBtn = document.querySelector(".scroll-btn.right");

// Scroll amount (adjust if needed)
const scrollAmount = 250;

leftBtn.addEventListener("click", () => {
    timeline.scrollBy({
        left: -scrollAmount,
        behavior: "smooth"
    });
});

rightBtn.addEventListener("click", () => {
    timeline.scrollBy({
        left: scrollAmount,
        behavior: "smooth"
    });
});



function updateButtons() {

    leftBtn.style.visibility =
        timeline.scrollLeft <= 5 ? "hidden" : "visible";

    rightBtn.style.visibility =
        timeline.scrollLeft + timeline.clientWidth >= timeline.scrollWidth - 5
            ? "hidden"
            : "visible";
}

timeline.addEventListener("scroll", updateButtons);

window.addEventListener("load", updateButtons);
window.addEventListener("resize", updateButtons);

