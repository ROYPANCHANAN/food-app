import { PaymentDetails } from "../types";

export const processCardPayment = async (
  paymentDetails: PaymentDetails
): Promise<{
  success: boolean;
  transactionId: string;
  message: string;
}> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        transactionId:
          "txn_" +
          Date.now() +
          "_" +
          Math.random().toString(36).substr(2, 9),
        message:
          "Payment of $" +
          paymentDetails.amount.toFixed(2) +
          " processed successfully!",
      });
    }, 1500);
  });
};

export const validateCardNumber = (cardNumber: string): boolean => {
  const cleaned = cardNumber.replace(/\s/g, "");
  if (!/^\d{16}$/.test(cleaned)) return false;
  let sum = 0;
  let isEven = false;
  for (let i = cleaned.length - 1; i >= 0; i--) {
    let digit = parseInt(cleaned.charAt(i), 10);
    if (isEven) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }
    sum += digit;
    isEven = !isEven;
  }
  return sum % 10 === 0;
};

export const validateExpiryDate = (expiry: string): boolean => {
  const [month, year] = expiry.split("/");
  if (!month || !year) return false;
  const monthNum = parseInt(month, 10);
  const yearNum = parseInt(year, 10);
  const now = new Date();
  const currentYear = now.getFullYear() % 100;
  const currentMonth = now.getMonth() + 1;
  if (monthNum < 1 || monthNum > 12) return false;
  if (yearNum < currentYear || yearNum > currentYear + 10) return false;
  if (yearNum === currentYear && monthNum < currentMonth) return false;
  return true;
};

export const validateCVV = (cvv: string): boolean => {
  return /^\d{3,4}$/.test(cvv);
};

export const formatCardNumber = (value: string): string => {
  const cleaned = value.replace(/\D/g, "").substring(0, 16);
  const groups = cleaned.match(/.{1,4}/g);
  return groups ? groups.join(" ") : "";
};

export const formatExpiryDate = (value: string): string => {
  const cleaned = value.replace(/\D/g, "").substring(0, 4);
  if (cleaned.length >= 3) {
    return cleaned.substring(0, 2) + "/" + cleaned.substring(2);
  }
  return cleaned;
};

export const createPaymentIntent = async (
  amount: number
): Promise<{ clientSecret: string }> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        clientSecret:
          "pi_" +
          Date.now() +
          "_secret_" +
          Math.random().toString(36).substr(2, 9),
      });
    }, 1000);
  });
};
