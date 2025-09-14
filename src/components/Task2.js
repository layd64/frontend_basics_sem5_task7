import React from 'react';
import { Link } from 'react-router-dom';
import GoodsCard from './GoodsCard';
import './Task2.css';

const Task2 = () => {
    const products = [
        {
            id: 1,
            name: 'Яблуко',
            price: '15',
            image: '/GoodsCardIMG/apple.jpeg'
        },
        {
            id: 2,
            name: 'Груша',
            price: '20',
            image: '/GoodsCardIMG/pear.webp'
        },
        {
            id: 3,
            name: 'Виноград',
            price: '25',
            image: '/GoodsCardIMG/grapes.webp'
        },
        {
            id: 4,
            name: 'Персик',
            price: '18',
            image: '/GoodsCardIMG/peach.jpg'
        },
        {
            id: 5,
            name: 'Банан',
            price: '12',
            image: '/GoodsCardIMG/banana.webp'
        },
        {
            id: 6,
            name: 'Апельсин',
            price: '22',
            image: '/GoodsCardIMG/orange.webp'
        },
        {
            id: 7,
            name: 'Ананас',
            price: '50',
            image: '/GoodsCardIMG/pineapple.webp'
        },
        {
            id: 8,
            name: 'Абрикос',
            price: '11',
            image: '/GoodsCardIMG/abricot.webp'
        }
    ];

    return (
        <div className="task2-container">
            <div className="task2-header">
                <Link to="/" style={{ 
                    display: 'inline-block', 
                    padding: '8px 16px', 
                    backgroundColor: '#6c757d', 
                    color: 'white', 
                    textDecoration: 'none', 
                    borderRadius: '4px',
                    marginBottom: '20px'
                }}>
                    Повернутися до завдання 1
                </Link>
                <h1>Галерея товарів</h1>
            </div>
            
            <div className="products-grid">
                {products.map(product => (
                    <GoodsCard
                        key={product.id}
                        name={product.name}
                        price={product.price}
                        image={product.image}
                    />
                ))}
            </div>
        </div>
    );
};

export default Task2;
