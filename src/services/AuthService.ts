// services/AuthService.ts

export const loginUser = async (email: string, password: string) => {
  // Simulate API call
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (email && password) {
        resolve({ email });
      } else {
        reject('Invalid credentials');
      }
    }, 1000);
  });
};

export const registerUser = async (email: string, password: string) => {
  // Simulate API call
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (email && password) {
        resolve({ email });
      } else {
        reject('Registration failed');
      }
    }, 1000);
  });
};