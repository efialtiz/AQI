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

    // day-cards
    const forecastCards = document.querySelectorAll(".day-card");

    for(let i = 1; i < dates.length; i++){

        const dayForecast = grouped[dates[i]];

        if(!dayForecast) continue;

        const middleForecast =
            dayForecast.find(item =>
                item.dt_txt.includes("12:00:00")
            ) || dayForecast[0];

        const dayName = new Date(dates[i])
            .toLocaleDateString("en-US",{
                weekday:"long"
            });

        let maxTemp = -Infinity;
        let minTemp = Infinity;

        dayForecast.forEach(item=>{

            maxTemp = Math.max(maxTemp, item.main.temp_max);
            minTemp = Math.min(minTemp, item.main.temp_min);

        });

        let representative = dayForecast[0];

        dayForecast.forEach(item => {

            if (
                weatherPriority[item.weather[0].main] >
                weatherPriority[representative.weather[0].main]
            ) {
                representative = item;
            }

        });

        const card = forecastCards[i-1];

        card.querySelector(".day-name").innerText = dayName;

        card.querySelector(".day-condition").innerText =
            representative.weather[0].main;

        card.querySelector(".day-icon").src =
            `https://openweathermap.org/img/wn/${representative.weather[0].icon}@2x.png`;

        card.querySelector(".temp-high").innerText =
            `${Math.round(maxTemp)}°`;

        card.querySelector(".temp-low").innerText =
            `${Math.round(minTemp)}°`;

    }

}

const weatherPriority = {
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
    Tornado: 8,
    Clouds: 2,
    Clear: 1
};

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

