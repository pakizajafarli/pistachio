import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const ScrollToTop = () => {
    const [isVisible, setIsVisible] = useState(false);
    const { pathname } = useLocation();

    
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [pathname]);

    
    useEffect(() => {
        const toggleVisibility = () => {
            if (window.scrollY > 300) {
                setIsVisible(true);
            } else {
                setIsVisible(false);
            }
        };

        window.addEventListener('scroll', toggleVisibility);
        return () => window.removeEventListener('scroll', toggleVisibility);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth',
        });
    };

    return (
        <button
            onClick={scrollToTop}
            style={{ position: 'fixed', bottom: '30px', right: '30px', zIndex: 99, border: 'none',
                outline: 'none', backgroundColor: '#1b3b1b', color: 'white',  cursor: 'pointer',
                padding: '15px', borderRadius: '50%',  width: '50px', height: '50px',  display: 'flex',
                alignItems: 'center', justifyContent: 'center',   boxShadow: '0px 4px 15px rgba(0, 0, 0, 0.2)', 
                fontSize: '22px',   transition: 'all 0.3s ease',   opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
                pointerEvents: isVisible ? 'auto' : 'none', 
            }}
            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#112411')}
            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#1b3b1b')}
            title="Yuxarı get"
        >
            &#8593;
        </button>
    );
};

export default ScrollToTop;