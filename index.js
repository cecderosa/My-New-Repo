function formatDate(date) {
  let minutes = date.getMinutes();
  let hours = date.getHours();
  let day = date.getDay();

  if (minutes < 10) {
    minutes = `0${minutes}`;
  }

  if (hours < 10) {
    hours = `0${hours}`;
  }

  let days = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];

  let formattedDay = days[day];
  return `${formattedDay} ${hours}:${minutes}`;
}

function showWeather(response) {
  console.log(response.data);

  let temp = Math.round(response.data.temperature.current);
  let city = response.data.city;

  let currentTemperature = document.querySelector(".current-temperature-value");
  currentTemperature.innerHTML = `${temp}`;

  let cityElement = document.querySelector("#current-city");
  cityElement.innerHTML = city;
}

function getWeather(city) {
  let apiKey = "c7o85b9t9db5f04fdbe341094a1feefd";
  let url = `https://api.shecodes.io/weather/v1/current?query=${city}&key=${apiKey}`;
  axios.get(url).then(showWeather);
}

function search(event) {
  event.preventDefault();
  let searchInput = document.querySelector("#search-input");
  let city = searchInput.value;
  getWeather(city);
}

let searchForm = document.querySelector("#search-form");
searchForm.addEventListener("submit", search);
