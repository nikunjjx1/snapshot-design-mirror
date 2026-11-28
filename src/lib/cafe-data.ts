export const monthlySpend = [
  { month: "Jun", amount: 146730 },
  { month: "Jul", amount: 134590 },
  { month: "Aug", amount: 146940 },
  { month: "Sep", amount: 132890 },
  { month: "Oct", amount: 140800 },
  { month: "Nov", amount: 134720 },
];
export const totalSpend = monthlySpend.reduce((total, month) => total + month.amount, 0);
export const averageSpend = totalSpend / monthlySpend.length;
export const unusualThreshold = averageSpend * 1.2;
export const isUnusualMonth = (amount: number) => amount > unusualThreshold;
export const formatRupees = (amount: number) =>
  `₹${amount.toLocaleString("en-IN", { maximumFractionDigits: 0 })}`;
export const dashboardUrl = "https://cafe-spend-snapshot.lovable.app";
