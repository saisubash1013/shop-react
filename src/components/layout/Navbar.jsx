import { Link, useLocation } from "react-router-dom";
import useCart from '../../hooks/useCart';
const Navbar = () =>{
    const location = useLocation();
    const { getCartCount } = useCart();
    return(
        <nav style={styles.nav}>
            <div style={styles.container}>
                <Link to="/" style={styles.logo}>
                ShopReact
                </Link>

                <div style={styles.links}>
                    <Link
                        to="/"
                        style={location.pathname === "/"
                        ? {...styles.link, ...styles.activeLink}
                    : styles.link} >

                            Home
                    </Link>

                    <Link
                    to ="/cart"
                    style={location.pathname === "/cart"
                        ? {...styles.link, ...styles.activeLink}
                        : styles.link
                    }
                    >
                        🛒 Cart {getCartCount() > 0 && (
    <span style={styles.badge}>{getCartCount()}</span>
  )}
                    </Link>
                </div>
            </div>
        </nav>
    );
} 

const styles = 
{
nav: {
    backgroundColor: '#1a1a2e',
    padding: '0 20px',
    position: 'sticky',
    top: 0,
    zIndex: 100,
    boxShadow: '0 2px 10px rgba(0,0,0,0.3)',
  },
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    height: '60px',
  },
  logo: {
    color: '#e94560',
    fontSize: '1.5rem',
    fontWeight: 'bold',
    textDecoration: 'none',
  },
  links: {
    display: 'flex',
    gap: '20px',
  },
  link: {
    color: '#ffffff',
    textDecoration: 'none',
    fontSize: '1rem',
    padding: '5px 10px',
    borderRadius: '5px',
    transition: 'background 0.2s',
  },
  activeLink: {
    backgroundColor: '#e94560',
    color: '#ffffff',
  },
  badge: {
  backgroundColor: '#e94560',
  color: 'white',
  borderRadius: '50%',
  padding: '2px 7px',
  fontSize: '0.75rem',
  fontWeight: 'bold',
  marginLeft: '4px',
},
};

export default Navbar;