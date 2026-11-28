export const scenarios = [
  {
    id: "s1",
    title: "The Market Crash Panic",
    situation: "You have ₹50,000 invested in a Nifty 50 index fund. The market suddenly crashes by 15% in a week. News channels are screaming 'Recession is coming!'. Your portfolio is now ₹42,500. What do you do?",
    options: [
      { text: "Sell everything before I lose more money", outcome: -1, explanation: "You locked in a 15% loss. Markets historically recover. Selling in panic is the #1 mistake retail investors make." },
      { text: "Hold and do nothing", outcome: 0, explanation: "Holding is okay, but you missed a golden opportunity. SIP investors who buy in crashes usually come out much richer." },
      { text: "Start a SIP right now to buy at lower prices", outcome: 1, explanation: "Perfect! Buying when others are panicking is how wealth is built. 'Be greedy when others are fearful'." }
    ]
  },
  {
    id: "s2",
    title: "The Hot Stock Tip (FOMO)",
    situation: "A stock you saw on Twitter is up 40% in just 3 days. Everyone is saying it will double your money by next week. You have ₹20,000 free cash. What do you do?",
    options: [
      { text: "Put all ₹20,000 in immediately", outcome: -1, explanation: "Classic FOMO (Fear Of Missing Out). Sharp rallies are often followed by sharp corrections. You might become the 'exit liquidity' for smart investors." },
      { text: "Ignore it completely", outcome: 0, explanation: "Ignoring is safe but you didn't learn anything. A better approach is to research the company's financials." },
      { text: "Do research first, then invest a small amount if it's a good company", outcome: 1, explanation: "Balanced! Check the P/E ratio, company profits, and debt. Never invest based on social media hype alone." }
    ]
  },
  {
    id: "s3",
    title: "The Sudden Bonus",
    situation: "You received a ₹1 Lakh bonus from your job. You have no emergency fund, and you want to start investing in the stock market today. What is your first step?",
    options: [
      { text: "Put the entire ₹1 Lakh into high-growth stocks", outcome: -1, explanation: "Very dangerous. Without an emergency fund, a personal crisis (like medical issues) might force you to sell these stocks at a loss." },
      { text: "Save 6 months of expenses in a bank FD first, then invest the rest", outcome: 1, explanation: "Correct priority! Emergency fund -> Health Insurance -> Investing. This is the golden sequence of personal finance." },
      { text: "Keep all the money in a savings account", outcome: 0, explanation: "Safe, but inflation (6%) will eat your money's value while savings accounts give only 3%." }
    ]
  },
  {
    id: "s4",
    title: "The Mutual Fund Dilemma",
    situation: "You have a goal to buy a car in 1 year. You have ₹2 Lakhs saved. A friend suggests investing this in a Small-Cap Equity Mutual Fund for high returns. What do you do?",
    options: [
      { text: "Invest in the Small-Cap fund for 20% returns", outcome: -1, explanation: "Never invest short-term money in equity. Small-caps are highly volatile. If the market crashes in 6 months, you won't be able to buy the car." },
      { text: "Put it in a Liquid Fund or Fixed Deposit", outcome: 1, explanation: "Correct! Debt instruments are perfect for short-term goals. You protect your capital for the car." },
      { text: "Put it in Crypto", outcome: -1, explanation: "Crypto is extremely volatile. For a 1-year goal, this is essentially gambling. You could lose 50% of your money." }
    ]
  }
];