import React, { useState } from 'react';
import { Container, Card, Button, Badge } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

const Notifications = () => {
  const navigate = useNavigate();
  const [filter, setFilter] = useState('all');

  const notifications = [
    {
      id: 1,
      type: 'order',
      icon: '🛵',
      title: 'Order Out for Delivery!',
      message: 'Your order #FOOD-001 from Pizza Paradise is out for delivery. ETA: 15 min.',
      time: '5 min ago',
      read: false,
    },
    {
      id: 2,
      type: 'offer',
      icon: '🔥',
      title: 'Special Weekend Offer!',
      message: 'Enjoy 30% OFF on all Biryani orders this weekend. Use code: BIRYANI30',
      time: '1 hour ago',
      read: false,
    },
    {
      id: 3,
      type: 'coupon',
      icon: '🎉',
      title: 'You got a Free Coupon!',
      message: 'Congratulations! You earned a FREE dessert coupon. Valid on next order.',
      time: '3 hours ago',
      read: false,
    },
    {
      id: 4,
      type: 'restaurant',
      icon: '🏪',
      title: 'New Restaurant: Sushi Master',
      message: 'Amazing sushi place just joined FoodieAI! Get 20% OFF on first order.',
      time: '1 day ago',
      read: true,
    },
    {
      id: 5,
      type: 'order',
      icon: '✅',
      title: 'Order Delivered',
      message: 'Your order from Burger Barn has been delivered. Enjoy your meal!',
      time: '2 days ago',
      read: true,
    },
    {
      id: 6,
      type: 'offer',
      icon: '🎁',
      title: 'Refer & Earn $10',
      message: 'Refer a friend and you both get $10 off on your next order!',
      time: '3 days ago',
      read: true,
    },
    {
      id: 7,
      type: 'coupon',
      icon: '💰',
      title: 'Cashback Offer',
      message: 'Get 10% cashback on orders above $30. Max cashback $5.',
      time: '5 days ago',
      read: true,
    },
    {
      id: 8,
      type: 'restaurant',
      icon: '🍕',
      title: 'Pizza Paradise Extended Hours',
      message: 'Pizza Paradise now delivers until 2 AM on weekends! Late night pizza? Yes please!',
      time: '1 week ago',
      read: true,
    },
  ];

  const filtered = filter === 'all'
    ? notifications
    : filter === 'unread'
      ? notifications.filter(n => !n.read)
      : notifications.filter(n => n.type === filter.slice(0, -1));

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div style={{ background: '#0f172a', minHeight: '100vh', paddingTop: 80, paddingBottom: 100, color: '#fff' }}>
      <Container>
        <div className="d-flex justify-content-between align-items-center mb-4">
          <div>
            <h4 className="fw-bold mb-1">Notifications</h4>
            {unreadCount > 0 && (
              <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.85rem', margin: 0 }}>
                {unreadCount} unread notifications
              </p>
            )}
          </div>
          {unreadCount > 0 && (
            <Button
              size="sm"
              className="rounded-pill fw-medium"
              style={{
                background: 'rgba(249, 115, 22, 0.15)',
                border: '1px solid rgba(249, 115, 22, 0.3)',
                color: '#f97316',
                fontSize: '0.75rem',
              }}
            >
              Mark All Read
            </Button>
          )}
        </div>

        {/* Filter tabs */}
        <div className="d-flex gap-2 mb-4 overflow-auto pb-2" style={{ scrollbarWidth: 'none' }}>
          {[
            { id: 'all', label: 'All', count: notifications.length },
            { id: 'unread', label: 'Unread', count: unreadCount },
            { id: 'order', label: 'Orders', count: notifications.filter(n => n.type === 'order').length },
            { id: 'offer', label: 'Offers', count: notifications.filter(n => n.type === 'offer').length },
            { id: 'coupon', label: 'Coupons', count: notifications.filter(n => n.type === 'coupon').length },
          ].map((tab) => (
            <Button
              key={tab.id}
              size="sm"
              className="rounded-pill fw-medium px-3 flex-shrink-0"
              style={{
                background: filter === tab.id ? 'linear-gradient(135deg, #f97316, #ef4444)' : 'rgba(255,255,255,0.08)',
                border: '1px solid ' + (filter === tab.id ? 'transparent' : 'rgba(255,255,255,0.1)'),
                color: filter === tab.id ? '#fff' : 'rgba(255,255,255,0.7)',
              }}
              onClick={() => setFilter(tab.id)}
            >
              {tab.label}
              {tab.count > 0 && (
                <Badge
                  bg=""
                  className="ms-1 rounded-pill"
                  style={{
                    background: filter === tab.id ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0.1)',
                    fontSize: '0.6rem',
                    padding: '2px 6px',
                  }}
                >
                  {tab.count}
                </Badge>
              )}
            </Button>
          ))}
        </div>

        {/* Notifications list */}
        <div className="d-flex flex-column gap-2">
          {filtered.map((notif) => (
            <Card
              key={notif.id}
              className="border-0"
              style={{
                borderRadius: '14px',
                background: notif.read
                  ? 'rgba(255,255,255,0.03)'
                  : 'rgba(249, 115, 22, 0.06)',
                backdropFilter: 'blur(10px)',
                WebkitBackdropFilter: 'blur(10px)',
                border: `1px solid ${notif.read ? 'rgba(255,255,255,0.06)' : 'rgba(249, 115, 22, 0.15)'}`,
                cursor: 'pointer',
                transition: 'transform 0.2s ease',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = 'translateX(5px)')}
              onMouseLeave={(e) => (e.currentTarget.style.transform = 'translateX(0)')}
            >
              <Card.Body className="p-3">
                <div className="d-flex">
                  <div
                    className="d-flex align-items-center justify-content-center rounded-2 me-3 flex-shrink-0"
                    style={{
                      width: 44,
                      height: 44,
                      background: notif.read
                        ? 'rgba(255,255,255,0.06)'
                        : 'linear-gradient(135deg, #f97316, #ef4444)',
                      fontSize: '1.2rem',
                    }}
                  >
                    {notif.icon}
                  </div>
                  <div className="flex-grow-1" style={{ minWidth: 0 }}>
                    <div className="d-flex justify-content-between align-items-start">
                      <h6 className={`fw-bold mb-1 ${notif.read ? '' : ''}`} style={{ fontSize: '0.9rem' }}>
                        {notif.title}
                      </h6>
                      <small style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.7rem', whiteSpace: 'nowrap', marginLeft: 8 }}>
                        {notif.time}
                      </small>
                    </div>
                    <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.8rem', margin: 0, lineHeight: 1.4 }}>
                      {notif.message}
                    </p>
                  </div>
                  {!notif.read && (
                    <div
                      className="rounded-circle flex-shrink-0 ms-2"
                      style={{
                        width: 8,
                        height: 8,
                        background: '#f97316',
                        marginTop: 6,
                      }}
                    />
                  )}
                </div>
              </Card.Body>
            </Card>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-5">
            <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🔔</div>
            <h5 className="fw-bold mb-2">No notifications</h5>
            <p style={{ color: 'rgba(255,255,255,0.4)' }}>You're all caught up!</p>
          </div>
        )}
      </Container>
    </div>
  );
};

export default Notifications;
