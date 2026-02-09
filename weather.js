const apiKey = "1e245d0b12ec63c21d060693a118d44c";

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const error = document.getElementById("error");

// Enter key
cityInput.addEventListener("keydown", e=>{
  if(e.key==="Enter") getWeather();
});
searchBtn.addEventListener("click", getWeather);

async function getWeather(){
  const city = cityInput.value.trim();
  if(!city) return;

  error.textContent = "";

  try{
    /* Current Weather */
    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`
    );
    const data = await res.json();

    if(data.cod !== 200){
      error.textContent = "City not found";
      return;
    }

    document.getElementById("cityName").textContent = data.name;
    document.getElementById("temp").textContent = Math.round(data.main.temp)+" °C";
    document.getElementById("humidity").textContent = data.main.humidity+" %";
    document.getElementById("wind").textContent = data.wind.speed+" m/s";
    document.getElementById("condition").textContent = data.weather[0].main;
    document.getElementById("feels").textContent = Math.round(data.main.feels_like)+" °C";
    document.getElementById("sunrise").textContent =
      new Date(data.sys.sunrise*1000).toLocaleTimeString();
    document.getElementById("sunset").textContent =
      new Date(data.sys.sunset*1000).toLocaleTimeString();

    /* Forecast (Next Day) */
    const fres = await fetch(
      `https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=metric&appid=${apiKey}`
    );
    const fdata = await fres.json();

    const tomorrow = fdata.list[8]; // ~24 hours later
    document.getElementById("nextTemp").textContent =
      "Temp: "+Math.round(tomorrow.main.temp)+" °C";
    document.getElementById("nextCond").textContent =
      "Condition: "+tomorrow.weather[0].main;
    document.getElementById("nextHum").textContent =
      "Humidity: "+tomorrow.main.humidity+" %";

  }catch{
    error.textContent = "Something went wrong";
  }
}
