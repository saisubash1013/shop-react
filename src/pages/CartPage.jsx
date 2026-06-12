import useCart from '../hooks/useCart';
import { formatPrice } from '../utils/formatPrice';
import { useNavigate } from 'react-router-dom';

const CartPage = () => {
  const { cartItems, removeFromCart, updateQuantity, getTotal } = useCart();
  const navigate = useNavigate();

  if (cartItems.length === 0) {
    return (
      <div style={styles.empty}>
        <h2>Your cart is empty! 🛒</h2>
        <button style={styles.shopBtn} onClick={() => navigate('/')}>
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>Your Cart 🛒</h1>

      {/* Cart Items */}
      <div style={styles.content}>
        <div style={styles.itemsList}>
          {cartItems.map((item) => (
            <div key={item.id} style={styles.cartItem}>

              {/* Product Image */}
              <img
                src={item.image}
                alt={item.title}
                style={styles.image}
              />

              {/* Product Info */}
              <div style={styles.info}>
                <h3 style={styles.title}>{item.title}</h3>
                <p style={styles.price}>{formatPrice(item.price)}</p>
              </div>

              {/* Quantity Controls */}
              <div style={styles.quantityControls}>
                <button
                  style={styles.qtyBtn}
                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                >
                  −
                </button>
                <span style={styles.quantity}>{item.quantity}</span>
                <button
                  style={styles.qtyBtn}
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                >
                  +
                </button>
              </div>

              {/* Item Total */}
              <p style={styles.itemTotal}>
                {formatPrice(item.price * item.quantity)}
              </p>

              {/* Remove Button */}
              <button
                style={styles.removeBtn}
                onClick={() => removeFromCart(item.id)}
              >
                ✕
              </button>

            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div style={styles.summary}>
          <h2 style={styles.summaryHeading}>Order Summary</h2>

          <div style={styles.summaryRow}>
            <span>Items ({cartItems.length})</span>
            <span>{formatPrice(getTotal())}</span>
          </div>

          <div style={styles.summaryRow}>
            <span>Shipping</span>
            <span style={{color: 'green'}}>FREE</span>
          </div>

          <div style={styles.divider} />

          <div style={styles.totalRow}>
            <span>Total</span>
            <span>{formatPrice(getTotal())}</span>
          </div>

          <button style={styles.checkoutBtn}>
            Proceed to Checkout
          </button>

          <button
            style={styles.continueBtn}
            onClick={() => navigate('/')}
          >
            Continue Shopping
          </button>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '1100px',
    margin: '0 auto',
  },
  heading: {
    marginBottom: '20px',
    color: '#1a1a2e',
  },
  content: {
    display: 'flex',
    gap: '30px',
    alignItems: 'flex-start',
  },
  itemsList: {
    flex: 2,
    display: 'flex',
    flexDirection: 'column',
    gap: '15px',
  },
  cartItem: {
    backgroundColor: '#fff',
    borderRadius: '10px',
    padding: '15px',
    display: 'flex',
    alignItems: 'center',
    gap: '15px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
  },
  image: {
    width: '80px',
    height: '80px',
    objectFit: 'contain',
    backgroundColor: '#f9f9f9',
    borderRadius: '8px',
    padding: '5px',
  },
  info: {
    flex: 1,
  },
  title: {
    fontSize: '0.9rem',
    color: '#1a1a2e',
    marginBottom: '5px',
  },
  price: {
    color: '#888',
    fontSize: '0.9rem',
  },
  quantityControls: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
  },
  qtyBtn: {
    width: '30px',
    height: '30px',
    borderRadius: '50%',
    border: '1px solid #ddd',
    backgroundColor: '#fff',
    cursor: 'pointer',
    fontSize: '1rem',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  quantity: {
    fontWeight: 'bold',
    fontSize: '1rem',
    minWidth: '20px',
    textAlign: 'center',
  },
  itemTotal: {
    fontWeight: 'bold',
    color: '#1a1a2e',
    minWidth: '70px',
    textAlign: 'right',
  },
  removeBtn: {
    backgroundColor: 'transparent',
    border: 'none',
    color: '#e94560',
    fontSize: '1.2rem',
    cursor: 'pointer',
    padding: '5px',
  },
  summary: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: '10px',
    padding: '20px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    position: 'sticky',
    top: '80px',
  },
  summaryHeading: {
    color: '#1a1a2e',
    marginBottom: '20px',
    fontSize: '1.2rem',
  },
  summaryRow: {
    display: 'flex',
    justifyContent: 'space-between',
    marginBottom: '10px',
    color: '#555',
  },
  divider: {
    height: '1px',
    backgroundColor: '#eee',
    margin: '15px 0',
  },
  totalRow: {
    display: 'flex',
    justifyContent: 'space-between',
    fontWeight: 'bold',
    fontSize: '1.2rem',
    color: '#1a1a2e',
    marginBottom: '20px',
  },
  checkoutBtn: {
    width: '100%',
    padding: '12px',
    backgroundColor: '#e94560',
    color: '#fff',
    border: 'none',
    borderRadius: '8px',
    fontSize: '1rem',
    fontWeight: 'bold',
    cursor: 'pointer',
    marginBottom: '10px',
  },
  continueBtn: {
    width: '100%',
    padding: '12px',
    backgroundColor: 'transparent',
    color: '#1a1a2e',
    border: '1px solid #1a1a2e',
    borderRadius: '8px',
    fontSize: '1rem',
    cursor: 'pointer',
  },
  empty: {
    textAlign: 'center',
    marginTop: '80px',
  },
  shopBtn: {
    marginTop: '20px',
    padding: '12px 30px',
    backgroundColor: '#e94560',
    color: '#fff',
    border: 'none',
    borderRadius: '8px',
    fontSize: '1rem',
    cursor: 'pointer',
  },
};

export default CartPage;