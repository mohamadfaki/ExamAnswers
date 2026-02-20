import { useState, useEffect } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";

import ProductCard from "./Components/ProductCard/ProductCard";
import styles from "./App.module.scss";
import ProductPopUp from "./Components/ProductPopUp/ProductPopUp";

function App() {
  const [allProducts, setAllProducts] = useState();
  const [error, setError] = useState();
  const [loading, setLoading] = useState(false);
  const [showPopUp, setShowPopUp] = useState(false);
  const [selectedItem, setSelectedItem] = useState({});

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await fetch("https://fakestoreapi.com/products");

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const result = await response.json();
        console.log(result);

        setAllProducts(result);
        setError(null);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <div className={styles.MainWrapper}>
      {loading && <p>Loading data from API....</p>}
      {error && <p>Error: {error}</p>}
      {allProducts &&
        allProducts?.map((item) => {
          return (
            <ProductCard
              data={item}
              key={item.id}
              setShowPopUp={setShowPopUp}
              setSelectedItem={setSelectedItem}
            />
          );
        })}

      {showPopUp && <ProductPopUp data={selectedItem} close={setShowPopUp} />}
    </div>
  );
}

export default App;
