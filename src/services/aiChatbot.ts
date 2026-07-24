import { ChatMessage, CartItem } from "../types";

const commonResponses: Record<string, string> = {
  "hello|hi|hey|greetings":
    "Hello! Welcome to FoodieAI! ??? I'm your AI assistant. I can help you browse our menu, place orders, track deliveries, or recommend dishes. What would you like to know?",
  "menu|food|dishes|what do you have":
    "Here's our premium selection:\n\n?? **Pizza** - Margherita $14.99, Mushroom Truffle $17.99\n?? **Salads** - Caesar $12.99, Buddha Bowl $13.99\n?? **Asian** - Korean BBQ Bowl $16.99, Pad Thai $14.99, Green Curry $15.99\n?? **Sushi** - Sushi Platter $28.99\n?? **Burgers** - Wagyu Beef Burger $22.99\n?? **Indian** - Chicken Tikka Masala $16.99\n?? **Italian** - Truffle Risotto $18.99\n?? **American** - BBQ Ribs $21.99\n?? **Seafood** - Poke Bowl $19.99, Lobster Mac $24.99\n?? **Desserts** - Tiramisu $8.99, Matcha Cheesecake $9.99\n\nWhat sounds good to you? ??",
  "delivery|deliver|shipping|arrive":
    "We offer three delivery options:\n?? **Standard Delivery** - $2.99 (30-40 min)\n? **Express Delivery** - $5.99 (15-20 min)\n?? **Scheduled Delivery** - $1.99 (choose your time)\n\nAll deliveries are contactless and tracked in real-time!",
  "payment|pay|card|cash":
    "We accept:\n?? **Credit/Debit Cards** (secure online payment via Stripe)\n?? **Cash on Delivery**\n\nAll online payments are encrypted and fully secure!",
  "recommend|suggestion|best|popular":
    "Our most popular dishes right now:\n? **Wagyu Beef Burger** ($22.99)\n? **Truffle Mushroom Risotto** ($18.99)\n? **Sushi Platter** ($28.99)\n? **Chicken Tikka Masala** ($16.99)\n? **Tiramisu** ($8.99)\n\nAny of these sound amazing? I'd personally recommend the Truffle Risotto! ??",
  "price|cost|expensive|cheap":
    "Our price range:\n?? **Budget-friendly** - Desserts & Salads ($8.99 - $13.99)\n?? **Mid-range** - Main dishes ($14.99 - $19.99)\n?? **Premium** - Wagyu Burger, Lobster Mac ($21.99 - $28.99)\n\nGreat value across all options!",
  "vegetarian|vegan|diet|healthy|gluten":
    "We have great options for you:\n?? **Vegetarian**: Margherita Pizza, Caesar Salad, Truffle Risotto, Mushroom Pizza, Buddha Bowl\n?? **Vegan**: Buddha Bowl\n?? **Gluten-Free**: Risotto, Poke Bowl, Green Curry, Tikka Masala, Buddha Bowl\n\nAll dietary needs are clearly marked in our menu!",
  "hours|open|time|when":
    "We're open:\n?? **Monday-Friday**: 10:00 AM - 11:00 PM\n?? **Saturday-Sunday**: 9:00 AM - 12:00 AM\n\nWe deliver 7 days a week!",
  "contact|phone|email|support":
    "You can reach us:\n?? **Phone**: +1 (555) 123-4567\n?? **Email**: support@foodieai.com\n?? **Live Chat**: Available 24/7",
  "discount|offer|deal|coupon|promo":
    "Current offers:\n?? **First Order** - Get 20% off with code: WELCOME20\n?? **Orders over $50** - Free Express Delivery\n?? **Refer a Friend** - Both get $10 off!\n\nSubscribe to our newsletter for exclusive deals!",
  "track|order|where|status":
    "You can track your order in real-time through the Order Tracking section! You'll receive updates when:\n? Order is confirmed\n????? Restaurant starts preparing\n?? Driver picks up your order\n?? Order is delivered\n\nYou'll also get SMS notifications!",
  "thank|thanks|appreciate":
    "You're most welcome! ?? Enjoy your meal! Is there anything else I can help you with?",
  "bye|goodbye|see you":
    "Goodbye! Thanks for chatting with FoodieAI! ??? Have a delicious day! Come back anytime! ??",
  "cancel|refund|return":
    "To cancel or modify an order, please contact us ASAP at +1 (555) 123-4567 or email support@foodieai.com. Orders can be cancelled within 5 minutes of placement for full refund.",
  "chef|who makes|cook|kitchen":
    "Our talented team of Executive Chefs includes:\n????? Chef Marco (Italian & Pizza specialist)\n????? Chef Sakura (Sushi & Japanese cuisine)\n????? Chef Priya (Indian & Asian fusion)\n\nAll dishes are crafted with premium, locally-sourced ingredients!",
  "spicy|spice|hot|mild":
    "We categorize our dishes by spice level:\n?? **Mild**: Pizza, Risotto, Poke Bowl, Sushi, Caesar Salad, Desserts\n??? **Medium**: Wagyu Burger, Tikka Masala, BBQ Ribs, Pad Thai\n?? **Hot**: Korean BBQ Bowl, Thai Green Curry\n\nPrefer it milder or spicier? Just ask and we can customize!",
};

