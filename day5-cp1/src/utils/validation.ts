export const validateRegisterInput = (email: string, password: string) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) throw new Error("Invalid email format");
  if (password.length < 8)
    throw new Error("Password must be at least 8 characters");
};
