const locate = document.querySelector('.locate');

const apiKey = `89498b4409885feff9d0d33cade61854`;

locate.addEventListener('click', () =>  {
    const locationP = document.getElementById('location').value.trim();

    if (locationP === "") {
        alert("Please Enter Your Location");
        return;
    }



    getData(locationP);
});

function checkEnter(event) {
    const locationP = document.getElementById('location').value.trim();

    if (event.key === "Enter") {
        getData(locationP);
    }
}

async function getData(locationP) {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${locationP}&appid=${apiKey}&units=metric`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        if (response.status === 404) {
            alert("Please Input A Valid Location");
            
        }
        document.querySelector('.tempDetail').textContent = data.main.temp + "°C";
        document.querySelector('.detail').textContent = data.weather[0].description.toUpperCase();
        let see = document.querySelector('.see');
        see.style.display = "block"
        document.querySelector('.locationInput').textContent = data.name;
        
        


    } catch (error) {
        console.error(error);
    }
}

