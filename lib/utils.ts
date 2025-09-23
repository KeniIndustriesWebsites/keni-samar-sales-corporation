import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Approximate USD to INR conversion rate
const USD_TO_INR_RATE = 83;

export function convertUSDtoINR(usdPrice: string): string {
  if (usdPrice === "Free with service") return "Free with service";
  
  // Handle price ranges (e.g., "$0.85 - $3.50")
  if (usdPrice.includes("-")) {
    const [min, max] = usdPrice.split("-").map(p => parseFloat(p.replace("$", "").trim()));
    const minInr = Math.round(min * USD_TO_INR_RATE);
    const maxInr = Math.round(max * USD_TO_INR_RATE);
    return `₹${minInr} - ₹${maxInr}`;
  }
  
  // Handle single prices with "each" (e.g., "$0.68 each")
  if (usdPrice.includes("each")) {
    const price = parseFloat(usdPrice.replace("$", "").replace(" each", ""));
    const inrPrice = Math.round(price * USD_TO_INR_RATE);
    return `₹${inrPrice} each`;
  }
  
  // Handle regular prices
  const price = parseFloat(usdPrice.replace("$", ""));
  const inrPrice = Math.round(price * USD_TO_INR_RATE);
  return `₹${inrPrice}`;
}
