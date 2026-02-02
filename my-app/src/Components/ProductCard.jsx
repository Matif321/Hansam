import React from 'react';
import { Link } from 'react-router-dom';

export default function ProductCard({ id, title, imageUrl }) {
    return (
        <div className="product-card">
            <div className="card-image-wrapper">
                <img src={imageUrl} alt={title} className="card-image" />
            </div>

            <h4 className="card-title">{title}</h4>

            {/* Updated link to go directly to ProductDetail page */}
            <Link to={`/products/${id}`} className="card-button">
                View Products
            </Link>
        </div>
    );
}
