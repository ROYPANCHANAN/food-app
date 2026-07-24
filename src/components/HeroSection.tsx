import React from "react";
import { Container, Row, Col, Button } from "react-bootstrap";
import { Link } from "react-router-dom";

const HeroSection: React.FC = () => {
  return (
    <section
      className="position-relative overflow-hidden"
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)",
      }}
    >
      <div className="position-absolute w-100 h-100" style={{ pointerEvents: "none" }}>
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="position-absolute rounded-circle"
            style={{
              width: Math.random() * 6 + 2 + "px",
              height: Math.random() * 6 + 2 + "px",
              background: "rgba(" + (Math.random() * 255) + ", " + (Math.random() * 255) + ", 255, 0.3)",
              top: Math.random() * 100 + "%",
              left: Math.random() * 100 + "%",
              animation: "float " + (Math.random() * 6 + 4) + "s ease-in-out infinite",
              animationDelay: Math.random() * 5 + "s",
            }}
          />
        ))}
      </div>

      <Container className="position-relative" style={{ zIndex: 2 }}>
        <Row className="align-items-center min-vh-100">
          <Col lg={7} className="text-white">
            <div>
              <span
                className="d-inline-block px-4 py-2 rounded-pill mb-4 fw-bold"
                style={{
                  background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                  fontSize: "0.9rem",
                  letterSpacing: "2px",
                  textTransform: "uppercase",
                }}
              >
                ?? AI-Powered Food Delivery
              </span>
              <h1
                className="display-3 fw-bold mb-4"
                style={{ lineHeight: 1.2, letterSpacing: "-1px" }}
              >
                Premium Dining{" "}
                <span style={{
                  background: "linear-gradient(90deg, #f7971e 0%, #ffd200 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}>
                  Delivered
                </span>{" "}with AI
              </h1>
              <p className="fs-5 mb-4 text-light" style={{ opacity: 0.85, lineHeight: 1.8 }}>
                Experience the future of food delivery. Our AI-powered platform curates
                personalized recommendations, offers real-time tracking, and provides
                intelligent chatbot assistance for an unparalleled dining experience.
              </p>

              <div className="d-flex flex-wrap gap-3 mb-5">
                <Link to="/menu">
                  <Button
                    variant="warning"
                    size="lg"
                    className="rounded-pill px-4 py-3 fw-bold shadow-lg"
                    style={{ fontSize: "1.1rem" }}
                  >
                    ?? Explore Menu
                  </Button>
                </Link>
                <Link to="/chat">
                  <Button
                    variant="outline-light"
                    size="lg"
                    className="rounded-pill px-4 py-3 fw-bold"
                    style={{ fontSize: "1.1rem", borderWidth: "2px" }}
                  >
                    ?? Chat with AI
                  </Button>
                </Link>
              </div>

              <div className="d-flex gap-5 flex-wrap">
                <div>
                  <h3 className="fw-bold mb-0" style={{ color: "#ffd700" }}>500+</h3>
                  <small style={{ opacity: 0.8 }}>Premium Dishes</small>
                </div>
                <div>
                  <h3 className="fw-bold mb-0" style={{ color: "#ffd700" }}>50K+</h3>
                  <small style={{ opacity: 0.8 }}>Happy Customers</small>
                </div>
                <div>
                  <h3 className="fw-bold mb-0" style={{ color: "#ffd700" }}>30 min</h3>
                  <small style={{ opacity: 0.8 }}>Avg. Delivery</small>
                </div>
              </div>
            </div>
          </Col>

          <Col lg={5} className="d-none d-lg-block">
            <div className="position-relative" style={{ perspective: "1000px" }}>
              <img
                src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500"
                alt="Premium Pizza"
                className="img-fluid"
                style={{
                  transform: "rotateY(-10deg) rotateX(5deg)",
                  boxShadow: "0 30px 60px rgba(0,0,0,0.3)",
                  borderRadius: "20px",
                }}
              />
              <div
                className="position-absolute rounded-4 overflow-hidden shadow-lg"
                style={{ bottom: "-30px", right: "-20px", width: "200px", transform: "rotate(5deg)" }}
              >
                <img src="https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=200" alt="Cheesecake" className="img-fluid" />
              </div>
              <div
                className="position-absolute rounded-4 overflow-hidden shadow-lg"
                style={{ top: "30px", left: "-30px", width: "150px", transform: "rotate(-10deg)" }}
              >
                <img src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=150" alt="Poke Bowl" className="img-fluid" />
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default HeroSection;
