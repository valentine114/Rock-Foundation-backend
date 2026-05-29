export const generateReceiptNumber = () => {
  const random = Math.floor(
    100000 + Math.random() * 900000
  );

  return `REC-${Date.now()}-${random}`;
};

export const calculateFeeStatus = (
  amount,
  paid
) => {
  if (paid <= 0) {
    return "UNPAID";
  }

  if (paid < amount) {
    return "PARTIAL";
  }

  return "PAID";
};