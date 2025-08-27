import React, {useState} from "react";

const Info = () => {
    const [city, setCity] = useState("");
    return (
        <div>
            <h1>Weather App</h1>
            <p>Enter your city:</p>
            <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="Please enter your city"
            />
        </div>

    );
};

export default Info;