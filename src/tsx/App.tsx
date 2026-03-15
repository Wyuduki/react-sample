import { useState } from "react";
import { Routes, Route, Link } from "react-router-dom";
import "/src/css/App.css";
import Sample from "./pages/Sample.tsx";
import Home from "./pages/Home.tsx";
import Items from "./pages/Items.tsx";
import Pokemon from "./pages/buildpage/Pokemon.tsx";

function App() {
    return (
        <>
            <Routes>
                <Route path="/" element={<Home />}>
                    <Route path="/Pokemon" element={<Pokemon />} />
                </Route>
                <Route path="/Sample" element={<Sample />} />
                <Route path="/Items" element={<Items />} />
            </Routes>
            <Link to="/">Home</Link>
            <Link to="/Sample">Sample</Link>
            <Link to="/Items">Items</Link>
        </>
    );
}

export default App;
