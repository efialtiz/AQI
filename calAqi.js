
// aqi calculation for PM2.5
function calculatepm25(pm25 , currentAqiLevel) {
    if (pm25 < 0 || typeof pm25 !== 'number' || isNaN(pm25)) {
    return -1; // Invalid input
  }

  const concentration = Math.round(pm25 * 10) / 10;
  const breakpoints = [
    { clow: 0, chigh: 10, iLow: 0, iHigh: 50 , index: 1},
    { clow: 10, chigh: 25, iLow: 51, iHigh: 100 , index: 2},
    { clow: 25, chigh: 50, iLow: 101, iHigh: 150 , index: 3},
    { clow: 50, chigh: 75, iLow: 151, iHigh: 200 , index: 4},
    { clow: 75, chigh: 500, iLow: 201, iHigh: 500 , index: 5}
  ];
    
    for (const bp of breakpoints) {
        if (concentration >= bp.clow && concentration <= bp.chigh) {
            if(currentAqiLevel !== bp.index) return -1; // Return -1 if the current AQI level does not match the breakpoint index
            const aqi = Math.round(((bp.iHigh - bp.iLow) / (bp.chigh - bp.clow)) * (concentration - bp.clow) + bp.iLow);
            return aqi;
            
        }
    }

    return -1; // Return -1 if no matching breakpoint is found
}

// aqi calculation for PM10
function calculatepm10(pm10, currentAqiLevel){
    if (pm10 < 0 || typeof pm10 !== 'number' || isNaN(pm10)) {
    return -1; // Invalid input
  }

  const concentration = Math.round(pm10 * 10) / 10;
  const breakpoints = [
    { clow: 0, chigh: 20, iLow: 0, iHigh: 50 , index: 1},
    { clow: 20, chigh: 50, iLow: 51, iHigh: 100 , index: 2},
    { clow: 50, chigh: 100, iLow: 101, iHigh: 150 , index: 3},
    { clow: 100, chigh: 200, iLow: 151, iHigh: 200 , index: 4},
    { clow: 200, chigh: 800, iLow: 201, iHigh: 500 , index: 5}
  ];
    
    for (const bp of breakpoints) {
        if (concentration >= bp.clow && concentration <= bp.chigh) {
            if(currentAqiLevel !== bp.index) return -1; // Return -1 if the current AQI level does not match the breakpoint index
            const aqi = Math.round(((bp.iHigh - bp.iLow) / (bp.chigh - bp.clow)) * (concentration - bp.clow) + bp.iLow);
            return aqi;
            
        }
    }

    return -1; // Return -1 if no matching breakpoint is found
}

// aqi calculation for CO
function calculateco(co , currentAqiLevel) {
    if (co < 0 || typeof co !== 'number' || isNaN(co)) {
    return -1; // Invalid input
  }

  const concentration = Math.round(co * 10) / 10;
  const breakpoints = [
    { clow: 0, chigh: 4400, iLow: 0, iHigh: 50 , index: 1},
    { clow: 4400, chigh: 9400, iLow: 51, iHigh: 100 , index: 2},
    { clow: 9400, chigh: 12400, iLow: 101, iHigh: 150 , index: 3},
    { clow: 12400, chigh: 15400, iLow: 151, iHigh: 200 , index: 4},
    { clow: 15400, chigh: 50000, iLow: 201, iHigh: 500 , index: 5}
  ];
    
    for (const bp of breakpoints) {
        if (concentration >= bp.clow && concentration <= bp.chigh) {
            if(currentAqiLevel !== bp.index) return -1; // Return -1 if the current AQI level does not match the breakpoint index
            const aqi = Math.round(((bp.iHigh - bp.iLow) / (bp.chigh - bp.clow)) * (concentration - bp.clow) + bp.iLow);
            return aqi;
            
        }
    }

    return -1; // Return -1 if no matching breakpoint is found
}

