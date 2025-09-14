    import React from 'react';

    const AboutUs = () => {
    return (
        <div className="min-h-screen flex flex-col justify-center items-center bg-gray-100">
        <h1 className="text-4xl font-bold mb-8">Meet the Team</h1>
        <div className="flex flex-col space-y-8">
            <div className="bg-white rounded-lg shadow-md p-8 max-w-lg">
            <h2 className="text-2xl font-bold mb-4">Manish Pangeni Upadhaya</h2> 
            <p className="text-lg text-gray-700 mb-4">I am from Lumbini Engineering College and studying in 6th sem. I just want to be a frontend developer.</p>
            <p className="text-lg text-gray-700">Manish feels honored to have been part of the team that developed this incredible flight prediction app.</p>
            </div>

            <div className="bg-white rounded-lg shadow-md p-8 max-w-lg">
            <h2 className="text-2xl font-bold mb-4">Suraj Kumar Gupta</h2>
            <p className="text-lg text-gray-700 mb-4">His expertise in implementing predictive algorithms was instrumental in creating accurate flight price predictions.</p>
            <p className="text-lg text-gray-700">Suraj feels privileged to have collaborated with such talented individuals on this project.</p>
            </div>

            <div className="bg-white rounded-lg shadow-md p-8 max-w-lg">
            <h2 className="text-2xl font-bold mb-4">Kabita Adhikari</h2>
            <p className="text-lg text-gray-700 mb-4">Kabita is a dedicated frontend developer known for her attention to detail and creative design solutions. She played a key role in crafting the beautiful and intuitive user interface of the flight prediction app.</p>
            <p className="text-lg text-gray-700">Ayush considers it an honor to have worked alongside such talented teammates to bring this project to life.</p>
            </div>

            <div className="bg-white rounded-lg shadow-md p-8 max-w-lg">
            <h2 className="text-2xl font-bold mb-4">Shambu Thapa</h2>
            <p className="text-lg text-gray-700 mb-4">Shambu is a dedicated backend developer known for his attention to detail and creative design solutions.</p>
            <p className="text-lg text-gray-700">Shambu considers it an honor to have worked alongside such talented teammates to bring this project to life.</p>
            </div>
  
        </div>
        </div>
    );
    };

    export default AboutUs;
