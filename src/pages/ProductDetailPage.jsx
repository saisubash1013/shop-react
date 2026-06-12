import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getProductById } from "../services/productService";
import { formatPrice } from "../utils/formatPrice";
import useCart from '../hooks/useCart';

const ProductDetailPage = () => {
    const {id} = useParams();
    const navigate = useNavigate();
    const { addToCart } = useCart();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);


    useEffect(()=>{
        const fetchProduct =async()=>{
            const data = await getProductById(id);
            setProduct(data);
            setLoading(false);
        };
        fetchProduct();
    }, [id]);

    if(loading){
        return <h1>Loading...</h1>
    }

    if(!product){
        return <h1>Product not found</h1>
    }
  return (
    <div style={styles.container}>
        <button style={styles.backBtn} onClick={()=> navigate('/')}>
            Back
        </button>
        <div style={styles.content}>
            <div style={styles.imageContainer}>
                <img 
                    src={product.image}
                    alt={product.title}
                    style={styles.image}
                />

            <div style={styles.details}>

          <p style={styles.category}>{product.category}</p>
          <h1 style={styles.title}>{product.title}</h1>

          <div style={styles.ratingContainer}>
            <span style={styles.star}>⭐</span>
            <span style={styles.rating}>{product.rating?.rate}</span>
            <span style={styles.ratingCount}>
              ({product.rating?.count} reviews)
            </span>
          </div>

          <p style={styles.description}>{product.description}</p>

          <p style={styles.price}>{formatPrice(product.price)}</p>

          <button style={styles.cartBtn}
          onClick={() => addToCart(product)}>
            🛒 Add to Cart
          </button>

        </div>
            </div>
        </div>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '1000px',
    margin: '0 auto',
  },
  backBtn: {
    backgroundColor: 'transparent',
    border: '1px solid #1a1a2e',
    padding: '8px 16px',
    borderRadius: '5px',
    cursor: 'pointer',
    marginBottom: '20px',
    fontSize: '0.9rem',
  },
  content: {
    display: 'flex',
    gap: '40px',
    backgroundColor: '#ffffff',
    borderRadius: '10px',
    padding: '30px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
  },
  imageContainer: {
    flex: 1,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f9f9f9',
    borderRadius: '10px',
    padding: '20px',
    minHeight: '300px',
  },
  image: {
    maxWidth: '100%',
    maxHeight: '350px',
    objectFit: 'contain',
  },
  details: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    gap: '15px',
  },
  category: {
    color: '#e94560',
    textTransform: 'capitalize',
    fontSize: '0.9rem',
    fontWeight: '600',
  },
  title: {
    fontSize: '1.4rem',
    color: '#1a1a2e',
    lineHeight: '1.4',
  },
  ratingContainer: {
    display: 'flex',
    alignItems: 'center',
    gap: '5px',
  },
  star: {
    fontSize: '1rem',
  },
  rating: {
    fontWeight: 'bold',
    color: '#1a1a2e',
  },
  ratingCount: {
    color: '#888',
    fontSize: '0.9rem',
  },
  description: {
    color: '#555',
    lineHeight: '1.6',
    fontSize: '0.95rem',
  },
  price: {
    fontSize: '2rem',
    fontWeight: 'bold',
    color: '#1a1a2e',
  },
  cartBtn: {
    backgroundColor: '#e94560',
    color: '#ffffff',
    border: 'none',
    padding: '12px 30px',
    borderRadius: '8px',
    fontSize: '1rem',
    fontWeight: 'bold',
    cursor: 'pointer',
    marginTop: 'auto',
  },
};

export default ProductDetailPage;
