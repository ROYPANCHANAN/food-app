import React, { useState } from "react";
import {
  Container,
  Row,
  Col,
  Card,
  Form,
  Button,
  ListGroup,
  Image,
  Badge,
  Alert,
  Modal,
} from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { DeliveryAddress } from "../types";
import {
  processCardPayment,
  validateCardNumber,
  validateExpiryDate,
  validateCVV,
  formatCardNumber,
  formatExpiryDate,
} from "../services/paymentService";

const CheckoutPage: React.FC = () => {
  const navigate = useNavigate();
  const {
    items,
    subtotal,
    deliveryFee,
    tax,
    total,
    deliveryOption,
    paymentMethod,
    restaurantNote,
    setDeliveryOption,
    setPaymentMethod,
    setDeliveryAddress,
    setRestaurantNote,
    clearCart,
  } = useCart();

  const [step, setStep] = useState(1);
  const [showSuccess, setShowSuccess] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState("");

  const [cardNumber, setCardNumber] = useState("");
  const [expiryDate, setExpiryDate] = useState("");
  const [cvv, setCvv] = useState("");
  const [cardName, setCardName] = useState("");

  const [addressForm, setAddressForm] = useState<DeliveryAddress>({
    id: "addr_1",
    label: "Home",
    street: "",
    city: "",
    zipCode: "",
    instructions: "",
    isDefault: true,
  });

  const deliveryOptions = [
    { value: "standard" as const, label: "Standard", price: 2.99, time: "30-40 min", icon: "??", desc: "Regular delivery" },
    { value: "express" as const, label: "Express", price: 5.99, time: "15-20 min", icon: "?", desc: "Fast & priority" },
    { value: "scheduled" as const, label: "Scheduled", price: 1.99, time: "Pick time", icon: "??", desc: "Plan ahead" },
  ];

  const handlePlaceOrder = async () => {
    if (items.length === 0) return;
    setProcessing(true);
    setError("");

    try {
      if (paymentMethod === "card") {
        if (!cardNumber || !expiryDate || !cvv || !cardName)
          throw new Error("Please fill in all payment details");
        if (!validateCardNumber(cardNumber))
          throw new Error("Invalid card number");
        if (!validateExpiryDate(expiryDate))
          throw new Error("Invalid expiry date");
        if (!validateCVV(cvv)) throw new Error("Invalid CVV");
        const result = await processCardPayment({
          amount: total,
          currency: "USD",
          description: "FoodieAI Order",
        });
        if (!result.success) throw new Error(result.message);
      }
      setShowSuccess(true);
      setTimeout(() => {
        clearCart();
        navigate("/tracking");
      }, 3000);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setProcessing(false);
    }
  };

  if (items.length === 0 && !showSuccess) {
    return (
      <div
        className="min-vh-100 d-flex align-items-center justify-content-center"
        style={{
          background: "linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)",
        }}
      >
        <div className="text-center">
          <i
            className="bi bi-cart-x"
            style={{ fontSize: "5rem", color: "#ccc" }}
          ></i>
          <h3 className="text-muted mt-3">Your cart is empty</h3>
          <p className="text-muted">Add some items before checking out</p>
          <Button
            variant="primary"
            className="rounded-pill px-4"
            onClick={() => navigate("/menu")}
          >
            Browse Menu
          </Button>
        </div>
      </div>
    );
  }

  const fmtPrice = (val: number) => "$" + val.toFixed(2);

  return (
    <div
      className="min-vh-100 pt-5"
      style={{
        background: "linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)",
      }}
    >
      <Container className="py-4">
        <div className="text-center mb-4 pt-4">
          <h1 className="fw-bold">
            Checkout{" "}
            <span
              style={{
                background:
                  "linear-gradient(90deg, #667eea 0%, #764ba2 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              & Order
            </span>
          </h1>
          <p className="text-muted">Almost there! Let's get your food on the way.</p>
        </div>

        <div className="d-flex justify-content-center mb-5">
          {["Cart Review", "Delivery", "Payment"].map((label, idx) => (
            <div key={idx} className="d-flex align-items-center">
              <div
                className={
                  "d-flex align-items-center justify-content-center rounded-circle fw-bold " +
                  (step >= idx + 1 ? "text-white" : "text-muted bg-light")
                }
                style={{
                  width: "40px",
                  height: "40px",
                  background:
                    step >= idx + 1
                      ? "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
                      : "#e9ecef",
                  transition: "all 0.3s ease",
                }}
              >
                {step > idx + 1 ? "?" : idx + 1}
              </div>
              {idx < 2 && (
                <div
                  style={{
                    width: "60px",
                    height: "3px",
                    background:
                      step > idx + 1
                        ? "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
                        : "#e9ecef",
                    margin: "0 8px",
                  }}
                />
              )}
            </div>
          ))}
        </div>

        <Row className="g-4">
          <Col lg={8}>
            {step === 1 && (
              <Card
                className="border-0 shadow-sm"
                style={{ borderRadius: "16px" }}
              >
                <Card.Body className="p-4">
                  <h4 className="fw-bold mb-4">
                    <i
                      className="bi bi-cart-check me-2"
                      style={{ color: "#667eea" }}
                    ></i>
                    Review Your Order
                  </h4>
                  <ListGroup variant="flush">
                    {items.map((cartItem) => (
                      <ListGroup.Item
                        key={cartItem.item.id}
                        className="px-0"
                      >
                        <Row className="align-items-center">
                          <Col xs={2}>
                            <Image
                              src={cartItem.item.image}
                              alt={cartItem.item.name}
                              rounded
                              style={{
                                width: "100%",
                                height: "60px",
                                objectFit: "cover",
                              }}
                            />
                          </Col>
                          <Col xs={4}>
                            <h6 className="fw-bold mb-0">
                              {cartItem.item.name}
                            </h6>
                            <small className="text-muted">
                              {fmtPrice(cartItem.item.price)} each
                            </small>
                          </Col>
                          <Col xs={3} className="text-center">
                            <span className="fw-bold">
                              Qty: {cartItem.quantity}
                            </span>
                          </Col>
                          <Col xs={3} className="text-end">
                            <span
                              className="fw-bold"
                              style={{ color: "#667eea" }}
                            >
                              {fmtPrice(
                                cartItem.item.price * cartItem.quantity
                              )}
                            </span>
                          </Col>
                        </Row>
                      </ListGroup.Item>
                    ))}
                  </ListGroup>
                  <Form.Group className="mt-3">
                    <Form.Label className="fw-bold">
                      <i className="bi bi-chat-text me-1"></i> Special
                      Instructions
                    </Form.Label>
                    <Form.Control
                      as="textarea"
                      rows={2}
                      placeholder="Any special requests for the restaurant?"
                      value={restaurantNote}
                      onChange={(e) => setRestaurantNote(e.target.value)}
                      className="rounded-3"
                    />
                  </Form.Group>
                  <div className="d-flex justify-content-end mt-4">
                    <Button
                      variant="primary"
                      className="rounded-pill px-5 py-2 fw-bold"
                      style={{
                        background:
                          "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                        border: "none",
                      }}
                      onClick={() => setStep(2)}
                    >
                      Continue to Delivery{" "}
                      <i className="bi bi-arrow-right ms-1"></i>
                    </Button>
                  </div>
                </Card.Body>
              </Card>
            )}

            {step === 2 && (
              <Card
                className="border-0 shadow-sm"
                style={{ borderRadius: "16px" }}
              >
                <Card.Body className="p-4">
                  <h4 className="fw-bold mb-4">
                    <i
                      className="bi bi-truck me-2"
                      style={{ color: "#667eea" }}
                    ></i>
                    Delivery Options
                  </h4>
                  <div className="mb-4">
                    <h6 className="fw-bold mb-3">Choose Delivery Time</h6>
                    <Row className="g-2">
                      {deliveryOptions.map((opt) => (
                        <Col md={4} key={opt.value}>
                          <Card
                            className={
                              "border-2 cursor-pointer " +
                              (deliveryOption === opt.value
                                ? "border-primary"
                                : "")
                            }
                            style={{
                              borderRadius: "12px",
                              cursor: "pointer",
                              borderColor:
                                deliveryOption === opt.value
                                  ? "#667eea"
                                  : "#e9ecef",
                              background:
                                deliveryOption === opt.value
                                  ? "#f0f0ff"
                                  : "#fff",
                            }}
                            onClick={() => setDeliveryOption(opt.value)}
                          >
                            <Card.Body className="text-center p-3">
                              <div style={{ fontSize: "2rem" }}>
                                {opt.icon}
                              </div>
                              <h6 className="fw-bold mt-2 mb-0">
                                {opt.label}
                              </h6>
                              <small className="text-muted d-block">
                                {opt.time}
                              </small>
                              <span
                                className="fw-bold"
                                style={{ color: "#667eea" }}
                              >
                                {fmtPrice(opt.price)}
                              </span>
                            </Card.Body>
                          </Card>
                        </Col>
                      ))}
                    </Row>
                  </div>
                  <div className="mb-4">
                    <h6 className="fw-bold mb-3">
                      <i className="bi bi-geo-alt me-1"></i> Delivery Address
                    </h6>
                    <Row className="g-2">
                      <Col md={6}>
                        <Form.Control
                          type="text"
                          placeholder="Street Address"
                          value={addressForm.street}
                          onChange={(e) =>
                            setAddressForm({
                              ...addressForm,
                              street: e.target.value,
                            })
                          }
                          className="rounded-3"
                        />
                      </Col>
                      <Col md={3}>
                        <Form.Control
                          type="text"
                          placeholder="City"
                          value={addressForm.city}
                          onChange={(e) =>
                            setAddressForm({
                              ...addressForm,
                              city: e.target.value,
                            })
                          }
                          className="rounded-3"
                        />
                      </Col>
                      <Col md={3}>
                        <Form.Control
                          type="text"
                          placeholder="ZIP Code"
                          value={addressForm.zipCode}
                          onChange={(e) =>
                            setAddressForm({
                              ...addressForm,
                              zipCode: e.target.value,
                            })
                          }
                          className="rounded-3"
                        />
                      </Col>
                      <Col md={12}>
                        <Form.Control
                          type="text"
                          placeholder="Delivery instructions (optional)"
                          value={addressForm.instructions}
                          onChange={(e) =>
                            setAddressForm({
                              ...addressForm,
                              instructions: e.target.value,
                            })
                          }
                          className="rounded-3"
                        />
                      </Col>
                    </Row>
                  </div>
                  <div className="d-flex justify-content-between">
                    <Button
                      variant="outline-secondary"
                      className="rounded-pill px-4"
                      onClick={() => setStep(1)}
                    >
                      <i className="bi bi-arrow-left me-1"></i> Back
                    </Button>
                    <Button
                      variant="primary"
                      className="rounded-pill px-5 py-2 fw-bold"
                      style={{
                        background:
                          "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                        border: "none",
                      }}
                      onClick={() => {
                        setDeliveryAddress(addressForm);
                        setStep(3);
                      }}
                      disabled={
                        !addressForm.street ||
                        !addressForm.city ||
                        !addressForm.zipCode
                      }
                    >
                      Continue to Payment{" "}
                      <i className="bi bi-arrow-right ms-1"></i>
                    </Button>
                  </div>
                </Card.Body>
              </Card>
            )}

            {step === 3 && (
              <Card
                className="border-0 shadow-sm"
                style={{ borderRadius: "16px" }}
              >
                <Card.Body className="p-4">
                  <h4 className="fw-bold mb-4">
                    <i
                      className="bi bi-credit-card me-2"
                      style={{ color: "#667eea" }}
                    ></i>
                    Payment Method
                  </h4>
                  <div className="mb-4">
                    <h6 className="fw-bold mb-3">Select Payment</h6>
                    <div className="d-flex gap-3">
                      <Card
                        className={
                          "border-2 flex-fill cursor-pointer " +
                          (paymentMethod === "card" ? "border-primary" : "")
                        }
                        style={{
                          borderRadius: "12px",
                          cursor: "pointer",
                          borderColor:
                            paymentMethod === "card" ? "#667eea" : "#e9ecef",
                          background:
                            paymentMethod === "card" ? "#f0f0ff" : "#fff",
                        }}
                        onClick={() => setPaymentMethod("card")}
                      >
                        <Card.Body className="text-center p-3">
                          <div style={{ fontSize: "2rem" }}>??</div>
                          <h6 className="fw-bold mt-2 mb-0">
                            Credit/Debit Card
                          </h6>
                          <small className="text-muted">
                            Secure payment via Stripe
                          </small>
                        </Card.Body>
                      </Card>
                      <Card
                        className={
                          "border-2 flex-fill cursor-pointer " +
                          (paymentMethod === "cod" ? "border-primary" : "")
                        }
                        style={{
                          borderRadius: "12px",
                          cursor: "pointer",
                          borderColor:
                            paymentMethod === "cod" ? "#667eea" : "#e9ecef",
                          background:
                            paymentMethod === "cod" ? "#f0f0ff" : "#fff",
                        }}
                        onClick={() => setPaymentMethod("cod")}
                      >
                        <Card.Body className="text-center p-3">
                          <div style={{ fontSize: "2rem" }}>??</div>
                          <h6 className="fw-bold mt-2 mb-0">
                            Cash on Delivery
                          </h6>
                          <small className="text-muted">
                            Pay when you receive
                          </small>
                        </Card.Body>
                      </Card>
                    </div>
                  </div>
                  {paymentMethod === "card" && (
                    <div className="mb-4">
                      <h6 className="fw-bold mb-3">Card Details</h6>
                      <Row className="g-3">
                        <Col md={12}>
                          <Form.Label className="small fw-bold">
                            Cardholder Name
                          </Form.Label>
                          <Form.Control
                            type="text"
                            placeholder="John Doe"
                            value={cardName}
                            onChange={(e) => setCardName(e.target.value)}
                            className="rounded-3"
                          />
                        </Col>
                        <Col md={12}>
                          <Form.Label className="small fw-bold">
                            Card Number
                          </Form.Label>
                          <Form.Control
                            type="text"
                            placeholder="4242 4242 4242 4242"
                            value={cardNumber}
                            onChange={(e) =>
                              setCardNumber(formatCardNumber(e.target.value))
                            }
                            maxLength={19}
                            className="rounded-3"
                          />
                        </Col>
                        <Col md={6}>
                          <Form.Label className="small fw-bold">
                            Expiry Date
                          </Form.Label>
                          <Form.Control
                            type="text"
                            placeholder="MM/YY"
                            value={expiryDate}
                            onChange={(e) =>
                              setExpiryDate(formatExpiryDate(e.target.value))
                            }
                            maxLength={5}
                            className="rounded-3"
                          />
                        </Col>
                        <Col md={6}>
                          <Form.Label className="small fw-bold">
                            CVV
                          </Form.Label>
                          <Form.Control
                            type="text"
                            placeholder="123"
                            value={cvv}
                            onChange={(e) =>
                              setCvv(
                                e.target.value
                                  .replace(/\D/g, "")
                                  .substring(0, 4)
                              )
                            }
                            maxLength={4}
                            className="rounded-3"
                          />
                        </Col>
                      </Row>
                    </div>
                  )}
                  {error && (
                    <Alert variant="danger" className="rounded-3">
                      {error}
                    </Alert>
                  )}
                  <div className="d-flex justify-content-between">
                    <Button
                      variant="outline-secondary"
                      className="rounded-pill px-4"
                      onClick={() => setStep(2)}
                    >
                      <i className="bi bi-arrow-left me-1"></i> Back
                    </Button>
                    <Button
                      variant="primary"
                      className="rounded-pill px-5 py-2 fw-bold"
                      style={{
                        background:
                          "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                        border: "none",
                      }}
                      onClick={handlePlaceOrder}
                      disabled={processing}
                    >
                      {processing ? (
                        <>
                          <span
                            className="spinner-border spinner-border-sm me-2"
                            role="status"
                          ></span>
                          Processing...
                        </>
                      ) : (
                        <>
                          <i className="bi bi-lock-fill me-2"></i>
                          Place Order - {fmtPrice(total)}
                        </>
                      )}
                    </Button>
                  </div>
                </Card.Body>
              </Card>
            )}
          </Col>

          <Col lg={4}>
            <Card
              className="border-0 shadow-sm sticky-top"
              style={{ borderRadius: "16px", top: "100px" }}
            >
              <Card.Body className="p-4">
                <h5 className="fw-bold mb-4">
                  <i
                    className="bi bi-receipt me-2"
                    style={{ color: "#667eea" }}
                  ></i>
                  Order Summary
                </h5>
                <div className="mb-3">
                  {items.map((cartItem) => (
                    <div
                      key={cartItem.item.id}
                      className="d-flex justify-content-between align-items-center mb-2"
                    >
                      <div className="d-flex align-items-center">
                        <Badge bg="light" text="dark" className="me-2">
                          {cartItem.quantity}x
                        </Badge>
                        <small className="fw-medium">
                          {cartItem.item.name}
                        </small>
                      </div>
                      <small className="fw-bold">
                        {fmtPrice(
                          cartItem.item.price * cartItem.quantity
                        )}
                      </small>
                    </div>
                  ))}
                </div>
                <hr />
                <div className="d-flex justify-content-between mb-2">
                  <small className="text-muted">Subtotal</small>
                  <small>{fmtPrice(subtotal)}</small>
                </div>
                <div className="d-flex justify-content-between mb-2">
                  <small className="text-muted">Delivery</small>
                  <small>{fmtPrice(deliveryFee)}</small>
                </div>
                <div className="d-flex justify-content-between mb-2">
                  <small className="text-muted">Tax (8%)</small>
                  <small>{fmtPrice(tax)}</small>
                </div>
                <hr />
                <div className="d-flex justify-content-between">
                  <strong>Total</strong>
                  <strong className="price-tag" style={{ fontSize: "1.3rem" }}>
                    {fmtPrice(total)}
                  </strong>
                </div>
                <div
                  className="mt-3 p-3 rounded-3"
                  style={{ background: "#f8f9fe" }}
                >
                  <small className="text-muted d-block mb-1">
                    <i
                      className="bi bi-shield-check me-1"
                      style={{ color: "#28a745" }}
                    ></i>{" "}
                    Secure checkout
                  </small>
                  <small className="text-muted d-block">
                    <i
                      className="bi bi-arrow-return-left me-1"
                      style={{ color: "#667eea" }}
                    ></i>{" "}
                    Easy cancellation within 5 min
                  </small>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>

      <Modal show={showSuccess} centered backdrop="static" keyboard={false}>
        <Modal.Body className="text-center p-5">
          <div
            className="d-inline-flex align-items-center justify-content-center rounded-circle mb-4"
            style={{
              width: "80px",
              height: "80px",
              background: "#d4edda",
              fontSize: "3rem",
            }}
          >
            ?
          </div>
          <h3 className="fw-bold mb-2">Order Placed Successfully! ??</h3>
          <p className="text-muted mb-4">
            Your delicious food is being prepared. You'll receive a confirmation
            shortly.
          </p>
          <div className="spinner-border text-primary mb-3" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="small text-muted">Redirecting to tracking...</p>
        </Modal.Body>
      </Modal>
    </div>
  );
};

export default CheckoutPage;


