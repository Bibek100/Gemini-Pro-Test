import React from 'react';
import './CategoryBar.css';

const categories = [
    { label: 'Amazing pools', icon: 'https://a0.muscache.com/pictures/3fb523a0-b622-4368-8142-b5e03df75491.jpg' },
    { label: 'Cabins', icon: 'https://a0.muscache.com/pictures/732edad8-3ae0-49a8-a451-29a8010dcc0c.jpg' },
    { label: 'Beachfront', icon: 'https://a0.muscache.com/pictures/bcd1adc0-5cee-4d7a-85ec-f6730b0f8d0c.jpg' },
    { label: 'OMG!', icon: 'https://a0.muscache.com/pictures/c5a4f6fc-c92c-4ae8-87dd-57f1ff1b89a6.jpg' },
    { label: 'Trending', icon: 'https://a0.muscache.com/pictures/3726d94b-534a-42b8-bca0-a0304d912260.jpg' },
    { label: 'Mansions', icon: 'https://a0.muscache.com/pictures/78ba8486-6ba6-4a43-a56d-f556189193da.jpg' },
    { label: 'Islands', icon: 'https://a0.muscache.com/pictures/8e507f16-7b43-4722-80be-25bbc75f3396.jpg' },
    { label: 'Camping', icon: 'https://a0.muscache.com/pictures/ca25c7f3-0d1f-432b-9efa-b9f5dc6d8770.jpg' },
    { label: 'Tiny homes', icon: 'https://a0.muscache.com/pictures/35919456-df89-4024-ad50-5ceb7a47079d.jpg' },
    { label: 'Design', icon: 'https://a0.muscache.com/pictures/50861fca-582c-4bcc-89d3-857fb7ca6528.jpg' },
    { label: 'Arctic', icon: 'https://a0.muscache.com/pictures/8b44f770-7156-4c7b-b4a0-d4021c13874c.jpg' },
    { label: 'Lakefront', icon: 'https://a0.muscache.com/pictures/677a0580-7eb2-4492-a29d-9ccf14ece631.jpg' },
];

const CategoryBar = () => {
    return (
        <div className="category-bar">
            <div className="container">
                <div className="categories-wrapper">
                    {categories.map((cat, index) => (
                        <div key={index} className={`category-item ${index === 0 ? 'active' : ''}`}>
                            <img src={cat.icon} alt={cat.label} className="category-icon" />
                            <span className="category-label">{cat.label}</span>
                        </div>
                    ))}
                </div>
                <div className="filter-button">
                    <svg viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg" style={{ display: 'block', height: '14px', width: '14px', fill: 'currentColor' }} aria-hidden="true" role="presentation" focusable="false"><path d="M5 8c1.306 0 2.418.835 2.83 2H14v2H7.829A3.001 3.001 0 1 1 5 8zm0 2a1 1 0 1 0 0 2 1 1 0 0 0 0-2zm6-8a3 3 0 1 1-2.829 4H2V4h6.17A3.001 3.001 0 0 1 11 2zm0 2a1 1 0 1 0 0 2 1 1 0 0 0 0-2z"></path></svg>
                    <span>Filters</span>
                </div>
            </div>
        </div>
    );
};

export default CategoryBar;
