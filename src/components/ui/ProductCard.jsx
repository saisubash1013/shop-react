import { useNavigate } from "react-router-dom";

const ProductCard = ({product}) => {
    const navigate = useNavigate();
    return(
        <div style={styles.card} onClick={() => navigate(`/product/${product.id}`)}>
            <div style={styles.imageContainer}>
                <img 
                src={product.image}
                alt={product.title}
                style={styles.image}
                />
            </div>

            <div style={styles.info}>
                <h3 style={styles.title}>{product.title}</h3>
                <p style={styles.category}>{product.category}</p>
                <p style={styles.price}>{product.price}</p>
            </div>
        </div>
    );
};

const styles = {
  card: {
    backgroundColor: '#ffffff',
    borderRadius: '10px',
    padding: '15px',
    cursor: 'pointer',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    transition: 'transform 0.2s, box-shadow 0.2s',
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
  },
  imageContainer: {
    height: '200px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f9f9f9',
    borderRadius: '8px',
    padding: '10px',
  },
  image: {
    maxHeight: '100%',
    maxWidth: '100%',
    objectFit: 'contain',
  },
  info: {
    display: 'flex',
    flexDirection: 'column',
    gap: '5px',
  },
  title: {
    fontSize: '0.9rem',
    fontWeight: '600',
    color: '#333',
    display: '-webkit-box',
    WebkitLineClamp: 2,
    WebkitBoxOrient: 'vertical',
    overflow: 'hidden',
  },
  category: {
    fontSize: '0.8rem',
    color: '#e94560',
    textTransform: 'capitalize',
  },
  price: {
    fontSize: '1.1rem',
    fontWeight: 'bold',
    color: '#1a1a2e',
  },
};

export default ProductCard;
