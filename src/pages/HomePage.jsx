import { useEffect, useState } from "react";
import { getAllProducts } from "../services/productService";
import ProductCard from "../components/ui/ProductCard";

const HomePage = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProducts = async () => {
            const data = await getAllProducts();
            setProducts(data);
            setLoading(false);
        };

        fetchProducts();
    }, []);

    if(loading){
        return <h2>Loading products...</h2>
    }

  return (
    <div>
      <h1 style={styles.heading}>All Products</h1>
      <div style={styles.grid}>
        {products.map((product) => (
            <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

const styles = {
  heading: {
    marginBottom: '20px',
    color: '#1a1a2e',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
    gap: '20px',
  },
};

export default HomePage;