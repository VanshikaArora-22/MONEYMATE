export const modules = [
  {
    id: "m1",
    title: "Foundations",
    description: "The basics every investor must know before starting.",
    icon: "📖",
    color: "#10b981", // Green
    lessons: [
      {
        id: "l1",
        title: "What is the Stock Market?",
        duration: 5,
        content: [
          "The stock market is a public marketplace where shares of publicly held companies are bought and sold. It's like a superstore for company ownership.",
          "When you buy a stock, you are buying a tiny piece (equity) of that company. If the company grows and makes profits, the value of your piece increases.",
          "In India, the two major stock exchanges are NSE (National Stock Exchange) and BSE (Bombay Stock Exchange)."
        ],
        quiz: [
          { q: "What do you actually own when you buy a stock?", options: ["A loan to the company", "A piece of ownership in the company", "A fixed deposit", "Gold reserves"], answer: 1 }
        ],
        externalLinks: [
          { title: "Zerodha Varsity: Introduction to Stock Market", url: "https://zerodha.com/varsity/chapter/introduction/" },
          { title: "SEBI Investor Education", url: "https://investor.sebi.gov.in/" }
        ]
      },
      {
        id: "l2",
        title: "How does an IPO work?",
        duration: 6,
        content: [
          "IPO stands for Initial Public Offering. It is the first time a private company sells its shares to the general public.",
          "Companies do this to raise money for expansion, paying off debt, or general corporate purposes.",
          "After the IPO, the shares get listed on the stock exchange and can be traded freely by anyone."
        ],
        quiz: [
          { q: "What does IPO stand for?", options: ["Initial Private Offering", "Indian Public Organization", "Initial Public Offering", "Internal Profit Option"], answer: 2 }
        ],
        externalLinks: [
          { title: "Zerodha Varsity: IPOs", url: "https://zerodha.com/varsity/chapter/the-ipo-market/" }
        ]
      },
      {
        id: "l3",
        title: "Understanding Indices (Nifty & Sensex)",
        duration: 5,
        content: [
          "An index is a basket of top-performing stocks that represents the overall health of the market.",
          "NIFTY 50 tracks the performance of the top 50 companies listed on the NSE.",
          "SENSEX tracks the top 30 companies listed on the BSE.",
          "If the Nifty goes up, it generally means the top companies are doing well, and investor sentiment is positive."
        ],
        quiz: [
          { q: "How many companies are in the NIFTY 50 index?", options: ["30", "50", "100", "500"], answer: 1 }
        ],
        externalLinks: [
          { title: "NSE India: Nifty 50 Live", url: "https://www.nseindia.com/" }
        ]
      },
      {
        id: "l4",
        title: "Demat Account & Trading Account",
        duration: 4,
        content: [
          "To buy stocks, you need two things: A Demat Account and a Trading Account.",
          "A Trading Account is like a wallet. You put money in it to buy/sell stocks.",
          "A Demat Account is like a digital locker. The stocks you buy are stored here in electronic form.",
          "You can open these online with brokers like Zerodha, Groww, or Upstox."
        ],
        quiz: [
          { q: "Where are your purchased shares stored?", options: ["In your bank account", "In a Demat Account", "In a Trading Account", "On the stock exchange"], answer: 1 }
        ],
        externalLinks: [
          { title: "Zerodha Varsity: Stock Markets Simplified", url: "https://zerodha.com/varsity/chapter/the-stock-market/" }
        ]
      },
      {
        id: "l5",
        title: "Risk vs. Reward: The Golden Rule",
        duration: 6,
        content: [
          "There is no high return without high risk. This is the most fundamental rule of finance.",
          "Savings accounts have almost zero risk, but very low returns.",
          "Stocks have higher risk (price can go down), but historically offer the highest returns over the long term.",
          "Never invest money in the stock market that you might need in the next 1-2 years."
        ],
        quiz: [
          { q: "What is the golden rule of investing?", options: ["High risk, low reward", "No risk, high reward", "Higher potential reward comes with higher risk", "Always borrow money to invest"], answer: 2 }
        ],
        externalLinks: [
          { title: "AMFI: Mutual Funds Basics", url: "https://www.amfiindia.com/investor-corner/knowledge-center/what-are-mutual-funds.html" }
        ]
      }
    ]
  },
  {
    id: "m2",
    title: "Investing Basics",
    description: "Learn how to actually put your money to work.",
    icon: "🎯",
    color: "#3b82f6", // Blue
    lessons: [
      {
        id: "l6",
        title: "What is a Mutual Fund?",
        duration: 6,
        content: [
          "A mutual fund pools money from thousands of investors and invests it in stocks, bonds, or gold.",
          "It is managed by a professional Fund Manager.",
          "It's perfect for beginners because you don't have to pick individual stocks yourself. You buy 'units' of the fund."
        ],
        quiz: [
          { q: "Who manages a mutual fund?", options: ["The Government", "A Fund Manager", "The Stock Exchange", "You"], answer: 1 }
        ],
        externalLinks: [
          { title: "AMFI India: All about Mutual Funds", url: "https://www.amfiindia.com/" }
        ]
      },
      {
        id: "l7",
        title: "What is SIP? (Systematic Investment Plan)",
        duration: 7,
        content: [
          "SIP means investing a fixed amount (e.g., ₹5000) every month into a mutual fund.",
          "It removes the stress of 'timing the market' (trying to buy when prices are lowest).",
          "It uses Rupee Cost Averaging: When the market is down, you buy more units; when it's up, you buy fewer units.",
          "Consistency is the key. Never stop your SIP in a crash."
        ],
        quiz: [
          { q: "What is the main benefit of a SIP?", options: ["Guaranteed returns", "Removes the need to time the market", "Tax-free income", "No risk at all"], answer: 1 }
        ],
        externalLinks: [
          { title: "Groww: What is SIP?", url: "https://groww.in/p/sip-systematic-investment-plan" }
        ]
      },
      {
        id: "l8",
        title: "Power of Compounding",
        duration: 8,
        content: [
          "Compounding is when your returns start generating their own returns. It's a snowball effect.",
          "Example: If you invest ₹10,000 at 12% annual return: Year 1 = ₹11,200. Year 2 = ₹12,544 (not just ₹12,400, because the ₹1,200 interest also earned 12%).",
          "The earlier you start, the more powerful it becomes. A 10-year delay can cut your final wealth in HALF."
        ],
        quiz: [
          { q: "What makes compounding so powerful?", options: ["High interest rates", "Returns generating more returns over time", "Government schemes", "Short term trading"], answer: 1 }
        ],
        externalLinks: [
          { title: "Zerodha Varsity: The Power of Compounding", url: "https://zerodha.com/varsity/chapter/power-of-compounding/" }
        ]
      },
      {
        id: "l9",
        title: "Asset Allocation & Diversification",
        duration: 5,
        content: [
          "Don't put all your eggs in one basket. Diversification means spreading your money across different asset classes.",
          "Typical allocation: Equity (Stocks) for growth, Debt (Bonds/FD) for stability, and Gold for a hedge against inflation.",
          "A common rule of thumb is the '100 minus age' rule. If you are 25, keep 75% in equity and 25% in debt."
        ],
        quiz: [
          { q: "Why do we diversify?", options: ["To get rich quickly", "To reduce overall portfolio risk", "To avoid taxes", "Because brokers force us to"], answer: 1 }
        ],
        externalLinks: [
          { title: "Varsity: Asset Allocation", url: "https://zerodha.com/varsity/chapter/asset-allocation/" }
        ]
      }
    ]
  },
  {
    id: "m3",
    title: "Trading Fundamentals",
    description: "Understand how markets move day-to-day.",
    icon: "📈",
    color: "#f59e0b", // Orange
    lessons: [
      {
        id: "l10",
        title: "Trading vs. Investing",
        duration: 5,
        content: [
          "Investing is buying and holding for years (e.g., 10 years) to build wealth. You focus on the company's long-term growth.",
          "Trading is buying and selling quickly (days or weeks) to profit from short-term price movements.",
          "Trading requires more time, screen-watching, and technical analysis. Investing requires patience and fundamental analysis."
        ],
        quiz: [
          { q: "What is the main difference between trading and investing?", options: ["Trading is safer", "Time horizon (short-term vs long-term)", "Investing needs a special license", "Trading is only for crypto"], answer: 1 }
        ],
        externalLinks: [
          { title: "Zerodha Varsity: Trading Basics", url: "https://zerodha.com/varsity/module/introduction-to-stock-markets/" }
        ]
      },
      {
        id: "l11",
        title: "Candlestick Charts (Red & Green)",
        duration: 6,
        content: [
          "A candlestick shows the open, high, low, and close price of a stock for a specific time period.",
          "Green Candle: The closing price was higher than the opening price (price went up).",
          "Red Candle: The closing price was lower than the opening price (price went down).",
          "Long wicks (lines above/below) show that price moved up/down but buyers/sellers pushed it back."
        ],
        quiz: [
          { q: "What does a Green candlestick mean?", options: ["Price went down", "Price went up (Close > Open)", "The stock is halted", "No trading happened"], answer: 1 }
        ],
        externalLinks: [
          { title: "TradingView: Candlestick Patterns", url: "https://www.tradingview.com/support/solutions/43000502339-candlesticks/" }
        ]
      },
      {
        id: "l12",
        title: "Support & Resistance",
        duration: 6,
        content: [
          "Support is a price level where a stock tends to stop falling (floor). Buyers step in here.",
          "Resistance is a price level where a stock tends to stop rising (ceiling). Sellers step in here.",
          "If a stock breaks a strong Resistance level with high volume, it often means a bullish breakout."
        ],
        quiz: [
          { q: "What is 'Resistance'?", options: ["A level where price stops falling", "A level where price stops rising", "A type of stock", "A government rule"], answer: 1 }
        ],
        externalLinks: [
          { title: "Zerodha Varsity: Support and Resistance", url: "https://zerodha.com/varsity/chapter/support-resistance/" }
        ]
      },
      {
        id: "l13",
        title: "Stop Loss & Risk Management",
        duration: 7,
        content: [
          "Rule #1 of trading: Protect your capital.",
          "A Stop Loss is a pre-set order to sell a stock if it hits a certain price, limiting your loss.",
          "Example: You buy at ₹100. You set a stop loss at ₹90. If the stock crashes, you only lose 10%, not 50%.",
          "Golden rule: Risk only 1-2% of your total capital on a single trade."
        ],
        quiz: [
          { q: "What is the purpose of a Stop Loss?", options: ["To maximize profit", "To limit losses on a trade", "To avoid taxes", "To buy more shares"], answer: 1 }
        ],
        externalLinks: [
          { title: "Investopedia: Stop-Loss Orders", url: "https://www.investopedia.com/terms/s/stop-lossorder.asp" }
        ]
      }
    ]
  },
  {
    id: "m4",
    title: "Fundamental Analysis",
    description: "Learn to read financials and value companies.",
    icon: "🏢",
    color: "#a855f7", // Purple
    lessons: [
      {
        id: "l14",
        title: "What is Fundamental Analysis?",
        duration: 5,
        content: [
          "Fundamental analysis is evaluating a company's true worth by looking at its financial health, management, and business model.",
          "It answers the question: Is this a good business, and is it available at a fair price?",
          "Unlike technical analysis (which looks at charts), fundamental analysis looks at data like revenue, profit, debt, and cash flow."
        ],
        quiz: [
          { q: "What does fundamental analysis focus on?", options: ["Chart patterns", "Company financials and business health", "Social media sentiment", "Just the stock price"], answer: 1 }
        ],
        externalLinks: [
          { title: "Zerodha Varsity: Fundamental Analysis", url: "https://zerodha.com/varsity/module/fundamental-analysis/" }
        ]
      },
      {
        id: "l15",
        title: "What is P/E Ratio?",
        duration: 6,
        content: [
          "P/E Ratio (Price-to-Earnings) = Current Stock Price / Earnings per Share (EPS).",
          "It tells you how much investors are willing to pay for every ₹1 of profit.",
          "A high P/E might mean the stock is overvalued or that investors expect high future growth. A low P/E might mean it's undervalued or the company is struggling.",
          "Always compare a company's P/E with its industry average."
        ],
        quiz: [
          { q: "A very high P/E ratio could mean...", options: ["The stock is cheap", "The company is bankrupt", "Investors expect high future growth", "The stock is guaranteed to fall"], answer: 2 }
        ],
        externalLinks: [
          { title: "Zerodha Varsity: Price to Earnings Ratio", url: "https://zerodha.com/varsity/chapter/price-to-earnings-ratio/" }
        ]
      },
      {
        id: "l16",
        title: "Reading Financial Statements",
        duration: 8,
        content: [
          "Every listed company publishes a financial report every 3 months (Quarterly) and yearly (Annual).",
          "Profit & Loss (P&L) Statement: Shows Revenue, Expenses, and Net Profit. (Are they making money?)",
          "Balance Sheet: Shows Assets, Liabilities, and Shareholders' Equity. (What do they own and owe?)",
          "Cash Flow Statement: Shows actual cash moving in and out of the business. (Profit on paper is different from actual cash)."
        ],
        quiz: [
          { q: "Which statement shows what a company owns and owes?", options: ["P&L Statement", "Balance Sheet", "Cash Flow Statement", "Bank Passbook"], answer: 1 }
        ],
        externalLinks: [
          { title: "Screener.in: Financial Data", url: "https://www.screener.in/" }
        ]
      },
      {
        id: "l17",
        title: "Dividends & Bonus Shares",
        duration: 4,
        content: [
          "Dividends: A portion of the company's profits paid to shareholders. E.g., ₹5 per share.",
          "Bonus Shares: Extra shares given to existing shareholders for free. If you own 10 shares, a 1:1 bonus means you now own 20.",
          "Stock Split: Dividing one share into multiple shares (e.g., 1 share of ₹1000 becomes 10 shares of ₹100). This increases liquidity."
        ],
        quiz: [
          { q: "What is a Dividend?", options: ["A penalty", "A share of profits paid to investors", "A type of loan", "A fee paid to brokers"], answer: 1 }
        ],
        externalLinks: [
          { title: "Investopedia: Dividends", url: "https://www.investopedia.com/terms/d/dividend.asp" }
        ]
      }
    ]
  },
  {
    id: "m5",
    title: "Taxation & Advanced",
    description: "Understand taxes and advanced concepts.",
    icon: "⚖️",
    color: "#ec4899", // Pink
    lessons: [
      {
        id: "l18",
        title: "Capital Gains Tax (STCG vs LTCG)",
        duration: 6,
        content: [
          "When you sell stocks or mutual funds, you pay tax on the profit (Capital Gains).",
          "STCG (Short Term): If held for less than 1 year, taxed at 15%.",
          "LTCG (Long Term): If held for more than 1 year, taxed at 10% (only if profit exceeds ₹1 Lakh in a financial year).",
          "Holding for the long term is not only safer but also more tax-efficient."
        ],
        quiz: [
          { q: "To get LTCG (Long Term) benefits in India, you must hold equity for at least...", options: ["1 month", "6 months", "1 year", "5 years"], answer: 2 }
        ],
        externalLinks: [
          { title: "ClearTax: Capital Gains Tax", url: "https://cleartax.in/s/capital-gains-tax" }
        ]
      },
      {
        id: "l19",
        title: "Introduction to Derivatives (F&O)",
        duration: 7,
        content: [
          "Derivatives (Futures & Options) are contracts whose value is derived from an underlying asset (like Nifty or a stock).",
          "They are highly leveraged. You pay a small margin to control a huge amount of stock.",
          "WARNING: 90% of retail traders lose money in F&O. It is extremely risky and not for beginners.",
          "Use this knowledge only to understand how the market works, not to trade immediately."
        ],
        quiz: [
          { q: "Are F&O derivatives suitable for absolute beginners?", options: ["Yes, they guarantee profits", "No, they are extremely risky and high leveraged", "Yes, if you have a small account", "They are tax-free"], answer: 1 }
        ],
        externalLinks: [
          { title: "SEBI: Caution on F&O", url: "https://investor.sebi.gov.in/caution-fo.html" }
        ]
      },
      {
        id: "l20",
        title: "Cryptocurrency Basics",
        duration: 5,
        content: [
          "Crypto is digital money secured by cryptography and blockchain technology (like Bitcoin or Ethereum).",
          "It is decentralized — no government or central bank controls it.",
          "It is highly volatile and speculative. In India, it is currently taxed at a flat 30% with no set-off for losses.",
          "Only invest a tiny fraction (1-2%) of your portfolio that you can afford to lose completely."
        ],
        quiz: [
          { q: "What is the current tax rate on crypto gains in India?", options: ["10%", "15%", "30%", "Tax-free"], answer: 2 }
        ],
        externalLinks: [
          { title: "CoinGecko: Crypto Basics", url: "https://www.coingecko.com/learn" }
        ]
      },
      {
        id: "l21",
        title: "Building Your First Portfolio",
        duration: 8,
        content: [
          "Congratulations! You've reached the end.",
          "Step 1: Build an Emergency Fund (6 months of expenses).",
          "Step 2: Buy Health & Term Insurance.",
          "Step 3: Clear high-interest debt (Credit cards).",
          "Step 4: Start your SIP. A good starting point is an Index Fund (like Nifty 50 or Nifty Next 50).",
          "Step 5: Stay consistent. Ignore the noise."
        ],
        quiz: [
          { q: "What should be your FIRST step before investing in stocks?", options: ["Pick the hottest stock", "Get a loan", "Build an emergency fund", "Buy F&O"], answer: 2 }
        ],
        externalLinks: [
          { title: "Zerodha Varsity: Portfolio Construction", url: "https://zerodha.com/varsity/chapter/introduction-to-portfolio-construction/" }
        ]
      }
    ]
  }
];

// Helper function to get total lessons
export const getAllLessons = () => modules.flatMap(m => m.lessons);