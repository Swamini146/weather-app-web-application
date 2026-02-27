async function getWeather() {

  const city = document.getElementById("city").value.trim();
  const apiKey = "639634aadc56699f687e266f6d1c43a0";

  if (city === "") {
    alert("Enter city name");
    return;
  }

  const url = https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey};

  try {
    const response = await fetch(url);
    const data = await response.json();

    console.log(data); // 👈 important for testing

    if (data.cod != 200) {
      alert("City not found or API not active");
      return;
    }

    document.getElementById("temp").innerText =
      "🌡 Temperature: " + data.main.temp + "°C";

    document.getElementById("desc").innerText =
      "🌥 Condition: " + data.weather[0].description;

    document.getElementById("humidity").innerText =
      "💧 Humidity: " + data.main.humidity + "%";

    document.getElementById("wind").innerText =
      "💨 Wind Speed: " + data.wind.speed + " km/h";

  } catch (error) {
    alert("API error");
    console.log(error);
  }
}