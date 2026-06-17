function searchCity(){

    const city =
    document.getElementById("city").value;

    if(city===""){
    alert("Enter a city");
        return;
    }

    const temp =
    Math.floor(Math.random()*15)+20;

    const wind =
    Math.floor(Math.random()*20)+5;

    const humidity =
    Math.floor(Math.random()*40)+40;

    const aqi =
    Math.floor(Math.random()*250)+1;

    document.getElementById("temp")
    .innerText = temp + "°C";

    document.getElementById("tempCard")
    .innerText = temp + "°C";

    document.getElementById("wind")
    .innerText = wind + " km/h";

    document.getElementById("humidity")
    .innerText = humidity + "%";

    document.getElementById("aqi")
    .innerText = aqi;

    document.getElementById("location")
    .innerText = city;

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

document.getElementById("time")
.innerText =
new Date().toLocaleString();