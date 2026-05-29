export const calculateGrade = (total) => {
  if (total >= 70) {
    return "A";
  }

  if (total >= 60) {
    return "B";
  }

  if (total >= 50) {
    return "C";
  }

  if (total >= 45) {
    return "D";
  }

  if (total >= 40) {
    return "E";
  }

  return "F";
};

export const calculateRemark = (grade) => {
  switch (grade) {
    case "A":
      return "Excellent";

    case "B":
      return "Very Good";

    case "C":
      return "Good";

    case "D":
      return "Fair";

    case "E":
      return "Pass";

    default:
      return "Fail";
  }
};