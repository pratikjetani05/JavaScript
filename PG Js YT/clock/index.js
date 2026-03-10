const button = document.getElementById("btn");

function showTime(){
    const currentTime = new Date();
    const hours = currentTime.getHours();
    const minutes = currentTime.getMinutes();
    const seconds = currentTime.getSeconds();

    const timeElement = document.getElementById("time");
    timeElement.innerText = `${hours}:${minutes}:${seconds}`;
}
let interval  = setInterval(showTime, 1000);


button.addEventListener("click", () => {
    clearInterval(interval);
})
