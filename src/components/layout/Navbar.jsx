import { Link, useLocation } from "react-router-dom";

const Navbar = () =>{
    const location = useLocation();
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
                        Cart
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
};

export default Navbar;