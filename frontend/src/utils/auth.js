export const getToken = () => {
  return localStorage.getItem('token');
};

export const saveToken = (token) => {
  localStorage.setItem('token', token);
};

export const clearToken = () => {
  localStorage.removeItem('token');
};

export const getRole = () => {
  return localStorage.getItem('role');
};

export const saveRole = (role) => {
  localStorage.setItem('role', role);
};

export const clearRole = () => {
  localStorage.removeItem('role');
};
