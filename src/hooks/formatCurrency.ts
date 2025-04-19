export const formatCurrency = (
  amount: number,
  currency: "USD" | "VND" = "USD"
) => {
  return new Intl.NumberFormat(currency === "USD" ? "en-US" : "vi-VN", {
    style: "currency",
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};
