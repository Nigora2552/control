import './App.css'
import {useState} from "react";
import type {IFood, NewFood} from "./typs";
import {nanoid} from "nanoid";
import FoodCard from "./components/FoodCard/FoodCard.tsx";
import OrderList from "./components/OrderList/OrderList.tsx";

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

    const [orderFoods, setOrderFoods] = useState<NewFood[]>([]);


    const addFoodsToOrder = (id: string) => {
        const product = foods.find(food => food.id === id);
        if (product) {
            setOrderFoods(prevState => [...prevState, product]);
        }
    }


    const removeFood = (id: string) => {
        setOrderFoods(orderFoods.filter(food => food.id !== id))
    };
    const addFoods = (id: string) => {
        setOrderFoods(foods.map(food => {
            if (food.id === id) {
                return {
                    ...food,
                    count: food.count + 1,
                }
            }
            return food;
        }))
    };


    const totalPrice = orderFoods.reduce((acc, food) => {
        acc += food.price * food.count
        return acc;
    }, 0)

    return (
        <div className='d-flex'>
            <div className='border border-black p-5 w-50'><h2>Order Details</h2>
                {orderFoods.length > 0 ? <>
                    {orderFoods.map(food => (
                        <>
                            <div>
                                <OrderList
                                    key={`${food.name}${food.id}`}
                                    name={food.name}
                                    count={food.count}
                                    price={food.price}
                                    remove={() => removeFood(food.id)}
                                />
                            </div>
                            <p className='fw-bold'>Total Price: {totalPrice} KGS</p>
                        </>

                    ))}
                </> : <div className='fw-bold'>
                    <p>Order is empty</p>
                    <p>Please add some items</p>
                </div>
                }

            </div>
            <div className='border border-black p-5 w-50'><h3>Add items</h3>
                <div className='d-flex flex-wrap'>
                    {foods.map(food => {
                        return (
                            <FoodCard
                                addCard={() => addFoodsToOrder(food.id)}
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
