import React, { useState } from 'react'

import TextField from '@mui/material/TextField';  //from material ui
import Button from '@mui/material/Button';

import './Searchbox.css';
const Searchbox = () => {

    const api_url = "https://api.openweathermap.org/data/2.5/weather";
    const api_key = "e5d9b35d9a6bfc8ca8af32f8c7c9ff85"
    const [city,setCity] = useState("");

    let getWeatherInfo = async () => {
        let response = await fetch(`${api_url}?q=${city}&appid=${api_key}&units=metric`);
        let jsonResponse = await response.json();
        console.log(jsonResponse);
        let result = {
            temp : jsonResponse.main.temp,
            tempmin : jsonResponse.main.temp_min,
            tempmax : jsonResponse.main.temp_max,
            humidity : jsonResponse.main.humidity,
            feelslike : jsonResponse.main.feels_like,
            weather : jsonResponse.weather[0].description,
        };
        console.log(result);
        };
    


    let handleChange=(evt)=>{
        setCity(evt.target.value);
    }

    let handleSubmit=(evt)=>{
        evt.preventDefault();
        console.log(city);
        setCity("");
        getWeatherInfo();
       
    }

    return (
        <div className='searchbox'>
            <h3>Search for the weather</h3>
            <form onSubmit={handleSubmit}>
                {/* from material ui .........& use required for ...if we click on button to send without enter any value on text field the gives plese enter*/ } 
                <TextField id="city" label="city name" variant="outlined" required  value={city} onChange={handleChange}/>  
                <br></br>
                <br></br>
                <Button variant="contained" type='submit'>Send</Button>
            </form>
        </div>
    )
}

export default Searchbox