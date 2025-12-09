// helpers/validators.js

export const isEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(String(email).toLowerCase());
};

export const isValidRole = (role) => {
  return ['admin', 'staff', 'student'].includes(role);
};

export const isNonEmptyString = (str) => {
  return typeof str === 'string' && str.trim() !== '';
};

export const isPositiveInteger = (num) => {
  return Number.isInteger(num) && num > 0;
};

export const isValidStatus = (status) => {
  return ['Present', 'Absent', 'OnDuty'].includes(status);
};

export const isIAValidNumber = (num) => {
  return [1, 2].includes(num);
};
