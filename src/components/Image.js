import React from 'react';

const Image = ({ imageSize, onAddImage, onIncreaseSize, onDecreaseSize, onRemoveImage }) => {
    return (
        <div>
            <a href="https://www.google.com/maps/search/Prague%2C+Czech+Republic" target="_blank" rel="noopener noreferrer">
                <img 
                    src="/prague.avif" 
                    alt="Прага" 
                    width={imageSize} 
                    id="main-image"
                />
            </a>
            
            <div className="image-controls">
                <button onClick={onAddImage}>Додати</button>
                <button onClick={onIncreaseSize}>Збільшити</button>
                <button onClick={onDecreaseSize}>Зменшити</button>
                <button onClick={onRemoveImage}>Видалити</button>
            </div>
        </div>
    );
};

export default Image;
