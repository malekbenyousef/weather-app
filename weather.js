
async function getData(){

let response = await fetch("https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/Ankara/2025-10-09/2025-10-12?key=6PG42338UF3YZEPVZPBFR548E")
let weatherData = await response.json();

    console.log(weatherData.days);
}

getData();
