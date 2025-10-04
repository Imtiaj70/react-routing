import React from 'react';
import { Link } from 'react-router';

const PlantCard = ({ plant }) => {
    const {name, image, category, price, id} = plant
    console.log(plant)
    return (

        <div className="card bg-base-100 w-96 shadow-sm">
            <figure className='h-48 oberflow-hidden'>
                <img className='w-full h-full object-cover'
                    src={image}
                    alt="" />
            </figure>
            <div className="card-body">
                <h2 className="card-title">{name}</h2>
                <p>category: {category}</p>
                <p>price: {price}$</p>
                <div className="card-actions justify-end">
                    <Link to='/plantdetails' className="btn btn-primary">View Detais</Link>
                </div>
            </div>
        </div>
    );
};

export default PlantCard;