import React, { useState, useEffect } from "react";
import { Container, Card, Row, Col, Badge, Button, ProgressBar, Image } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

type OrderStatus = "confirmed" | "preparing" | "out-for-delivery" | "delivered";

const statusSteps = [
  { status: "confirmed" as OrderStatus, label: "Order Confirmed", icon: "?" },
  { status: "preparing" as OrderStatus, label: "Preparing", icon: "?????" },
  { status: "out-for-delivery" as OrderStatus, label: "Out for Delivery", icon: "??" },
  { status: "delivered" as OrderStatus, label: "Delivered", icon: "??" },
];

const TrackingPage: React.FC = () => {
  const navigate = useNavigate();
  const { total, items, restaurantNote, deliveryAddress, deliveryOption } = useCart();
  const [currentStatus, setCurrentStatus] = useState<OrderStatus>("confirmed");
  const [timeElapsed, setTimeElapsed] = useState(0);

  const orderId = "FOOD-" + Date.now().toString(36).toUpperCase() + "-" + Math.random().toString(36).substr(2, 4).toUpperCase();

  useEffect(() => {
    const timer = setInterval(() => setTimeElapsed((prev) => prev + 1), 1000);
    const timers = [
      setTimeout(() => setCurrentStatus("preparing"), 4000),
      setTimeout(() => setCurrentStatus("out-for-delivery"), 8000),
      setTimeout(() => setCurrentStatus("delivered"), 12000),
    ];
    return () => { clearInterval(timer); timers.forEach(clearTimeout); };
  }, []);

  const statusIndex = statusSteps.findIndex((s) => s.status === currentStatus);
  const progress = ((statusIndex + 1) / statusSteps.length) * 100;
  const estimatedMinutes = deliveryOption === "express" ? 15 : deliveryOption === "scheduled" ? 45 : 30;
  const remainingMinutes = Math.max(0, estimatedMinutes - timeElapsed);

  const fmtPrice = (val: number) => "$" + val.toFixed(2);
  const addrText = deliveryAddress ? deliveryAddress.street + ", " + deliveryAddress.city : "123 Main St, New York, NY";

  return (
    <div className="min-vh-100 pt-5" style={{ background: "linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)" }}>
      <Container className="py-4">
        <div className="text-center mb-4 pt-4">
          <h1 className="fw-bold">
            Order{" "}
            <span style={{ background: "linear-gradient(90deg, #667eea 0%, #764ba2 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Tracking</span>
          </h1>
          <p className="text-muted">Track your delivery in real-time</p>
        </div>

        {items.length === 0 && (
          <Card className="border-0 shadow-sm mb-4" style={{ borderRadius: "16px" }}>
            <Card.Body className="text-center p-4">
              <i className="bi bi-truck" style={{ fontSize: "4rem", color: "#ddd" }}></i>
              <h5 className="text-muted mt-3">No active orders</h5>
              <p className="text-muted">Place an order to start tracking!</p>
              <Button variant="primary" className="rounded-pill px-4" onClick={() => navigate("/menu")}>Order Now</Button>
            </Card.Body>
          </Card>
        )}

        <Row className="g-4">
          <Col lg={8}>
            <Card className="border-0 shadow-sm mb-4" style={{ borderRadius: "16px" }}>
              <Card.Body className="p-4">
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <h5 className="fw-bold mb-0"><i className="bi bi-box me-2" style={{ color: "#667eea" }}></i>Order Status</h5>
                  <Badge bg="light" text="dark" className="px-3 py-2 fw-bold" style={{ fontSize: "0.8rem" }}>#{orderId}</Badge>
                </div>
                <ProgressBar now={progress} className="mb-4" style={{ height: "8px", borderRadius: "4px", background: "#e9ecef" }} variant="primary" />
                <div className="d-flex justify-content-between">
                  {statusSteps.map((step, idx) => {
                    const completed = idx <= statusIndex;
                    const active = idx === statusIndex;
                    return (
                      <div key={step.status} className="text-center" style={{ flex: 1 }}>
                        <div
                          className={"d-inline-flex align-items-center justify-content-center rounded-circle mb-2 " + (completed ? "text-white" : "text-muted")}
                          style={{
                            width: "45px", height: "45px",
                            background: completed ? "linear-gradient(135deg, #667eea 0%, #764ba2 100%)" : "#e9ecef",
                            fontSize: "1.3rem", transition: "all 0.3s ease",
                            transform: active ? "scale(1.15)" : "scale(1)",
                          }}
                        >
                          {step.icon}
                        </div>
                        <small className={"d-block fw-medium " + (active ? "text-primary" : completed ? "text-success" : "text-muted")} style={{ fontSize: "0.7rem" }}>{step.label}</small>
                      </div>
                    );
                  })}
                </div>
                <div className="mt-4 p-3 rounded-3 text-center" style={{ background: "#f0f0ff" }}>
                  <h2 className="fw-bold mb-0" style={{ color: "#667eea" }}>
                    {remainingMinutes > 0
                      ? Math.floor(remainingMinutes / 60) + ":" + String(Math.floor(remainingMinutes % 60)).padStart(2, "0") + " min"
                      : "Delivered! ??"}
                  </h2>
                  <small className="text-muted">Estimated delivery time</small>
                </div>
              </Card.Body>
            </Card>

            {currentStatus !== "delivered" && (
              <Card className="border-0 shadow-sm mb-4" style={{ borderRadius: "16px" }}>
                <Card.Body className="p-4">
                  <h5 className="fw-bold mb-3"><i className="bi bi-person me-2" style={{ color: "#667eea" }}></i>Your Driver</h5>
                  <div className="d-flex align-items-center">
                    <Image src="https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=100" roundedCircle className="me-3"
                      style={{ width: "60px", height: "60px", objectFit: "cover" }} />
                    <div className="flex-grow-1">
                      <h6 className="fw-bold mb-1">Mike</h6>
                      <small className="text-muted d-block">Tesla Model 3 - White</small>
                      <small className="text-muted">+1 (555) 987-6543</small>
                    </div>
                    <Button variant="outline-primary" className="rounded-pill" href="tel:+15559876543">
                      <i className="bi bi-telephone me-1"></i> Call
                    </Button>
                  </div>
                </Card.Body>
              </Card>
            )}

            <Card className="border-0 shadow-sm" style={{ borderRadius: "16px", overflow: "hidden" }}>
              <div className="d-flex align-items-center justify-content-center" style={{ height: "250px", background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)", color: "#fff" }}>
                <div className="text-center">
                  <i className="bi bi-map" style={{ fontSize: "3rem" }}></i>
                  <h5 className="mt-2 fw-bold">Live Map</h5>
                  <p className="small opacity-75 mb-0">{currentStatus === "delivered" ? "Order has been delivered!" : "Driver location updates in real-time"}</p>
                  {currentStatus !== "delivered" && (
                    <div className="mt-3">
                      <div className="spinner-grow spinner-grow-sm me-2" role="status"></div>
                      <small>Tracking live...</small>
                    </div>
                  )}
                </div>
              </div>
            </Card>
          </Col>

          <Col lg={4}>
            <Card className="border-0 shadow-sm sticky-top" style={{ borderRadius: "16px", top: "100px" }}>
              <Card.Body className="p-4">
                <h5 className="fw-bold mb-4"><i className="bi bi-receipt me-2" style={{ color: "#667eea" }}></i>Order Details</h5>
                <div className="mb-3">
                  {items.length > 0 ? items.map((cartItem, idx) => (
                    <div key={idx} className="d-flex justify-content-between align-items-center mb-2">
                      <div className="d-flex align-items-center">
                        <Badge bg="light" text="dark" className="me-2">{cartItem.quantity}x</Badge>
                        <small>{cartItem.item.name}</small>
                      </div>
                      <small className="fw-bold">{fmtPrice(cartItem.item.price * cartItem.quantity)}</small>
                    </div>
                  )) : <div className="d-flex justify-content-between"><small>Sample items appear after ordering</small></div>}
                </div>
                <hr />
                <div className="mb-3">
                  <div className="d-flex align-items-center mb-2">
                    <i className="bi bi-geo-alt me-2" style={{ color: "#667eea" }}></i>
                    <div>
                      <small className="fw-bold d-block">Delivery Address</small>
                      <small className="text-muted">{addrText}</small>
                    </div>
                  </div>
                  <div className="d-flex align-items-center">
                    <i className="bi bi-truck me-2" style={{ color: "#667eea" }}></i>
                    <div>
                      <small className="fw-bold d-block">Delivery Method</small>
                      <small className="text-muted text-capitalize">{(deliveryOption || "Standard") + " Delivery"}</small>
                    </div>
                  </div>
                </div>
                {restaurantNote && (
                  <div className="p-3 rounded-3 mb-3" style={{ background: "#f8f9fe" }}>
                    <small className="fw-bold d-block mb-1"><i className="bi bi-chat-text me-1"></i> Note</small>
                    <small className="text-muted">{restaurantNote}</small>
                  </div>
                )}
                <div className="d-flex justify-content-between mb-2">
                  <strong>Total</strong>
                  <strong style={{ color: "#667eea" }}>{fmtPrice(total) || "$0.00"}</strong>
                </div>
                {currentStatus !== "delivered" && (
                  <Button variant="outline-danger" className="w-100 rounded-pill mt-3" size="sm">
                    <i className="bi bi-x-circle me-1"></i> Cancel Order
                  </Button>
                )}
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default TrackingPage;
