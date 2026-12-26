// Years of experience tick over on 1 June: 7 from June 2026, 8 from June 2027, and so on.
export const yearsOfExperience = (today = new Date()) =>
  today.getFullYear() - 2019 - (today.getMonth() < 5 ? 1 : 0);
