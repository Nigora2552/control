import './App.css'
import {useState} from "react";
import type {IFood} from "./typs";
import {nanoid} from "nanoid";
import FoodCard from "./components/FoodCard/FoodCard.tsx";

const App = () => {
    const [foods, setFoods] = useState<IFood[]>([
        {
            id: nanoid(),
            name: 'Hamburger',
            price: 80,
            count: 0,
            image: 'https://cdn-icons-png.flaticon.com/512/45/45332.png'
        },
        {
            id: nanoid(),
            name: 'Cheeseburger',
            price: 90,
            count: 0,
            image: 'https://cdn-icons-png.flaticon.com/512/45/45332.png'
        },
        {
            id: nanoid(),
            name: 'Fries',
            price: 45,
            count: 0,
            image: 'https://cdn-icons-png.flaticon.com/512/45/45332.png'
        },
        {
            id: nanoid(),
            name: 'Coffee',
            price: 70,
            count: 0,
            image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTvMWJI_qzZA-9-iu9wW9h1ec_4fADz77lvrg&s'
        },
        {
            id: nanoid(),
            name: 'Tea',
            price: 50,
            count: 0,
            image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTvMWJI_qzZA-9-iu9wW9h1ec_4fADz77lvrg&s'
        },
        {
            id: nanoid(),
            name: 'Cola',
            price: 40,
            count: 0,
            image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTvMWJI_qzZA-9-iu9wW9h1ec_4fADz77lvrg&s'
        },
    ]);



    const addFoods = (id: string) => {
        setFoods(foods.map(food => {
            if(food.id === id){
                return {
                    ...food,
                    count: food.count + 1,
                }
            }
            return food;
        }))
    };

    // const removeFood = (id:string) => {
    //     setFoods(foods.filter(food => food.id !== id))}
    //
    // console.log(foods);



    return (
        <div className='d-flex'>
            <div className='border border-black p-5 w-50'><h2>Order Details</h2>

            </div>
            <div className='border border-black p-5 w-50'><h3>Add items</h3>
                <div className='d-flex flex-wrap'>
                {foods.map(food => {
                    return (
                        <FoodCard
                            addFood={() => addFoods(food.id)}
                            key={food.id}
                            name={food.name}
                            price={food.price}
                            image={food.image}/>
                    )
                })}
                </div>
            </div>
        </div>
    )
};

export default App