interface AIResponse {
  message: string;
  options?: string[];
}

function getRandomDefaultMessages(): string[] {
  return [
    "I'm not sure about that. Would you like to browse our menu, check delivery options, or hear today's specials?",
    "Great question! I can help with menu recommendations, placing orders, or tracking deliveries. What would you like?",
    "Let me help you! You can ask me about our menu items, prices, delivery options, or dietary needs.",
  ];
}

export function generateAIResponse(
  userMessage: string,
  cart?: CartItem[]
): AIResponse {
  const lowerMessage = userMessage.toLowerCase();

  for (const [patterns, response] of Object.entries(commonResponses)) {
    const regex = new RegExp(patterns, "i");
    if (regex.test(lowerMessage)) {
      return { message: response };
    }
  }

  if (lowerMessage.includes("spicy") || lowerMessage.includes("hot")) {
    return {
      message:
        "Our spiciest dishes are the **Spicy Korean BBQ Bowl** and **Thai Green Curry**! Both pack a punch ??. Would you like to add either to your order?",
      options: ["Add Korean BBQ Bowl", "Add Thai Green Curry", "Show me the menu"],
    };
  }

  if (
    lowerMessage.includes("sweet") ||
    lowerMessage.includes("dessert") ||
    lowerMessage.includes("chocolate")
  ) {
    return {
      message:
        "Our desserts are heavenly! The **Tiramisu** ($8.99) is our bestseller, and the **Matcha Cheesecake** ($9.99) is a customer favorite too! Want to order one? ??",
      options: ["Order Tiramisu", "Order Matcha Cheesecake", "See all desserts"],
    };
  }

  if (lowerMessage.includes("order") && cart && cart.length > 0) {
    return {
      message:
        "You have " +
        cart.length +
        " item(s) in your cart. Would you like to proceed to checkout?",
      options: ["Proceed to Checkout", "Continue Shopping", "Clear Cart"],
    };
  }

  if (lowerMessage.includes("help") || lowerMessage.includes("support")) {
    return {
      message:
        "I'm here to help! Here's what you can ask me:\n?? **Menu** - Browse dishes and prices\n?? **Delivery** - Options and tracking\n?? **Payment** - Secure payment methods\n? **Recommendations** - Personal favorites\n?? **Contact** - Get in touch with us\n\nWhat would you like to know?",
      options: ["Browse Menu", "Delivery Options", "Today's Specials"],
    };
  }

  const randomMessage =
    getRandomDefaultMessages()[
      Math.floor(Math.random() * getRandomDefaultMessages().length)
    ];
  return {
    message: randomMessage,
    options: [
      "Browse Menu ??",
      "Delivery Info ??",
      "Today's Specials ?",
      "Contact Us ??",
    ],
  };
}

export function generateChatId(): string {
  return "chat_" + Date.now() + "_" + Math.random().toString(36).substr(2, 9);
}

export function createBotMessage(
  text: string,
  options?: string[]
): ChatMessage {
  return {
    id: generateChatId(),
    text,
    sender: "bot",
    timestamp: new Date(),
    options,
  };
}
