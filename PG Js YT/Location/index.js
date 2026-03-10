const button = document.getElementById("btn");



button.addEventListener("click", async() => {
    const result = navigator.geolocation.getCurrentPosition((position) => {
        console.log(position);
        
    }, (error) => {
        console.log(error);
    })

    
    
})