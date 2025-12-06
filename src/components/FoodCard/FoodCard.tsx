import React from 'react';
import './FoodCard.css';

 interface Props {
     name: string;
     image: string;
     price: number;
     addFood: React.MouseEventHandler;
     addCard: React.MouseEventHandler
 }

const FoodCard:React.FC<Props> = ({name,image,price,addFood,addCard}) => {

    return (
        <div onClick={addFood} className="card mt-2 me-2 " >
            <div className="row g-0 ">
                <div className="col-md-4">
                    <img src={image} className="img-fluid rounded-start" alt={name}/>
                </div>
                <div className="col-md-8">
                    <div className="card-body">
                        <h5 onClick={addCard} className="card-title">{name}</h5>
                        <p className="card-text">Price: {price} KGS</p>

                    </div>
                </div>
            </div>
        </div>
    );
};

export default FoodCard;