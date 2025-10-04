// import React from 'react';
// import { useEffect, useState } from "react";
import { useLoaderData } from "react-router";
import PlantCard from "./PlantCard";
// import Footer from "./Footer";
// import Navber from "./Navber";

const Home = () => {
    // const [plants, setPlants] = useState([])
    // useEffect(() => {
    //     fetch('https://openapi.programming-hero.com/api/plants')
    //         .then(res => res.json())
    //         .then(data => setPlants(data?.plants))

    // }, [])
    // console.log(plants);
    const {plants} = useLoaderData()
    
    
    

    return (
        <div>

            {/* <main className="min-h-[calc(100vh-285px)]"> */}
                
                <div className="grid grid-cols-3 gap-12 py-8 px-12">
                    {plants.map(plant => (
                    <PlantCard key={plant?.id} plant={plant} />
                ))}
                </div>
                
            {/* </main> */}

        </div>
    );
};

export default Home;