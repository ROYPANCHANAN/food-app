import React from "react";
import HeroSection from "../components/HeroSection";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { Link } from "react-router-dom";

const features = [
  { icon: "??", title: "AI Recommendations", description: "Smart algorithm that learns your taste and suggests dishes you will love.", color: "#667eea" },
  { icon: "??", title: "Fast Delivery", description: "Track your order in real-time with Express delivery option in 15-20 min.", color: "#f093fb" },
  { icon: "??", title: "Secure Payments", description: "End-to-end encrypted payments via Stripe. Multiple payment options.", color: "#4facfe" },
  { icon: "??", title: "24/7 AI Chatbot", description: "Instant answers to your questions with our intelligent chatbot assistant.", color: "#43e97b" },
  { icon: "?", title: "Premium Quality", description: "Hand-picked ingredients from local suppliers. Chef-curated menu.", color: "#fa709a" },
  { icon: "??", title: "Scheduled Orders", description: "Order in advance and choose your preferred delivery time slot.", color: "#fee140" },
];

const popularItems = [
  { name: "Wagyu Beef Burger", price: "$22.99", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=300", rating: 4.9 },
  { name: "Truffle Mushroom Risotto", price: "$18.99", image: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=300", rating: 4.9 },
  { name: "Sushi Platter", price: "$28.99", image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=300", rating: 4.9 },
];

const Home: React.FC = () => {
  return (
    <div>
      <HeroSection />
      <section className="py-5" style={{ background: "#f8f9fe" }}>
        <Container>
          <div className="text-center mb-5">
            <h2 className="fw-bold mb-3">
              Why Choose{" "}
              <span style={{ background: "linear-gradient(90deg, #667eea 0%, #764ba2 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                FoodieAI
              </span>
              ?
            </h2>
            <p className="text-muted fs-5">Experience the perfect blend of technology and taste</p>
          </div>
          <Row className="g-4">
            {features.map((feature, idx) => (
              <Col md={6} lg={4} key={idx}>
                <Card className="h-100 border-0 shadow-sm" style={{ borderRadius: "16px", transition: "all 0.3s ease", cursor: "default" }}
                  onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-5px)"; e.currentTarget.style.boxShadow = "0 12px 40px rgba(0,0,0,0.1)"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 2px 8px rgba(0,0,0,0.08)"; }}>
                  <Card.Body className="text-center p-4">
                    <div className="d-inline-flex align-items-center justify-content-center rounded-circle mb-3"
                      style={{ width: "70px", height: "70px", background: feature.color + "15", fontSize: "2rem" }}>
                      {feature.icon}
                    </div>
                    <Card.Title className="fw-bold mb-3">{feature.title}</Card.Title>
                    <Card.Text className="text-muted">{feature.description}</Card.Text>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>
      <section className="py-5">
        <Container>
          <div className="d-flex justify-content-between align-items-center mb-4">
            <div>
              <h2 className="fw-bold mb-1">Most Popular</h2>
              <p className="text-muted mb-0">Customer favorites you will love</p>
            </div>
            <Link to="/menu">
              <Button variant="outline-primary" className="rounded-pill px-4">
                View Full Menu <i className="bi bi-arrow-right ms-1"></i>
              </Button>
            </Link>
          </div>
          <Row className="g-4">
            {popularItems.map((item, idx) => (
              <Col md={4} key={idx}>
                <Card className="border-0 shadow-sm" style={{ borderRadius: "16px", overflow: "hidden" }}>
                  <div style={{ height: "200px", overflow: "hidden" }}>
                    <Card.Img variant="top" src={item.image} alt={item.name}
                      style={{ height: "100%", objectFit: "cover", transition: "transform 0.5s ease" }}
                      onMouseEnter={(e) => { e.currentTarget.style.transform = "scale(1.1)"; }}
                      onMouseLeave={(e) => { e.currentTarget.style.transform = "scale(1)"; }} />
                  </div>
                  <Card.Body>
                    <div className="d-flex justify-content-between align-items-center">
                      <Card.Title className="fw-bold mb-0">{item.name}</Card.Title>
                      <h5 className="fw-bold mb-0 price-tag">{item.price}</h5>
                    </div>
                    <div className="d-flex align-items-center mt-2">
                      <span style={{ color: "#ffc107" }}>{"?".repeat(Math.floor(item.rating))}{"?".repeat(5 - Math.floor(item.rating))}</span>
                      <small className="text-muted ms-2">{item.rating}</small>
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>
      <section className="py-5 text-white text-center" style={{ background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)" }}>
        <Container>
          <h2 className="fw-bold mb-3">Ready for an Amazing Meal?</h2>
          <p className="fs-5 mb-4 opacity-75">Order now and get 20% off your first delivery with code: WELCOME20</p>
          <div className="d-flex justify-content-center gap-3">
            <Link to="/menu">
              <Button variant="warning" size="lg" className="rounded-pill px-5 py-3 fw-bold shadow">?? Order Now</Button>
            </Link>
            <Link to="/chat">
              <Button variant="outline-light" size="lg" className="rounded-pill px-5 py-3 fw-bold">?? Chat with AI</Button>
            </Link>
          </div>
        </Container>
      </section>
      <footer className="py-4" style={{ background: "#1a1a2e", color: "#fff" }}>
        <Container>
          <Row className="g-4">
            <Col md={4}>
              <h5 className="fw-bold mb-3"><span className="me-2">???</span>Foodie<span style={{ color: "#ffd700" }}>AI</span></h5>
              <p className="small opacity-75">Premium AI-powered food delivery service. Bringing restaurant-quality meals to your doorstep.</p>
            </Col>
            <Col md={2}>
              <h6 className="fw-bold mb-3">Quick Links</h6>
              <div className="d-flex flex-column gap-1">
                <Link to="/menu" className="small opacity-75 text-decoration-none text-light">Menu</Link>
                <Link to="/tracking" className="small opacity-75 text-decoration-none text-light">Track Order</Link>
                <Link to="/chat" className="small opacity-75 text-decoration-none text-light">AI Chat</Link>
              </div>
            </Col>
            <Col md={3}>
              <h6 className="fw-bold mb-3">Contact</h6>
              <p className="small opacity-75 mb-1">?? +1 (555) 123-4567</p>
              <p className="small opacity-75 mb-1">?? support@foodieai.com</p>
              <p className="small opacity-75">?? 123 Gourmet Street, NYC</p>
            </Col>
            <Col md={3}>
              <h6 className="fw-bold mb-3">Hours</h6>
              <p className="small opacity-75 mb-1">Mon-Fri: 10AM - 11PM</p>
              <p className="small opacity-75 mb-1">Sat-Sun: 9AM - 12AM</p>
            </Col>
          </Row>
          <hr className="my-3 opacity-25" />
          <p className="text-center small opacity-50 mb-0">© 2026 FoodieAI. All rights reserved. Made with ?? for food lovers.</p>
        </Container>
      </footer>
    </div>
  );
};

export default Home;