// aqi calculation for NO2
function calculateno2(no2, currentAqiLevel) {
    if (no2 < 0 || typeof no2 !== 'number' || isNaN(no2)) {
    return -1; // Invalid input
  }

  const concentration = Math.round(no2 * 10) / 10;
  const breakpoints = [
    { clow: 0, chigh: 40, iLow: 0, iHigh: 50 , index: 1},
    { clow: 40, chigh: 70, iLow: 51, iHigh: 100 , index: 2},
    { clow: 70, chigh: 150, iLow: 101, iHigh: 150 , index: 3},
    { clow: 150, chigh: 200, iLow: 151, iHigh: 200 , index: 4},
    { clow: 200, chigh: 1000, iLow: 201, iHigh: 500 , index: 5}
  ];
    
    for (const bp of breakpoints) {
        if (concentration >= bp.clow && concentration <= bp.chigh) {
            if(currentAqiLevel !== bp.index) return -1; // Return -1 if the current AQI level does not match the breakpoint index
            const aqi = Math.round(((bp.iHigh - bp.iLow) / (bp.chigh - bp.clow)) * (concentration - bp.clow) + bp.iLow);
            return aqi;
            
        }
    }

    return -1; // Return -1 if no matching breakpoint is found
}

// aqi calculation for O3
function calculateo3(o3, currentAqiLevel){
    if (o3 < 0 || typeof o3 !== 'number' || isNaN(o3)) {
    return -1; // Invalid input
  }

  const concentration = Math.round(o3 * 10) / 10;
  const breakpoints = [
    { clow: 0, chigh: 60, iLow: 0, iHigh: 50 , index: 1},
    { clow: 60, chigh: 100, iLow: 51, iHigh: 100 , index: 2},
    { clow: 100, chigh: 140, iLow: 101, iHigh: 150 , index: 3},
    { clow: 140, chigh: 180, iLow: 151, iHigh: 200 , index: 4},
    { clow: 180, chigh: 600, iLow: 201, iHigh: 500 , index: 5}
  ];
    
    for (const bp of breakpoints) {
        if (concentration >= bp.clow && concentration <= bp.chigh) {
            if(currentAqiLevel !== bp.index) return -1; // Return -1 if the current AQI level does not match the breakpoint index
            const aqi = Math.round(((bp.iHigh - bp.iLow) / (bp.chigh - bp.clow)) * (concentration - bp.clow) + bp.iLow);
            return aqi;
            
        }
    }

    return -1; // Return -1 if no matching breakpoint is found
}

// aqi calculation for SO2
function calculateso2(so2  , currentAqiLevel) {
    if (so2 < 0 || typeof so2 !== 'number' || isNaN(so2)) {
    return -1; // Invalid input
  }

  const concentration = Math.round(so2 * 10) / 10;
  const breakpoints = [
    { clow: 0, chigh: 20, iLow: 0, iHigh: 50 , index: 1},
    { clow: 20, chigh: 80, iLow: 51, iHigh: 100 , index: 2},
    { clow: 80, chigh: 250, iLow: 101, iHigh: 150 , index: 3},
    { clow: 250, chigh: 350, iLow: 151, iHigh: 200 , index: 4},
    { clow: 350, chigh: 1000, iLow: 201, iHigh: 500 , index: 5}
  ];
    
    for (const bp of breakpoints) {
        if (concentration >= bp.clow && concentration <= bp.chigh) {
            if(currentAqiLevel !== bp.index) return -1; // Return -1 if the current AQI level does not match the breakpoint index
            const aqi = Math.round(((bp.iHigh - bp.iLow) / (bp.chigh - bp.clow)) * (concentration - bp.clow) + bp.iLow);
            return aqi;
            
        }
    }

    return -1; // Return -1 if no matching breakpoint is found
}

function calculateAQI(pm25, pm10, co, no2, o3, so2 , currentAqiLevel) {
    const aqiValues = [
        calculatepm25(pm25, currentAqiLevel),
        calculatepm10(pm10, currentAqiLevel),
        calculateco(co, currentAqiLevel),
        calculateno2(no2, currentAqiLevel),
        calculateo3(o3, currentAqiLevel),
        calculateso2(so2, currentAqiLevel)
    ];
    return Math.max(...aqiValues); // Return the highest AQI value
}