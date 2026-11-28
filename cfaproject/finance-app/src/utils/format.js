export function inr(num) {
    return "₹" + Number(num).toLocaleString("en-IN", { maximumFractionDigits: 0 });
  }
  
  export function shortNum(num) {
    if (num >= 10000000) return (num / 10000000).toFixed(2) + " Cr";
    if (num >= 100000) return (num / 100000).toFixed(2) + " L";
    if (num >= 1000) return (num / 1000).toFixed(1) + " K";
    return num.toString();
  }
  
  export function today() {
    return new Date().toISOString().split("T")[0];
  }