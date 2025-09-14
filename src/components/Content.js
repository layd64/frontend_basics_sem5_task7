import React, { Component } from 'react';
import Image from './Image';

class Content extends Component {
    constructor(props) {
        super(props);
        this.state = {
            favoriteCityClicked: false,
            pragueDescriptionClicked: false,
            originalImageSize: 600, // Розмір оригінального зображення (не змінюється)
            copyImageSize: 600,     // Розмір копій зображень (змінюється кнопками)
            imageCopies: []
        };
    }

    // Обробник кліку для елемента з getElementById (10-й елемент - h3 з id="favorite-city")
    handleFavoriteCityClick = () => {
        this.setState(prevState => ({
            favoriteCityClicked: !prevState.favoriteCityClicked
        }));
    }

    // Обробник кліку для елемента з querySelector (11-й елемент - p з id="prague-description")
    handlePragueDescriptionClick = () => {
        this.setState(prevState => ({
            pragueDescriptionClicked: !prevState.pragueDescriptionClicked
        }));
    }

    handleAddImage = () => {
        const newCopy = {
            id: Date.now(),
            size: this.state.copyImageSize
        };
        this.setState(prevState => ({
            imageCopies: [...prevState.imageCopies, newCopy]
        }));
    }

    handleIncreaseSize = () => {
        this.setState(prevState => ({
            copyImageSize: prevState.copyImageSize + 50
        }));
    }

    handleDecreaseSize = () => {
        if (this.state.copyImageSize > 100) {
            this.setState(prevState => ({
                copyImageSize: prevState.copyImageSize - 50
            }));
        }
    }

    handleRemoveImage = () => {
        this.setState(prevState => ({
            imageCopies: prevState.imageCopies.slice(0, -1)
        }));
    }

    render() {
        const { favoriteCityClicked, pragueDescriptionClicked, originalImageSize, copyImageSize, imageCopies } = this.state;

        return (
            <div>
                <h3 
                    id="favorite-city"
                    className={favoriteCityClicked ? 'clicked' : ''}
                    onClick={this.handleFavoriteCityClick}
                    style={{ cursor: 'pointer', padding: '10px' }}
                >
                    Улюблене місто
                </h3>
                
                <p 
                    id="prague-description"
                    className={pragueDescriptionClicked ? 'clicked' : ''}
                    onClick={this.handlePragueDescriptionClick}
                    style={{ cursor: 'pointer', padding: '10px' }}
                >
                    Моє улюблене місто – Прага. Це столиця Чехії, відома своєю архітектурою, історією та атмосферою. 
                    Особливо вражають Карлів міст та Празький град. Тут гармонійно поєднуються старовинні будівлі та сучасність.
                </p>

                <Image 
                    imageSize={originalImageSize}
                    onAddImage={this.handleAddImage}
                    onIncreaseSize={this.handleIncreaseSize}
                    onDecreaseSize={this.handleDecreaseSize}
                    onRemoveImage={this.handleRemoveImage}
                />

                {/* Відображення копій зображень */}
                <div>
                    {imageCopies.map(copy => (
                        <div key={copy.id} className="image-copy" style={{ margin: '10px', display: 'inline-block' }}>
                            <img 
                                src="/prague.avif" 
                                alt="Прага" 
                                width={copyImageSize}
                            />
                        </div>
                    ))}
                </div>
            </div>
        );
    }
}

export default Content;
