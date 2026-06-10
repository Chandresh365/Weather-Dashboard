const API_KEY = "786e163996c3a41c1edf5e0345ba2b1f";

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const errorDiv = document.getElementById("error");
const themeBtn = document.getElementById("themeBtn");

let history =
JSON.parse(localStorage.getItem("history")) || [];

async function getWeather(city){

try{

errorDiv.textContent = "";

const response = await fetch(
`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
);

if(!response.ok){
throw new Error("City not found");
}

const data = await response.json();

document.getElementById("cityName").textContent =
`${data.name}, ${data.sys.country}`;

document.getElementById("description").textContent =
`🌤 Weather: ${data.weather[0].description}`;

document.getElementById("temperature").textContent =
`🌡 Temperature: ${data.main.temp} °C`;

document.getElementById("feelsLike").textContent =
`🤗 Feels Like: ${data.main.feels_like} °C`;

document.getElementById("humidity").textContent =
`💧 Humidity: ${data.main.humidity}%`;

document.getElementById("wind").textContent =
`🌬 Wind Speed: ${data.wind.speed} m/s`;

const sunrise = new Date(
data.sys.sunrise * 1000
).toLocaleTimeString();

const sunset = new Date(
data.sys.sunset * 1000
).toLocaleTimeString();

document.getElementById("sunrise").textContent =
`🌅 Sunrise: ${sunrise}`;

document.getElementById("sunset").textContent =
`🌇 Sunset: ${sunset}`;

if(!history.includes(city)){

history.push(city);

localStorage.setItem(
"history",
JSON.stringify(history)
);

renderHistory();
}

}
catch(error){

errorDiv.textContent = error.message;

}

}

function renderHistory(){

const list =
document.getElementById("historyList");

list.innerHTML = "";

history.forEach(city=>{

const li =
document.createElement("li");

li.textContent = city;

li.addEventListener("click",()=>{
getWeather(city);
});

list.appendChild(li);

});

}

searchBtn.addEventListener("click",()=>{

const city =
cityInput.value.trim();

if(city){
getWeather(city);
}

});

cityInput.addEventListener("keypress",(e)=>{

if(e.key==="Enter"){

const city =
cityInput.value.trim();

if(city){
getWeather(city);
}

}

});

themeBtn.addEventListener("click",()=>{

document.body.classList.toggle("dark");

});

renderHistory();