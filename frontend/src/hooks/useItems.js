import {useState, useEffect} from "react";

const useItems = () => {
    const [items, setItems] = useState([]);

    useEffect(() => {
        const fetchItems = async () => {
            try {
                const response = await fetch('http://localhost:4000/items')
                const data = await response.json()
                setItems(data)
            } catch (error) {
                console.error('Error fetching items:', error)
            }
        }

        fetchItems();
    }, [])

  return items;
};

export default useItems;
