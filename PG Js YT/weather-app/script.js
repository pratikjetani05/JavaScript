const button = document.getElementById("btn");
const city = document.getElementById("city");

const cityName = document.getElementById("city-name");
const cityTime = document.getElementById("city-time");
const cityTemp = document.getElementById("city-temp");

async function getData(cityName) {
  const promise = await fetch(
    `http://api.weatherapi.com/v1/current.json?key=aa74e82807dd42da9cb44243251907&q=${cityName}&aqi=yes`
  );
  return await promise.json();
}
button.addEventListener("click", async () => {
  const value = city.value;
  const result  = await getData(value);
  console.log(result);
  cityName.innerHTML = `${result.location.name} , ${result.location.region} - ${result.location.country}`;
  cityTime.innerHTML = `${result.location.localtime}`;
  cityTemp.innerHTML = `${result.current.temp_c}`;
});
