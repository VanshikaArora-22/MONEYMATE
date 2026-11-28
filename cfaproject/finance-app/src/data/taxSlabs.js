export const newRegimeSlabs = [
    { upto: 300000, rate: 0 },
    { upto: 700000, rate: 5 },
    { upto: 1000000, rate: 10 },
    { upto: 1200000, rate: 15 },
    { upto: 1500000, rate: 20 },
    { upto: Infinity, rate: 30 }
  ];
  
  export const oldRegimeSlabs = [
    { upto: 250000, rate: 0 },
    { upto: 500000, rate: 5 },
    { upto: 1000000, rate: 20 },
    { upto: Infinity, rate: 30 }
  ];
  
  // Common deductions
  export const deductionsInfo = [
    { section: "80C", limit: 150000, desc: "PPF, ELSS, LIC, EPF, tuition fees" },
    { section: "80D", limit: 25000, desc: "Health insurance premium (self)" },
    { section: "80D (Parents)", limit: 50000, desc: "Health insurance for parents" },
    { section: "24(b)", limit: 200000, desc: "Home loan interest" },
    { section: "80E", limit: Infinity, desc: "Education loan interest" },
    { section: "80G", limit: Infinity, desc: "Donations (50-100%)" }
  ];