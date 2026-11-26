/**
 * Where customers send payments. Fill these in to switch the /payment page from
 * "request details on WhatsApp" to showing the details directly.
 *
 * Leave a value empty ("") to keep that method in "request details" mode — the page
 * never shows placeholder or made-up account details.
 */
export const PAYMENT = {
  /** Name shown on the customer's UPI app (the registered payee name). */
  payeeName: "Dakshayani Minerals",
  /** e.g. "dakshayaniminerals@okhdfcbank" */
  upiId: "",
  bank: {
    accountName: "",
    bankName: "",
    accountNumber: "",
    ifsc: "",
    branch: "",
  },
};

export const isUpiConfigured = () => PAYMENT.upiId.trim() !== "";

/** Branch is optional; the other four fields are needed to make a transfer. */
export const isBankConfigured = () => {
  const { accountName, bankName, accountNumber, ifsc } = PAYMENT.bank;
  return [accountName, bankName, accountNumber, ifsc].every((v) => v.trim() !== "");
};
