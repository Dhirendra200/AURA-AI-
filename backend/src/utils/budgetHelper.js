export const getBudgetCategory = (budget) => {
  if (budget <= 100000) {
    return "Low";
  }

  if (budget <= 500000) {
    return "Medium";
  }

  return "High";
};