async function getCurrentLocation(){

    if(!navigator.geolocation){

        alert("Geolocation is not supported by this browser.");
        return;

    }

    const permission = await navigator.permissions.query({
        name: "geolocation"
    });

    if(permission.state === "granted"){

        navigator.geolocation.getCurrentPosition(successLocation);

    }
    else if(permission.state === "prompt"){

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
    else{

        alert(
            "Location access is blocked.\nPlease enable it from your browser's site settings."
        );

        loadSavedLocation();

    }

}

// Location permission handling
const locationBtn = document.getElementById("locationBtn"); 

if(locationBtn){

    locationBtn.addEventListener("click", getCurrentLocation);

}
// Function to handle successful location retrieval

function successLocation(position){

    const latitude = position.coords.latitude;
    const longitude = position.coords.longitude;

    localStorage.setItem("latitude", latitude);
    localStorage.setItem("longitude", longitude);
    localStorage.setItem("locationAccess", "true");
    updateLocationIcon(localStorage.getItem("locationAccess") === "true");

    // Notify the page
    if(typeof searchCity === "function"){
        searchCity(latitude, longitude);
    }
    if(typeof forecasting === "function"){
        forecasting();
    }


}


// Function to handle location retrieval errors
function errorLocation(error){

    localStorage.setItem("locationAccess", "false");
    updateLocationIcon(localStorage.getItem("locationAccess") === "true");

    switch(error.code){

        case error.PERMISSION_DENIED:
        case error.POSITION_UNAVAILABLE:
        case error.TIMEOUT:
        default:
            loadSavedLocation();

    }

}

function loadSavedLocation() {
        const savedLat = localStorage.getItem("latitude");
        const savedLon = localStorage.getItem("longitude");
        if (savedLat && savedLon) {
            searchCity(savedLat, savedLon);
        } else{
            searchCity(25.2425,86.9842);
        }
    }

// location icon click event
function updateLocationIcon(enabled){

    const icon = document.getElementById("locationIcon");
    const btn = document.getElementById("locationBtn");

    if (!icon || !btn) return
    if(enabled){
        icon.className = "fas fa-location-dot location-on";
        btn.title = "Using your current location";
    }
    else{
        icon.className = "fas fa-location-pin-lock location-off";
        btn.title = "Location unavailable. Click to try again.";
    }
}

document.addEventListener("DOMContentLoaded", () => {

    updateLocationIcon(
        localStorage.getItem("locationAccess") === "true"
    );

});