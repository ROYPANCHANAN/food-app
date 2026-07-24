import React from 'react';
import { Nav, Badge } from 'react-bootstrap';
import { useNavigate, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const FooterNav = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { totalItems } = useCart();

  const tabs = [
    { path: '/', icon: 'bi-house-fill', label: 'Home' },
    { path: '/categories', icon: 'bi-grid-fill', label: 'Search' },
    { path: '/cart', icon: 'bi-cart-fill', label: 'Cart', badge: totalItems },
    { path: '/orders', icon: 'bi-box-seam-fill', label: 'Orders' },
    { path: '/profile', icon: 'bi-person-fill', label: 'Profile' },
  ];

  return (
    <Nav
      className="fixed-bottom d-flex justify-content-around align-items-center py-2"
      style={{
        background: 'rgba(15, 23, 42, 0.95)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        borderTop: '1px solid rgba(255,255,255,0.08)',
        zIndex: 1030,
      }}
    >
      {tabs.map((tab) => {
        const isActive = location.pathname === tab.path;
        return (
          <Nav.Item
            key={tab.path}
            onClick={() => navigate(tab.path)}
            className="d-flex flex-column align-items-center position-relative"
            style={{ cursor: 'pointer', minWidth: 60 }}
          >
            <div
              className="d-flex align-items-center justify-content-center rounded-circle mb-1"
              style={{
                width: 40,
                height: 40,
                background: isActive ? 'linear-gradient(135deg, #f97316, #ef4444)' : 'transparent',
                transition: 'all 0.3s ease',
              }}
            >
              <i
                className={`bi ${tab.icon}`}
                style={{
                  color: isActive ? '#fff' : 'rgba(255,255,255,0.5)',
                  fontSize: '1.2rem',
                  transition: 'color 0.3s ease',
                }}
              />
            </div>
            <span
              style={{
                fontSize: '0.65rem',
                color: isActive ? '#f97316' : 'rgba(255,255,255,0.4)',
                fontWeight: isActive ? 600 : 400,
                transition: 'color 0.3s ease',
              }}
            >
              {tab.label}
            </span>
            {tab.badge > 0 && (
              <Badge
                bg="danger"
                className="position-absolute rounded-pill"
                style={{
                  top: 0,
                  right: 5,
                  fontSize: '0.6rem',
                  padding: '2px 5px',
                }}
              >
                {tab.badge}
              </Badge>
            )}
          </Nav.Item>
        );
      })}
    </Nav>
  );
};

export default FooterNav;
