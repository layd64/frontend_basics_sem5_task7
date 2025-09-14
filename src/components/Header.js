import React from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
    return (
        <div>
            <Link to="/task2" style={{ 
                display: 'inline-block', 
                padding: '8px 16px', 
                backgroundColor: '#007bff', 
                color: 'white', 
                textDecoration: 'none', 
                borderRadius: '4px',
                marginBottom: '20px'
            }}>
                Завдання 2
            </Link>
            <h2>Бураков Станіслав Миколайович</h2>
            <p>Дата народження: 20 червня 2006 року, м. Київ</p>
            <p>Освіта: Ліцей №8, м. Київ;</p>
            <p>НТУУ "КПІ", м. Київ</p>

            <h3>Мої хобі:</h3>
            <ul>
                <li>Програмування</li>
                <li>Комп'ютерні ігри</li>
                <li>Фотографія</li>
                <li>Подорожі</li>
            </ul>

            <h3>Мої улюблені фільми:</h3>
            <ol>
                <li>"Інтерстеллар", 2014</li>
                <li>"Початок", 2010</li>
                <li>"Втеча з Шоушенка", 1994</li>
            </ol>
        </div>
    );
};

export default Header;
