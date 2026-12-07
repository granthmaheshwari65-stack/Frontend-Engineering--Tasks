import React from "react";

function ProductCard(props) {
    return (
        <div className="product-card">
            <img src={props.image} alt={props.title} />
            <h2>{props.title}</h2>
            <p>{props.description}</p>
        </div>
    );
}

function App() {
    return (
        <div>
            <h1>Our Products</h1>

            <div className="product-container">
                <ProductCard
                    image="https://via.placeholder.com/200"
                    title="Laptop"
                    description="A powerful laptop for work and study."
                />

                <ProductCard
                    image="https://via.placeholder.com/200"
                    title="Smartphone"
                    description="A smartphone with excellent features."
                />

                <ProductCard
                    image="https://via.placeholder.com/200"
                    title="Headphones"
                    description="Enjoy high-quality music with these headphones."
                />
            </div>
        </div>
    );
}

export default App;