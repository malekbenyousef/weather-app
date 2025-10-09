
async function getData(location, date1, date2){
try{

let response = await fetch(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}/${date1}/${date2}?key=6PG42338UF3YZEPVZPBFR548E`)
let weatherData = await response.json();

    console.log(weatherData);
}
catch(error){
    console.error("error while fetching", error);
displayDOM(error)
}
}
let form = document.querySelector("form");
form.addEventListener("submit", (e)=>{
    e.preventDefault();
    let formData = new FormData(form);
    let location = formData.get('location').trim()
    getData(location, "2025-10-10", "2025-10-14");
});



function displayDOM(error){
   alert(error) 
}
