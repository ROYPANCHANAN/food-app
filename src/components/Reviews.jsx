import React, { useState } from 'react';
import { Container, Card, Button, Image, Form, Row, Col, Badge } from 'react-bootstrap';

const Reviews = () => {
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [reviewText, setReviewText] = useState('');
  const [selectedImages, setSelectedImages] = useState([]);

  const reviewsData = [
    { id: 1, user: 'Sarah M.', rating: 5, text: 'Absolutely amazing! The food was fresh and delivery was super fast. Will definitely order again!', date: '2 days ago', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=50', images: ['https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=100'] },
    { id: 2, user: 'John D.', rating: 4, text: 'Great quality food. The packaging was excellent and portions were generous.', date: '1 week ago', avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=50' },
    { id: 3, user: 'Emily R.', rating: 5, text: 'The best food delivery experience I\'ve had! The AI recommendations were spot on!', date: '2 weeks ago', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=50', images: ['https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=100', 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=100'] },
    { id: 4, user: 'Mike T.', rating: 4, text: 'Good variety of options. The app is very user-friendly and the tracking feature is great!', date: '3 weeks ago', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50' },
    { id: 5, user: 'Lisa K.', rating: 5, text: 'Love the dark mode and the glassmorphism design. The food is always delicious!', date: '1 month ago', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=50' },
  ];

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    const newImages = files.slice(0, 3).map(file => URL.createObjectURL(file));
    setSelectedImages(prev => [...prev, ...newImages].slice(0, 3));
  };

  const handleSubmitReview = () => {
    if (rating === 0 || !reviewText.trim()) return;
    // In a real app, this would send to an API
    alert('Review submitted! Thank you for your feedback.');
    setRating(0);
    setReviewText('');
    setSelectedImages([]);
  };

  return (
    <div style={{ background: '#0f172a', minHeight: '100vh', paddingTop: 80, paddingBottom: 100, color: '#fff' }}>
      <Container>
        <div className="text-center mb-4">
          <h4 className="fw-bold mb-2">Reviews & Ratings</h4>
          <p style={{ color: 'rgba(255,255,255,0.5)' }}>See what others are saying about FoodieAI</p>
        </div>

        {/* Overall Rating */}
        <Card
          className="border-0 mb-4 text-center"
          style={{
            borderRadius: '16px',
            background: 'rgba(255,255,255,0.05)',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(255,255,255,0.08)',
          }}
        >
          <Card.Body className="p-4">
            <h1 className="fw-bold mb-0" style={{ color: '#ffc107', fontSize: '3rem' }}>4.7</h1>
            <div className="mb-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <i key={star} className="bi bi-star-fill" style={{ color: star <= 4 ? '#ffc107' : 'rgba(255,255,255,0.15)', fontSize: '1.3rem', margin: '0 2px' }}></i>
              ))}
            </div>
            <p style={{ color: 'rgba(255,255,255,0.5)' }}>Based on 500+ reviews</p>
            <div className="d-flex flex-column align-items-center gap-1" style={{ maxWidth: 300, margin: '0 auto' }}>
              {[5, 4, 3, 2, 1].map((star) => (
                <div key={star} className="d-flex align-items-center w-100 gap-2">
                  <span style={{ fontSize: '0.8rem', minWidth: 30, textAlign: 'right', color: 'rgba(255,255,255,0.5)' }}>{star}★</span>
                  <div
                    className="flex-grow-1 rounded-pill overflow-hidden"
                    style={{ height: 8, background: 'rgba(255,255,255,0.08)' }}
                  >
                    <div
                      className="h-100 rounded-pill"
                      style={{
                        width: star === 5 ? '65%' : star === 4 ? '20%' : star === 3 ? '10%' : star === 2 ? '3%' : '2%',
                        background: 'linear-gradient(90deg, #f97316, #ef4444)',
                      }}
                    />
                  </div>
                  <span style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.4)', minWidth: 30 }}>
                    {star === 5 ? '65%' : star === 4 ? '20%' : star === 3 ? '10%' : star === 2 ? '3%' : '2%'}
                  </span>
                </div>
              ))}
            </div>
          </Card.Body>
        </Card>

        {/* Write a Review */}
        <Card
          className="border-0 mb-4"
          style={{
            borderRadius: '16px',
            background: 'rgba(255,255,255,0.05)',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(255,255,255,0.08)',
          }}
        >
          <Card.Body className="p-4">
            <h5 className="fw-bold mb-3">Write a Review</h5>
            <div className="d-flex gap-1 mb-3">
              {[1, 2, 3, 4, 5].map((star) => (
                <i
                  key={star}
                  className={`bi ${star <= (hoverRating || rating) ? 'bi-star-fill' : 'bi-star'}`}
                  style={{
                    color: star <= (hoverRating || rating) ? '#ffc107' : 'rgba(255,255,255,0.2)',
                    fontSize: '1.8rem',
                    cursor: 'pointer',
                    transition: 'color 0.2s ease',
                  }}
                  onMouseEnter={() => setHoverRating(star)}
                  onMouseLeave={() => setHoverRating(0)}
                  onClick={() => setRating(star)}
                />
              ))}
            </div>
            <Form.Control
              as="textarea"
              rows={3}
              placeholder="Share your experience with FoodieAI..."
              value={reviewText}
              onChange={(e) => setReviewText(e.target.value)}
              style={{
                background: 'rgba(255,255,255,0.06)',
                border: '1px solid rgba(255,255,255,0.1)',
                color: '#fff',
                borderRadius: '12px',
                fontSize: '0.9rem',
                marginBottom: 12,
              }}
              className="shadow-none"
            />

            {/* Photo Upload */}
            <div className="mb-3">
              <p className="small fw-medium mb-2" style={{ color: 'rgba(255,255,255,0.6)' }}>
                <i className="bi bi-camera me-1"></i> Upload Food Photos (up to 3)
              </p>
              <div className="d-flex gap-2">
                {selectedImages.map((img, idx) => (
                  <div key={idx} className="position-relative" style={{ width: 80, height: 80 }}>
                    <Image src={img} style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '10px' }} />
                    <Button
                      variant="link"
                      className="position-absolute top-0 end-0 p-0"
                      style={{ color: '#ef4444', fontSize: '0.8rem', textDecoration: 'none' }}
                      onClick={() => setSelectedImages(prev => prev.filter((_, i) => i !== idx))}
                    >
                      <i className="bi bi-x-circle-fill"></i>
                    </Button>
                  </div>
                ))}
                {selectedImages.length < 3 && (
                  <label
                    style={{
                      width: 80,
                      height: 80,
                      borderRadius: '10px',
                      border: '2px dashed rgba(255,255,255,0.15)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer',
                      color: 'rgba(255,255,255,0.3)',
                      fontSize: '1.5rem',
                    }}
                  >
                    <i className="bi bi-plus"></i>
                    <input type="file" accept="image/*" onChange={handleImageUpload} style={{ display: 'none' }} />
                  </label>
                )}
              </div>
            </div>

            <Button
              className="rounded-pill fw-bold px-5"
              style={{
                background: 'linear-gradient(135deg, #f97316, #ef4444)',
                border: 'none',
              }}
              onClick={handleSubmitReview}
              disabled={rating === 0 || !reviewText.trim()}
            >
              <i className="bi bi-send me-1"></i> Submit Review
            </Button>
          </Card.Body>
        </Card>

        {/* Customer Reviews */}
        <h5 className="fw-bold mb-3">Customer Reviews</h5>
        <div className="d-flex flex-column gap-2">
          {reviewsData.map((review) => (
            <Card
              key={review.id}
              className="border-0"
              style={{
                borderRadius: '14px',
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.06)',
              }}
            >
              <Card.Body className="p-3">
                <div className="d-flex align-items-center mb-2">
                  <Image
                    src={review.avatar}
                    roundedCircle
                    style={{ width: 40, height: 40, objectFit: 'cover' }}
                    className="me-2"
                  />
                  <div>
                    <h6 className="fw-bold text-white mb-0" style={{ fontSize: '0.85rem' }}>{review.user}</h6>
                    <small style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.7rem' }}>{review.date}</small>
                  </div>
                  <div className="ms-auto">
                    {[...Array(5)].map((_, i) => (
                      <i key={i} className="bi bi-star-fill" style={{ color: i < review.rating ? '#ffc107' : 'rgba(255,255,255,0.15)', fontSize: '0.7rem' }}></i>
                    ))}
                  </div>
                </div>
                <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.85rem', margin: 0 }}>{review.text}</p>
                {review.images && (
                  <div className="d-flex gap-2 mt-2">
                    {review.images.map((img, idx) => (
                      <Image key={idx} src={img} style={{ width: 60, height: 60, objectFit: 'cover', borderRadius: '8px' }} />
                    ))}
                  </div>
                )}
              </Card.Body>
            </Card>
          ))}
        </div>
      </Container>
    </div>
  );
};

export default Reviews;
