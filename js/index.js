// Function to fetch weather data from the API
async function search(location) {
    try {
        let response = await fetch(`https://api.weatherapi.com/v1/forecast.json?key=7d77b96c972b4d119a3151101212704&q=${location}&days=3`);
        if (response.ok && response.status !== 400) {
            let data = await response.json();
            displayCurrent(data.location, data.current);
            displayAnother(data.forecast.forecastday);
        } else {
            console.error('Failed to fetch weather data or city not found.');
        }
    } catch (error) {
        console.error('Error fetching data:', error);
    }
}

//  Debouncing for search input ---
let searchTimeout;
document.getElementById("search").addEventListener("keyup", event => {
    clearTimeout(searchTimeout);
    
    searchTimeout = setTimeout(() => {
        
        if (event.target.value.length > 2) {
            search(event.target.value);
        } else if (event.target.value.length === 0) {
            
            search("cairo");
        }
    }, 500); 
});

// Initial load
search("cairo");

const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];


let todayWeatherHTML = '';

// Function to display today's weather
function displayCurrent(location, current) {
    if (current) {
        const date = new Date(current.last_updated.replace(" ", "T"));
        todayWeatherHTML = `
            <div class="col-lg-4">
                <div class="forecast forecast-today rounded-start-3">
                    <div class="forecast-header d-flex justify-content-between p-2">
                        <div class="day">${days[date.getDay()]}</div>
                        <div class="date">${date.getDate()} ${monthNames[date.getMonth()]}</div>
                    </div>
                    <div class="forecast-content text-start p-4 flex-grow-1">
                        <div class="location">${location.name}</div>
                        <div class="degree my-4 d-flex align-items-center justify-content-between">
                            <div class="num text-white display-1 fw-bold">${current.temp_c}<sup>o</sup>C</div>
                            <div class="forecast-icon">
                                <img src="https:${current.condition.icon}" alt="Weather icon" width=90>
                            </div>
                        </div>
                        <div class="custom">${current.condition.text}</div>
                        <div class="forecast-info mt-4">
                            <span><img src="images/icon-umberella.png" alt="humidity icon"> ${current.humidity}%</span>
                            <span><img src="images/icon-wind.png" alt="wind icon"> ${current.wind_kph} km/h</span>
                            <span><img src="images/icon-compass.png" alt="compass icon"> ${current.wind_dir}</span>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }
}

// Function to display the next two days' weather
function displayAnother(forecastday) {
    let forecastHTML = "";
    for (let i = 1; i < forecastday.length; i++) {
        const date = new Date(forecastday[i].date.replace(" ", "T"));
        const roundingClass = (i === forecastday.length - 1) ? "rounded-end-3" : "";
        forecastHTML += `
            <div class="col-lg-4">
                <div class="forecast ${roundingClass}">
                    <div class="forecast-header text-center">
                        <div class="day">${days[date.getDay()]}</div>
                    </div>
                    <div class="forecast-content p-4 flex-grow-1 text-center">
                        <div class="forecast-icon mb-4">
                            <img src="https:${forecastday[i].day.condition.icon}" alt="Weather icon" width=48>
                        </div>
                        <div class="degree fs-4 fw-bold text-white">${forecastday[i].day.maxtemp_c}<sup>o</sup>C</div>
                        <small class="d-block mb-3">${forecastday[i].day.mintemp_c}<sup>o</sup></small>
                        <div class="custom">${forecastday[i].day.condition.text}</div>
                    </div>
                </div>
            </div>
        `;
    }
    document.getElementById("forecast").innerHTML = todayWeatherHTML + forecastHTML;
}