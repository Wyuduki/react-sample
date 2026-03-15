import { useEffect, useState } from "react";
import { Routes, Route, Link, Outlet } from "react-router-dom";

function Home() {
    const [schema, setSchema] = useState<string[]>(["Pokemon"]);
    useEffect(() => {
        setSchema(["Pokemon"]);
    }, []);
    return (
        <>
            <p>This is the Home page.</p>
            <Outlet />
            <p>test</p>
            {schema.map((s) => (
                <Link key={s} to={`/${s}`}>
                    {s}
                </Link>
            ))}

            {/*<Link to="/">Home</Link>
            <Link to="/Sample">Sample</Link>
            <Link to="/Items">Items</Link>*/}
        </>
    );
}

export default Home;
