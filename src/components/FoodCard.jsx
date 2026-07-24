import React, { useState } from 'react';
import { Card, Badge, Button, Col } from 'react-bootstrap';
import { useCart } from '../context/CartContext';

const FoodCard = ({ item }) => {
  const { addItem } = useCart();
  const [qty, setQty] = useState(0);
  const [isFav, setIsFav] = useState(false);

  const handleAdd = () => {
    setQty(1);
    addItem(item);
  };

  const handleQtyChange = (delta) => {
    const newQty = qty + delta;
    if (newQty <= 0) {
      setQty(0);
    } else {
      setQty(newQty);
      addItem(item);
    }
  };

  return (
    <Col xs={6} md={4} lg={3} className="mb-3">
      <Card
        className="border-0 h-100"
        style={{
          borderRadius: '16px',
          background: 'rgba(255,255,255,0.05)',
          backdropFilter: 'blur(10px)',
          WebkitBackdropFilter: 'blur(10px)',
          border: '1px solid rgba(255,255,255,0.08)',
          transition: 'transform 0.3s ease, box-shadow 0.3s ease',
          overflow: 'hidden',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'translateY(-5px)';
          e.currentTarget.style.boxShadow = '0 12px 40px rgba(0,0,0,0.3)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'translateY(0)';
          e.currentTarget.style.boxShadow = 'none';
        }}
      >
        <div className="position-relative" style={{ height: 150, overflow: 'hidden' }}>
          <Card.Img
            variant="top"
            src={item.image}
            alt={item.name}
            style={{ height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }}
            onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.1)')}
            onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
          />
          {item.discount && (
            <Badge
              className="position-absolute top-0 start-0 m-2 fw-bold"
              style={{
                background: 'linear-gradient(135deg, #f97316, #ef4444)',
                border: 'none',
                fontSize: '0.7rem',
              }}
            >
              -{item.discount}%
            </Badge>
          )}
          <Button
            variant="link"
            className="position-absolute top-0 end-0 m-1 p-1"
            style={{ color: isFav ? '#ef4444' : 'rgba(255,255,255,0.5)', textDecoration: 'none' }}
            onClick={() => setIsFav(!isFav)}
          >
            <i className={`bi ${isFav ? 'bi-heart-fill' : 'bi-heart'}`}></i>
          </Button>
          <Badge
            className="position-absolute bottom-0 end-0 m-2"
            style={{
              background: 'rgba(0,0,0,0.6)',
              backdropFilter: 'blur(5px)',
              fontSize: '0.65rem',
              border: 'none',
            }}
          >
            ⭐ {item.rating}
          </Badge>
        </div>
        <Card.Body className="p-3">
          <Card.Title className="fw-bold text-white mb-1" style={{ fontSize: '0.9rem' }}>
            {item.name}
          </Card.Title>
          <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.7rem', marginBottom: 8, lineHeight: 1.3 }}>
            {item.description || 'Delicious premium dish'}
          </p>
          <div className="d-flex justify-content-between align-items-center">
            <div>
              <span style={{ color: '#f97316', fontWeight: 700, fontSize: '1rem' }}>
                ${item.price.toFixed(2)}
              </span>
              {item.originalPrice && (
                <span style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.75rem', textDecoration: 'line-through', marginLeft: 6 }}>
                  ${item.originalPrice.toFixed(2)}
                </span>
              )}
            </div>
            {qty === 0 ? (
              <Button
                size="sm"
                className="rounded-pill fw-bold"
                style={{
                  background: 'linear-gradient(135deg, #f97316, #ef4444)',
                  border: 'none',
                  fontSize: '0.7rem',
                  padding: '4px 12px',
                }}
                onClick={handleAdd}
              >
                <i className="bi bi-plus-circle me-1"></i> Add
              </Button>
            ) : (
              <div className="d-flex align-items-center gap-2">
                <Button
                  size="sm"
                  className="rounded-circle d-flex align-items-center justify-content-center"
                  style={{
                    width: 26,
                    height: 26,
                    background: 'rgba(249, 115, 22, 0.15)',
                    border: '1px solid rgba(249, 115, 22, 0.3)',
                    color: '#f97316',
                    padding: 0,
                    fontSize: '0.8rem',
                  }}
                  onClick={() => handleQtyChange(-1)}
                >
                  <i className="bi bi-dash"></i>
                </Button>
                <span className="fw-bold text-white" style={{ fontSize: '0.85rem', minWidth: 20, textAlign: 'center' }}>
                  {qty}
                </span>
                <Button
                  size="sm"
                  className="rounded-circle d-flex align-items-center justify-content-center"
                  style={{
                    width: 26,
                    height: 26,
                    background: 'linear-gradient(135deg, #f97316, #ef4444)',
                    border: 'none',
                    padding: 0,
                    fontSize: '0.8rem',
                  }}
                  onClick={() => handleQtyChange(1)}
                >
                  <i className="bi bi-plus"></i>
                </Button>
              </div>
            )}
          </div>
        </Card.Body>
      </Card>
    </Col>
  );
};

export default FoodCard;
