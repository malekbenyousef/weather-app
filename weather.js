
async function getData(location, date1, date2){
try{

let response = await fetch(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}/${date1}/${date2}?key=6PG42338UF3YZEPVZPBFR548E`)
let weatherData = await response.json();

    console.log(weatherData);
    displayDOM(weatherData)
}
catch(error){
    console.error("error while fetching", error);
displayError(error)
}
}
let form = document.querySelector("form");
form.addEventListener("submit", (e)=>{
    e.preventDefault();
    let formData = new FormData(form);
    let location = formData.get('location').trim()
    getData(location, "2025-10-10", "2025-10-14");
});



function displayError(error){
   alert(error) 
};


function displayDOM(data) {
  let dataContainer = document.querySelector("#container");
  dataContainer.innerHTML = "";

  let place = document.createElement("h2");
  place.textContent = `Weather for ${data.address}`;
  dataContainer.appendChild(place);

  data.days.forEach(day => {
    let card = document.createElement("div");
    card.classList.add("weather-day");

    card.innerHTML = `
      <h3>${day.datetime}</h3>
      <p><strong>Conditions:</strong> ${day.conditions}</p>
      <p><strong>High:</strong> ${Math.round((day.tempmax-32)*5/9)}°C</p>
      <p><strong>Low:</strong> ${Math.round((day.tempmin-32)*5/9)}°C</p>
      <p><strong>Humidity:</strong> ${day.humidity}%</p>
      <p><strong>Wind:</strong> ${day.windspeed} km/h</p>
    `;

    dataContainer.appendChild(card);
  });
}
