import React from 'react';
import './GoodsCard.css';

const GoodsCard = ({ image, name, price }) => {
    return (
        <div className="goods-card">
            <div className="goods-image">
                <img src={image} alt={name} />
            </div>
            <div className="goods-name">{name}</div>
            <div className="goods-price">Ціна: {price} грн</div>
        </div>
    );
};

export default GoodsCard;
