import React from "react";
import { Card, Badge, Button, Col } from "react-bootstrap";
import { MenuItem } from "../types";
import { useCart } from "../context/CartContext";

interface MenuCardProps {
  item: MenuItem;
}

const MenuCard: React.FC<MenuCardProps> = ({ item }) => {
  const { addItem } = useCart();

  const spiceEmoji: Record<string, string> = {
    mild: "??",
    medium: "???",
    hot: "??",
  };

  return (
    <Col xs={12} sm={6} lg={4} xl={3} className="mb-4">
      <Card
        className="h-100 border-0 shadow-sm"
        style={{
          borderRadius: "16px",
          overflow: "hidden",
          transition: "all 0.3s ease",
          cursor: "pointer",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = "translateY(-8px)";
          e.currentTarget.style.boxShadow = "0 12px 40px rgba(0,0,0,0.15)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = "translateY(0)";
          e.currentTarget.style.boxShadow = "0 2px 8px rgba(0,0,0,0.08)";
        }}
      >
        <div className="position-relative overflow-hidden" style={{ height: "200px" }}>
          <Card.Img
            variant="top"
            src={item.image}
            alt={item.name}
            style={{
              height: "100%",
              objectFit: "cover",
              transition: "transform 0.5s ease",
            }}
            onMouseEnter={(e) => { e.currentTarget.style.transform = "scale(1.1)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.transform = "scale(1)"; }}
          />
          {item.isPopular && (
            <Badge bg="warning" text="dark" className="position-absolute top-0 start-0 m-3 fw-bold" style={{ fontSize: "0.8rem" }}>
              ? Popular
            </Badge>
          )}
          {!item.isAvailable && (
            <div className="position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center" style={{ background: "rgba(0,0,0,0.6)" }}>
              <Badge bg="danger" className="fs-6 px-3 py-2">Currently Unavailable</Badge>
            </div>
          )}
          <Badge bg="white" text="dark" className="position-absolute bottom-0 end-0 m-2 shadow-sm" style={{ fontSize: "0.75rem" }}>
            ? {item.prepTime}
          </Badge>
        </div>

        <Card.Body className="d-flex flex-column">
          <div className="d-flex justify-content-between align-items-start mb-2">
            <Card.Title className="fw-bold mb-0" style={{ fontSize: "1.1rem" }}>
              {item.name}
            </Card.Title>
            <h5 className="fw-bold mb-0 price-tag">
              {"$" + item.price.toFixed(2)}
            </h5>
          </div>

          <div className="d-flex align-items-center gap-2 mb-2">
            <span style={{ color: "#ffc107" }}>
              {"?".repeat(Math.floor(item.rating))}{"?".repeat(5 - Math.floor(item.rating))}
            </span>
            <small className="text-muted">{item.rating.toFixed(1)}</small>
            {item.spiceLevel && (
              <small className="ms-auto">{spiceEmoji[item.spiceLevel]}</small>
            )}
          </div>

          <Card.Text className="text-muted small flex-grow-1">
            {item.description}
          </Card.Text>

          {item.dietary && item.dietary.length > 0 && (
            <div className="mb-3">
              {item.dietary.map((diet) => (
                <Badge key={diet} bg="light" text="success" className="me-1 mb-1"
                  style={{ border: "1px solid #28a745", fontSize: "0.7rem" }}>
                  {diet === "vegetarian" ? "?? Veg" :
                   diet === "vegan" ? "?? Vegan" :
                   diet === "gluten-free" ? "?? Gluten-Free" :
                   "?? Dairy-Free"}
                </Badge>
              ))}
            </div>
          )}

          <Button
            variant={item.isAvailable ? "primary" : "secondary"}
            className="w-100 rounded-pill fw-bold py-2"
            disabled={!item.isAvailable}
            style={{
              background: item.isAvailable ? "linear-gradient(135deg, #667eea 0%, #764ba2 100%)" : undefined,
              border: "none",
            }}
            onClick={() => addItem(item)}
          >
            <i className="bi bi-plus-circle me-1"></i>
            {item.isAvailable ? "Add to Cart" : "Unavailable"}
          </Button>
        </Card.Body>
      </Card>
    </Col>
  );
};

export default MenuCard;


