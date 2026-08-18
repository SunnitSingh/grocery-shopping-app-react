export const calculateDiscount = (total: number): number => {
  if (total >= 200) {
    return total * 0.20;
  }

  if (total >= 150) {
    return total * 0.10;
  }

  return 0;
};