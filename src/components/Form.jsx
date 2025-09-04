import {useState} from "react";

const Form = ({getWeather}) => {
    const [city, setCity] = useState('');

    const getCity = e => {
        e.preventDefault();
        getWeather(city);
        setCity("");
    }

    const handleChange = e => {
        setCity(e.target.value);
    }

    return (
        <form onSubmit={getCity}>
            <input type={'text'} placeholder='City' value={city} onChange={handleChange}/>
            <button type='submit'>Get weather</button>
        </form>
    );
};


export default Form;
