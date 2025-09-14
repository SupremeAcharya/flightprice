import React, { useState, useEffect } from "react";
import backgroundImage from "./images/aeroplane.png";
import axios from "axios";

const FlightSearchForm = () => {
  const [formData, setFormData] = useState({
    departureDate: "",
    arrivalDate: "",
    source: "",
    destination: "",
    stoppage: "",
    airline: "",
  });

  
  const [shift, setShift] = useState('');

  const [flightPrice, setFlightPrice] = useState(null);
  const sources = ["Delhi", "Mumbai", "Kolkata", "Chennai", "Banglore"];
  const destinations = [
    "Cochin",
    "Banglore",
    "Hyderabad",
    "New Delhi",
    "Kolkata",
    "Delhi",
  ];
  const stoppage = [1, 2, 3, 4, 5];
  const airlines = [
    "Jet Airways",
    "IndiGo",
    "Air India",
    "Multiple carriers",
    "SpiceJet",
    "Vistara",
    "Air Asia",
    "GoAir",
    "Multiple carriers Premium economy",
    "Jet Airways Business",
    "Vistara Premium economy",
  ];
  
  const shifts = {
    morning: '06:30',
    afternoon: '12:30',
    evening: '18:30',
    night: '22:30',
  };

  const averageFlightDurations = {
    "Banglore-Delhi": 170.00,
    "Delhi-Cochin": 195.00,
    "Kolkata-Banglore": 160.00,
    "Banglore-Kolkata": 160.00,
    "Mumbai-Hyderabad": 90.00,
    "Mumbai-Delhi": 130.00,
    "Delhi-Kolkata": 130.00,
    "Delhi-Chennai": 150.60,
    "Delhi-Banglore": 170.00,
    "Mumbai-Kolkata": 155.00,
    "Mumbai-Chennai": 88.54,
    "Mumbai-Cochin": 120.00,
    "Mumbai-Banglore": 105.00,
    "Chennai-Kolkata": 135.00,
    "Kolkata-Hyderabad": 130.00,
    "Kolkata-Delhi": 130.00,
    "Chennai-Banglore": 130.00,
    "Chennai-Cochin": 130.00,
    "Banglore-Cochin": 70.00,
    "Banglore-Hyderabad": 75.00,
    "Cochin-Hyderabad": 67.71,
    "Delhi-Hyderabad": 135.00,
    "Kolkata-Cochin": 280.00,
    "Chennai-Hyderabad": 75.00,
    "Chennai-Delhi": 170.00,
    "Delhi-New Delhi": 10.00,
    "Mumbai-New Delhi": 130.00,
    "Kolkata-New Delhi": 130.00,
    "Chhenai-New Delhi": 170.00,
    "Banglore-New Delhi": 170.00
  };

  const addMinutesToDate = (date, minutes) => {
    return new Date(date.getTime() + minutes * 60000);
  };

useEffect(() => {
  if (shift && formData.departureDate) {
    const date = new Date(formData.departureDate);
    const [hours, minutes] = shifts[shift].split(':');
    date.setHours(hours, minutes, 0);

    // Format date to yyyy-MM-dd
    const newDepartureDate = date.toISOString().split('T')[0];

    if (newDepartureDate !== formData.departureDate) {
      setFormData(currentFormData => ({
        ...currentFormData,
        departureDate: newDepartureDate
      }));
    }
  }
}, [shift, formData.departureDate, shifts]);


  useEffect(() => {
    if (formData.departureDate && formData.source && formData.destination) {
      const key = `${formData.source}-${formData.destination}`;
      const averageDuration = averageFlightDurations[key];
      if (averageDuration) {
        const departureDate = new Date(formData.departureDate);
        const arrivalDate = addMinutesToDate(departureDate, averageDuration);
        const arrivalDateString = arrivalDate.toISOString().substring(0, 16);

        setFormData((currentFormData) => ({
          ...currentFormData,
          arrivalDate: arrivalDateString,
        }));
      }
    }
  }, [formData.departureDate, formData.source, formData.destination]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleShiftChange = (e) => {
    setShift(e.target.value);
  };

  // Filtered destinations based on selected source
  const filteredDestinations = destinations.filter(
    (destination) => destination !== formData.source
  );
  // Filtered sources based on selected destination
  const filteredSources = sources.filter(
    (source) => source !== formData.destination
  );
    const formatDateTime = (date) => {
    const year = date.getFullYear();
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const day = date.getDate().toString().padStart(2, '0');
    const hours = date.getHours().toString().padStart(2, '0');
    const minutes = date.getMinutes().toString().padStart(2, '0');
    return `${year}-${month}-${day}T${hours}:${minutes}`;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    const departureDateTime = new Date(formData.departureDate);
    const formattedDepartureDate = formatDateTime(departureDateTime);
    try {
      const response = await axios.post("http://localhost:5000/predict", {
        departure_time: formattedDepartureDate,
        arrival_time: formData.arrivalDate,
        total_stops: formData.stoppage,
        airline: formData.airline,
        source: formData.source,
        destination: formData.destination,
      });
      setFlightPrice(response.data.flight_price);
    } catch (error) {
      console.error("Error fetching flight price:", error);
    }
  };

  return (
    <div
      className="flex justify-center items-center h-screen bg-gradient-to-b from-blue-400 to-blue-600"
      style={{
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="bg-white bg-opacity-70 p-8 rounded-xl shadow-2xl w-full max-w-4xl">
        <h2 className="text-4xl font-bold text-center text-gray-800 mb-8">
          Flight Price Checker
        </h2>
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-2 gap-6 mb-6">
            <div className="bg-gray-100 p-4 rounded-lg shadow">
              <label
                className="block text-gray-700 text-sm font-bold mb-2"
                htmlFor="departureDate"
              >
                Departure Date
              </label>
              <input
                type="date"
                name="departureDate"
                id="departureDate"
                required
                value={formData.departureDate}
                onChange={handleChange}
                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring focus:border-blue-300"
              />
            </div>
            <div className="bg-gray-100 p-4 rounded-lg shadow">
              <label
                className="block text-gray-700 text-sm font-bold mb-2"
                htmlFor="shift"
              >
                Shift
              </label>
              <select
                name="shift"
                id="shift"
                value={shift}
                onChange={handleShiftChange}
                className="shadow border rounded-full w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring focus:border-blue-300"
              >
                <option value="">Select Shift</option>
                {Object.keys(shifts).map((key, index) => (
                  <option key={index} value={key}>
                    {key.charAt(0).toUpperCase() + key.slice(1)}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-6 mb-6">
            <div className="bg-gray-100 p-4 rounded-lg shadow">
              <label
                className="block text-gray-700 text-sm font-bold mb-2"
                htmlFor="source"
              >
                Source
              </label>
              <select
                name="source"
                id="source"
                required
                value={formData.source}
                onChange={handleChange}
                className="shadow border rounded-full w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring focus:border-blue-300"
              >
                <option value="">Select Source</option>
                {filteredSources.map((source, index) => (
                  <option key={index} value={source}>
                    {source}
                  </option>
                ))}
              </select>
            </div>
            <div className="bg-gray-100 p-4 rounded-lg shadow">
              <label
                className="block text-gray-700 text-sm font-bold mb-2"
                htmlFor="destination"
              >
                Destination
              </label>
              <select
                name="destination"
                id="destination"
                required
                value={formData.destination}
                onChange={handleChange}
                className="shadow border rounded-full w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring focus:border-blue-300"
              >
                <option value="">Select Destination</option>
                {filteredDestinations.map((destination, index) => (
                  <option key={index} value={destination}>
                    {destination}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-6 mb-6">
            <div className="bg-gray-100 p-4 rounded-lg shadow">
              <label
                className="block text-gray-700 text-sm font-bold mb-2"
                htmlFor="stoppage"
              >
                Stoppage
              </label>
              <select
                name="stoppage"
                id="stoppage"
                value={formData.stoppage}
                onChange={handleChange}
                required
                className="shadow border rounded-full w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring focus:border-blue-300"
              >
                <option value="">Select Stoppage</option>
                {stoppage.map((stoppage, index) => (
                  <option key={index} value={stoppage}>
                    {stoppage}
                  </option>
                ))}
              </select>
            </div>
            <div className="bg-gray-100 p-4 rounded-lg shadow">
              <label
                className="block text-gray-700 text-sm font-bold mb-2"
                htmlFor="airline"
              >
                Airline
              </label>
              <select
                name="airline"
                id="airline"
                value={formData.airline}
                required
                onChange={handleChange}
                className="shadow border rounded-full w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:ring focus:border-blue-300"
              >
                <option value="">Select Airline</option>
                {airlines.map((airline, index) => (
                  <option key={index} value={airline}>
                    {airline}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className="flex justify-center mt-6">    
            <button
              type="submit"
              className="w-full inline-block px-6 py-3 bg-blue-600 text-white font-medium text-lg leading-tight uppercase rounded-lg shadow-md hover:bg-blue-700 focus:bg-blue-700 active:bg-blue-800 transition duration-150 ease-in-out"
            >
              Check Prices
            </button>
          </div>
        </form>
        {flightPrice !== null && (
          <div className="mt-6 text-center">
            <div className="inline-block p-4 bg-white rounded-lg shadow-xl">
              <p className="text-2xl font-bold text-gray-800">
                Flight Price:
                <span className="text-green-500">{` Rs. ${ flightPrice}`}</span>
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default FlightSearchForm;
