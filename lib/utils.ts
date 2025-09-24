import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Approximate USD to INR conversion rate
const USD_TO_INR_RATE = 83;

export function formatPrice(price: string): string {
  if (price === "Free with service") return "Free with service";
  
  // If already in INR format, return as is
  if (price.includes("₹")) return price;
  
  // Handle USD prices
  if (price.includes("$")) {
    // Handle price ranges (e.g., "$0.85 - $3.50")
    if (price.includes("-")) {
      const [min, max] = price.split("-").map(p => parseFloat(p.replace("$", "").trim()));
      const minInr = Math.round(min * USD_TO_INR_RATE);
      const maxInr = Math.round(max * USD_TO_INR_RATE);
      return `₹${minInr} - ₹${maxInr}`;
    }
    
    // Handle single prices with "each" (e.g., "$0.68 each")
    if (price.includes("each")) {
      const priceValue = parseFloat(price.replace("$", "").replace(" each", ""));
      const inrPrice = Math.round(priceValue * USD_TO_INR_RATE);
      return `₹${inrPrice} each`;
    }
    
    // Handle regular prices
    const priceValue = parseFloat(price.replace("$", ""));
    const inrPrice = Math.round(priceValue * USD_TO_INR_RATE);
    return `₹${inrPrice}`;
  }
  
  // Return original price if no conversion needed
  return price;
}
