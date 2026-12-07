import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

function Home() {
    return (
        <div>
            <h1>Home Page</h1>
            <p>Welcome to the Home Page.</p>
        </div>
    );
}

function About() {
    return (
        <div>
            <h1>About Page</h1>
            <p>This is the About Page.</p>
        </div>
    );
}

function Blog() {
    return (
        <div>
            <h1>Blog Page</h1>
            <p>Welcome to our Blog.</p>
        </div>
    );
}

function App() {
    return (
        <BrowserRouter>
            <div>
                <h1>My React Website</h1>

                <nav>
                    <Link to="/">Home</Link> |
                    <Link to="/about">About</Link> |
                    <Link to="/blog">Blog</Link>
                </nav>

                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/blog" element={<Blog />} />
                </Routes>
            </div>
        </BrowserRouter>
    );
}

export default App;