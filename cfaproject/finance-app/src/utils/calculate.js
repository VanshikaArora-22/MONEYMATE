// SIP future value
export function sipFutureValue(monthly, years, ratePercent) {
    const r = ratePercent / 12 / 100;
    const n = years * 12;
    if (r === 0) return monthly * n;
    return monthly * ((Math.pow(1 + r, n) - 1) / r) * (1 + r);
  }
  
  // Compound interest (lumpsum)
  export function compoundInterest(principal, years, rate) {
    return principal * Math.pow(1 + rate / 100, years);
  }
  
  // CAGR
  export function cagr(startValue, endValue, years) {
    if (startValue <= 0 || years <= 0) return 0;
    return (Math.pow(endValue / startValue, 1 / years) - 1) * 100;
  }
  
  // EMI
  export function emi(principal, annualRate, years) {
    const r = annualRate / 12 / 100;
    const n = years * 12;
    if (r === 0) return principal / n;
    return (principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
  }
  
  // Simple income tax (India, new regime FY 24-25, simplified)
  export function incomeTax(income) {
    let tax = 0;
    if (income <= 300000) tax = 0;
    else if (income <= 700000) tax = (income - 300000) * 0.05;
    else if (income <= 1000000) tax = 20000 + (income - 700000) * 0.1;
    else if (income <= 1200000) tax = 50000 + (income - 1000000) * 0.15;
    else if (income <= 1500000) tax = 80000 + (income - 1200000) * 0.2;
    else tax = 140000 + (income - 1500000) * 0.3;
    return tax;
  }