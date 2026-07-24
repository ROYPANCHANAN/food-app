import React, { useState } from "react";
import { Navbar as BSNavbar, Nav, Container, Badge, Button } from "react-bootstrap";
import { Link, useLocation } from "react-router-dom";
import { useCart } from "../context/CartContext";

const Navbar: React.FC = () => {
  const { totalItems } = useCart();
  const location = useLocation();
  const [expanded, setExpanded] = useState(false);

  const isActive = (path: string) => location.pathname === path;

  return (
    <BSNavbar
      expand="lg"
      fixed="top"
      expanded={expanded}
      onToggle={setExpanded}
      className="shadow-sm"
      style={{
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        backdropFilter: "blur(10px)",
      }}
      variant="dark"
    >
      <Container>
        <Link to="/" className="text-decoration-none" onClick={() => setExpanded(false)}>
          <BSNavbar.Brand className="d-flex align-items-center fw-bold fs-4 text-white" style={{ letterSpacing: "1px" }}>
            <span className="me-2">???</span>
            Foodie<span style={{ color: "#ffd700" }}>AI</span>
          </BSNavbar.Brand>
        </Link>

        <BSNavbar.Toggle aria-controls="main-navbar" />

        <BSNavbar.Collapse id="main-navbar">
          <Nav className="mx-auto gap-2">
            <Nav.Link as={Link} to="/" active={isActive("/")} onClick={() => setExpanded(false)} className="px-3 fw-medium">
              <i className="bi bi-house-fill me-1"></i> Home
            </Nav.Link>
            <Nav.Link as={Link} to="/menu" active={isActive("/menu")} onClick={() => setExpanded(false)} className="px-3 fw-medium">
              <i className="bi bi-menu-app me-1"></i> Menu
            </Nav.Link>
            <Nav.Link as={Link} to="/tracking" active={isActive("/tracking")} onClick={() => setExpanded(false)} className="px-3 fw-medium">
              <i className="bi bi-truck me-1"></i> Track Order
            </Nav.Link>
            <Nav.Link as={Link} to="/chat" active={isActive("/chat")} onClick={() => setExpanded(false)} className="px-3 fw-medium">
              <i className="bi bi-robot me-1"></i> AI Chat
            </Nav.Link>
          </Nav>

          <div className="d-flex align-items-center gap-3">
            <Link to="/checkout" onClick={() => setExpanded(false)}>
              <Button variant="outline-light" className="position-relative rounded-pill px-3">
                <i className="bi bi-cart-fill me-1"></i> Cart
                {totalItems > 0 && (
                  <Badge bg="warning" text="dark" className="position-absolute top-0 start-100 translate-middle rounded-pill" style={{ fontSize: "0.65rem" }}>
                    {totalItems}
                  </Badge>
                )}
              </Button>
            </Link>
          </div>
        </BSNavbar.Collapse>
      </Container>
    </BSNavbar>
  );
};

export default Navbar;
