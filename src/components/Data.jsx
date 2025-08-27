import {useEffect, useState} from "react";


import { baseUrl } from "../utils/BaseUrl.jsx";

const Data = ({ city }) => {
    const [weather, setWeather] = useState();

    useEffect(() => {
             fetch(`${baseUrl}/weather?q=${city}&appid=7ebeb2385d14395bc8c8ab81400ecc99`)
            .then((res) => res.json())
            .then((data) => {
                setWeather(data);
            });
    }, );


    return (
        <div>
            <h2>{weather.weather}</h2>

        </div>
    );
};

export default Data;