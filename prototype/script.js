const WeatherForm = document.querySelector(".Wform");
const cityInput = document.querySelector("#cityIN");
const submitBtn = document.getElementById("Sbtn");
const card = document.querySelector(".card");
const tempC = document.getElementById("temp");
const WeatherStt = document.getElementById("Wstate");
const img = document.getElementById("img");
const cityName = document.getElementById("Cname");
const humidityC = document.getElementById("humidity");
const displayRR = document.getElementById("error");
const APIkey = 'a7cce32072f4ec7806ef1304cc98f7a7';

WeatherForm.addEventListener('submit', async e =>{

    e.preventDefault();

    const city = cityInput.value;

    if(city){
        try{
            const weatherData = await getWeatherData(city);
            displayWeatherInfo(weatherData);
        }
        catch(error){
            console.error(error);
            displayError(error);
        }
    }else{
        displayError("please enter a city");
    }

})

async function getWeatherData(city){
    const apiURL = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${APIkey}`

    const response = await fetch(apiURL);

    if(!response.ok){
        console.error(error);
        displayError("City name is invalid");
    }
    
    return await response.json();
}

function displayWeatherInfo(data){
    
    const {name: city,
            main: {temp, humidity},
            weather: [{description, id}]
    } = data;


    tempC.textContent = `${(temp - 273.15).toFixed(1)}°C`;
    cityName.textContent = city;
    WeatherStt.textContent = description;
    humidityC.textContent = `humidity: ${humidity}%`;
    img.src = getWeatherimg(id);
    document.body.style.backgroundImage = `url('${getBackgroundImg(id)}')`;
    document.body.style.backgroundSize = 'cover';      
    document.body.style.backgroundPosition = 'center';  
    document.body.style.backgroundRepeat = 'no-repeat'; 





}

function getWeatherimg(weatherId){

    switch(true){
        case(weatherId >= 200 && weatherId < 300):
            return '/prototype/assets/thunderEM.png';
        case(weatherId >= 300 && weatherId < 400):
            return '/prototype/assets/rainyEM.png';
        case(weatherId >= 500 && weatherId < 600):
            return '/prototype/assets/rainyEM.png';
        case(weatherId >= 600 && weatherId < 700):
            return '/prototype/assets/snowyEM.png';
        case(weatherId >= 700 && weatherId < 800):
            return '/prototype/assets/WindyEM.png';
        case(weatherId === 800):
            return '/prototype/assets/sunnyEM.png';
        case(weatherId >= 801 && weatherId < 810):
            return '/prototype/assets/cloudyEM.png';
        default:
            return '/prototype/assets/void.png';
    }

}

function getBackgroundImg(weatherId){

    switch(true){
        case(weatherId >= 200 && weatherId < 300):
            return '/prototype/assets/thunderGIF.gif';
        case(weatherId >= 300 && weatherId < 400):
            return '/prototype/assets/rainyGIF.gif';
        case(weatherId >= 500 && weatherId < 600):
            return '/prototype/assets/rainyGIF.gif';
        case(weatherId >= 600 && weatherId < 700):
            return '/prototype/assets/snowyGIF.gif';
        case(weatherId >= 700 && weatherId < 800):
            return '/prototype/assets/mistyGIF.gif';
        case(weatherId === 800):
            return '/prototype/assets/sunnyGIF.gif';
        case(weatherId >= 801 && weatherId < 810):
            return '/prototype/assets/cloudyGIF.gif';
        default:
            return '/prototype/assets/Rotating_earth_animated.gif';
    }


}

function displayError(message){
    displayRR.textContent = message;
}

cityInput.addEventListener("input", ()=>{
    displayRR.textContent = "";
})