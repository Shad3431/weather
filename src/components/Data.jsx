import React, {useState} from 'react';
import {api_key, base_url} from "../utils/constants.js";
import Form from "./Form.jsx";
import Weather from "./Weather.jsx";

const Data = () => {
    const [weatherInfo, setWeatherInfo] = useState({});

    const getWeather = async city => {
        try {
            const response = await fetch(`${base_url}?q=${city}&appid=${api_key}&units=metric`);
            const data = await response.json();
            setWeatherInfo({
                city: data.name,
                temp: data.main.temp,
                pressure: data.main.pressure
            })
        } catch (e) {
            console.log(e.message);
        }
    }

    return (
        <div>
            <Form getWeather={getWeather}/>
            <Weather weather={weatherInfo}/>
        </div>
    );
};


export default Data;