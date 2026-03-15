import { useEffect, useState } from "react";

type Item = {
    id: number;
    name_jp: string;
};

export default function Items() {
    const [items, setItems] = useState<Item[]>([]);

    useEffect(() => {
        fetch("http://localhost:3000/items")
            .then((res) => res.json())
            .then((data) => setItems(data));
    }, []);

    return (
        <div>
            <h1>Items</h1>
            <ul>
                {items.map((item) => (
                    <li key={item.id}>{item.name_jp}</li>
                ))}
            </ul>
        </div>
    );
}
