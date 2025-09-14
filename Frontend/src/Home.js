import React from 'react';
import backgroundImage from './images/background.jpg';
import airplaneImage from './images/airplane.png';
import './Home.css';

export const Home = () => {
  return (
    <div className="min-h-screen flex flex-col justify-between" style={{ backgroundImage: `url(${backgroundImage})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
      <div className="flex-grow flex flex-col items-center justify-center">
        <h1 className="text-4xl font-bold mb-8">Welcome to Flight Price Predictor</h1>
        <p className="text-lg font-bold max-w-xl text-center mb-12">Predict flight prices with accuracy and ease. Plan your journey smarter!</p>
        <img src={airplaneImage} alt="Airplane" className="w-32 animate-move-up-down" />
        <p className="text-lg font-bold max-w-xl text-center mt-12">Flight Predictor utilizes the Random Forest Regressor algorithm to predict flight prices. This algorithm is known for its accuracy and robustness in predicting numerical values based on multiple input features.</p>
      </div>
    </div>
  );
};
