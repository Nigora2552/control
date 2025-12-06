import React from 'react';
interface Props{
    name: string;
    price: number;
    count: number;
    remove: React.MouseEventHandler;
}

const OrderList:React.FC<Props> = ({name,price,count,remove}) => {
    return (
        <div className='d-flex align-items-center justify-content-between'>
            <h1>{name}</h1>
            <div>
                <span className='me-3'>x {count}</span>
                <span className='mx-3'>{price} KGS</span>
                <button onClick={remove} type='button' className='border-0 bg-white fw-bold'>X</button>
            </div>
        </div>
    );
};

export default OrderList;