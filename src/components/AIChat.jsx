import React, { useState, useRef, useEffect } from 'react';
import { Container, Card, Form, Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const AIChat = () => {
  const navigate = useNavigate();
  const { items, addItem } = useCart();
  const [messages, setMessages] = useState([
    {
      id: 'welcome',
      text: '🤖 Hi! I\'m your **FoodieAI** assistant!\n\nI can help you with:\n\n🍕 Menu recommendations & suggestions\n🥗 Dietary advice & calorie info\n📋 Recipe ideas\n🏪 Restaurant recommendations\n🔍 Voice search (coming soon)\n\nHow can I help you today?',
      sender: 'bot',
      options: ['Recommend dishes', 'What\'s popular?', 'Dietary advice', 'Calorie info'],
    },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const foodRecommendations = {
    'pizza': ['Margherita Pizza ($14.99)', 'Pepperoni Pizza ($16.99)', 'Mushroom Truffle Pizza ($17.99)'],
    'burger': ['Classic Burger ($12.99)', 'Wagyu Beef Burger ($22.99)', 'BBQ Chicken Burger ($14.99)'],
    'healthy': ['Greek Salad ($12.99)', 'Quinoa Bowl ($14.99)', 'Buddha Bowl ($13.99)'],
    'dessert': ['Tiramisu ($8.99)', 'Chocolate Lava Cake ($9.99)', 'Matcha Cheesecake ($9.99)'],
    'indian': ['Chicken Tikka Masala ($16.99)', 'Butter Chicken ($17.99)', 'Chicken Biryani ($16.99)'],
    'chinese': ['Kung Pao Chicken ($15.99)', 'Fried Rice ($12.99)', 'Noodles ($11.99)'],
  };

  const handleSend = (text) => {
    if (!text.trim()) return;

    const userMsg = {
      id: Date.now().toString(),
      text: text.trim(),
      sender: 'user',
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const response = generateResponse(text);
      setMessages((prev) => [...prev, response]);
      setIsTyping(false);
    }, 1000 + Math.random() * 500);
  };

  const generateResponse = (text) => {
    const lower = text.toLowerCase();

    if (lower.includes('pizza') || lower.includes('recommend') || lower.includes('suggest')) {
      if (lower.includes('pizza')) {
        return {
          id: Date.now().toString(),
          text: '🍕 Great choice! Here are our top pizzas:\n\n' +
            foodRecommendations.pizza.map((p, i) => `${i + 1}. ${p}`).join('\n') +
            '\n\nAll made with fresh, authentic ingredients! Would you like to add one?',
          sender: 'bot',
          options: ['Add Margherita', 'Add Pepperoni', 'Add Truffle', 'Show menu'],
        };
      }
      return {
        id: Date.now().toString(),
        text: '🌟 Here are my top recommendations:\n\n🔥 **Margherita Pizza** - $14.99 (Classic!)\n🔥 **Wagyu Beef Burger** - $22.99 (Premium!)\n🔥 **Chicken Biryani** - $16.99 (Aromatic!)\n🔥 **Tiramisu** - $8.99 (Dessert!)\n\nWhat sounds good to you?',
        sender: 'bot',
        options: ['Show pizza', 'Show burgers', 'Show desserts', 'Show all'],
      };
    }

    if (lower.includes('popular') || lower.includes('best') || lower.includes('trending')) {
      return {
        id: Date.now().toString(),
        text: '🔥 **Trending Now:**\n\n1. ⭐ **Wagyu Beef Burger** ($22.99) - 4.9★\n2. ⭐ **Chicken Biryani** ($16.99) - 4.9★\n3. ⭐ **Tiramisu** ($8.99) - 4.8★\n4. ⭐ **Butter Chicken** ($17.99) - 4.9★\n5. ⭐ **Kung Pao Chicken** ($15.99) - 4.6★',
        sender: 'bot',
        options: ['Order Wagyu Burger', 'Order Biryani', 'Show all popular'],
      };
    }

    if (lower.includes('diet') || lower.includes('healthy') || lower.includes('calorie') || lower.includes('vegan') || lower.includes('vegetarian')) {
      return {
        id: Date.now().toString(),
        text: '🥗 **Healthy & Dietary Options:**\n\n🌱 **Vegetarian:** Margherita Pizza, Greek Salad, Quinoa Bowl, Veg Biryani\n🌿 **Vegan:** Buddha Bowl, Fresh Salads\n💪 **High Protein:** Grilled Chicken, Paneer Tikka\n🥦 **Low Calorie:** Greek Salad (~250 cal), Quinoa Bowl (~350 cal)\n\nAll dietary needs are clearly marked in our menu!',
        sender: 'bot',
        options: ['Show healthy items', 'Show vegetarian', 'Show vegan', 'Calorie count'],
      };
    }

    if (lower.includes('calorie') || lower.includes('calories')) {
      return {
        id: Date.now().toString(),
        text: '📊 **Calorie Information:**\n\n🥗 Greek Salad - ~250 cal\n🥗 Quinoa Bowl - ~350 cal\n🍕 Margherita Pizza - ~700 cal\n🍔 Classic Burger - ~650 cal\n🍛 Chicken Biryani - ~550 cal\n🍦 Tiramisu - ~350 cal\n🥟 Kung Pao Chicken - ~450 cal\n\nAll our dishes come with detailed nutritional info!',
        sender: 'bot',
        options: ['Show healthy options', 'Show low-cal items', 'Back to menu'],
      };
    }

    if (lower.includes('recipe') || lower.includes('cook') || lower.includes('make')) {
      return {
        id: Date.now().toString(),
        text: '👨‍🍳 **Recipe Suggestions:**\n\nWant to cook at home? Here are some easy recipes:\n\n🍕 **Classic Margherita Pizza** - Fresh mozzarella, basil, tomatoes\n🥗 **Greek Salad** - Feta, olives, cucumber, tomatoes\n🍛 **Quick Biryani** - Basmati rice, spices, your choice of protein\n\nOr save time and let us deliver! 😊',
        sender: 'bot',
        options: ['Order pizza', 'Order salad', 'Show restaurant menu'],
      };
    }

    if (lower.includes('restaurant') || lower.includes('place') || lower.includes('eat')) {
      return {
        id: Date.now().toString(),
        text: '🏪 **Recommended Restaurants:**\n\n1. **Pizza Paradise** ⭐4.8 - Best Italian\n2. **Burger Barn** ⭐4.7 - Premium Burgers\n3. **Biryani Bliss** ⭐4.9 - Authentic Biryani\n4. **Taste of India** ⭐4.8 - Classic Indian\n5. **Dragon Wok** ⭐4.6 - Chinese Specialties\n\nWhich one interests you?',
        sender: 'bot',
        options: ['Pizza Paradise', 'Burger Barn', 'Biryani Bliss', 'Taste of India'],
      };
    }

    if (lower.includes('hello') || lower.includes('hi') || lower.includes('hey')) {
      return {
        id: Date.now().toString(),
        text: '👋 Hello! Welcome to FoodieAI!\n\nI\'m here to help you find the perfect meal. What are you in the mood for today?\n\n🍕 Pizza? 🍔 Burger? 🍛 Biryani? 🥗 Healthy?',
        sender: 'bot',
        options: ['Recommend dishes', 'What\'s popular?', 'Show menu'],
      };
    }

    if (lower.includes('thank')) {
      return {
        id: Date.now().toString(),
        text: '😊 You\'re welcome! Enjoy your meal!\n\nIs there anything else I can help you with?',
        sender: 'bot',
        options: ['Show menu', 'Track order', 'Contact support'],
      };
    }

    // Default response
    return {
      id: Date.now().toString(),
      text: '🤔 I\'m here to help! You can ask me about:\n\n🍕 **Food recommendations** - "Recommend something"\n🥗 **Dietary advice** - "Healthy options"\n📊 **Calorie info** - "Calorie count"\n👨‍🍳 **Recipes** - "Recipe ideas"\n🏪 **Restaurants** - "Best restaurants"\n\nWhat would you like to know?',
      sender: 'bot',
      options: ['Recommend dishes', 'What\'s popular?', 'Dietary advice', 'Calorie info'],
    };
  };

  const handleOptionClick = (option) => {
    handleSend(option);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    handleSend(input);
  };

  return (
    <div style={{ background: '#0f172a', minHeight: '100vh', paddingTop: 80, paddingBottom: 80 }} className="d-flex align-items-center">
      <Container style={{ maxWidth: 800 }}>
        <Card
          className="border-0 shadow-lg"
          style={{
            borderRadius: '20px',
            overflow: 'hidden',
            height: 'calc(100vh - 160px)',
            background: 'rgba(255,255,255,0.05)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            border: '1px solid rgba(255,255,255,0.08)',
          }}
        >
          {/* Header */}
          <Card.Header
            className="text-white py-3 border-0"
            style={{
              background: 'linear-gradient(135deg, #f97316, #ef4444)',
            }}
          >
            <div className="d-flex align-items-center">
              <div
                className="d-flex align-items-center justify-content-center rounded-circle bg-white me-3"
                style={{ width: 42, height: 42 }}
              >
                <span style={{ fontSize: '1.3rem' }}>🤖</span>
              </div>
              <div className="flex-grow-1">
                <h5 className="mb-0 fw-bold">AI Food Assistant</h5>
                <small style={{ opacity: 0.8 }}>
                  <span className="d-inline-block rounded-circle bg-success me-1" style={{ width: 8, height: 8 }}></span>
                  Online • Here to help!
                </small>
              </div>
              <Button
                variant="link"
                className="text-white p-0"
                style={{ textDecoration: 'none', fontSize: '1.2rem' }}
                title="Voice input (coming soon)"
              >
                <i className="bi bi-mic-fill"></i>
              </Button>
            </div>
          </Card.Header>

          {/* Messages */}
          <Card.Body
            className="overflow-auto"
            style={{ background: 'rgba(0,0,0,0.2)', flex: 1 }}
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`d-flex mb-3 ${msg.sender === 'user' ? 'justify-content-end' : 'justify-content-start'}`}
              >
                <div
                  className="p-3"
                  style={{
                    maxWidth: '85%',
                    borderRadius: msg.sender === 'user'
                      ? '18px 18px 4px 18px'
                      : '18px 18px 18px 4px',
                    background: msg.sender === 'user'
                      ? 'linear-gradient(135deg, #f97316, #ef4444)'
                      : 'rgba(255,255,255,0.08)',
                    color: msg.sender === 'user' ? '#fff' : 'rgba(255,255,255,0.9)',
                    boxShadow: '0 2px 10px rgba(0,0,0,0.2)',
                    whiteSpace: 'pre-wrap',
                    border: msg.sender === 'bot' ? '1px solid rgba(255,255,255,0.06)' : 'none',
                  }}
                >
                  <div style={{ fontSize: '0.9rem', lineHeight: 1.6 }}>
                    {msg.text.split('\n').map((line, i) => (
                      <React.Fragment key={i}>
                        {line.includes('**') ? (
                          <span>
                            {line.split(/(\*\*[^*]+\*\*)/).map((part, j) =>
                              part.startsWith('**') && part.endsWith('**')
                                ? <strong key={j}>{part.slice(2, -2)}</strong>
                                : part
                            )}
                          </span>
                        ) : line}
                        {i < msg.text.split('\n').length - 1 && <br />}
                      </React.Fragment>
                    ))}
                  </div>

                  {msg.options && msg.options.length > 0 && msg.sender === 'bot' && (
                    <div className="mt-3 d-flex flex-wrap gap-2">
                      {msg.options.map((option, idx) => (
                        <Button
                          key={idx}
                          size="sm"
                          className="rounded-pill fw-medium"
                          style={{
                            background: 'rgba(249, 115, 22, 0.15)',
                            border: '1px solid rgba(249, 115, 22, 0.3)',
                            color: '#f97316',
                            fontSize: '0.75rem',
                          }}
                          onClick={() => handleOptionClick(option)}
                        >
                          {option}
                        </Button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="d-flex mb-3">
                <div
                  className="p-3"
                  style={{
                    borderRadius: '18px 18px 18px 4px',
                    background: 'rgba(255,255,255,0.08)',
                    border: '1px solid rgba(255,255,255,0.06)',
                  }}
                >
                  <div className="d-flex gap-1">
                    {[0, 0.2, 0.4].map((delay, i) => (
                      <span
                        key={i}
                        className="typing-dot rounded-circle"
                        style={{
                          width: 8,
                          height: 8,
                          background: '#f97316',
                          animation: `typing 1.4s infinite ${delay}s`,
                        }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </Card.Body>

          {/* Input */}
          <Card.Footer className="border-0 p-3" style={{ background: 'rgba(0,0,0,0.3)' }}>
            <Form onSubmit={handleSubmit}>
              <div className="d-flex gap-2">
                <Form.Control
                  type="text"
                  placeholder="Ask me about food, diet, recipes..."
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  className="rounded-pill border-0 px-4 shadow-none"
                  style={{
                    height: 50,
                    fontSize: '0.9rem',
                    background: 'rgba(255,255,255,0.08)',
                    color: '#fff',
                  }}
                />
                <Button
                  type="submit"
                  className="rounded-circle d-flex align-items-center justify-content-center"
                  style={{
                    width: 50,
                    height: 50,
                    background: 'linear-gradient(135deg, #f97316, #ef4444)',
                    border: 'none',
                  }}
                  disabled={!input.trim() || isTyping}
                >
                  <i className="bi bi-send-fill"></i>
                </Button>
              </div>
            </Form>
          </Card.Footer>
        </Card>
      </Container>
    </div>
  );
};

export default AIChat;
