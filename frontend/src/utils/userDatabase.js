// Simulated user database with predefined roles
export let userDatabase = [
  // Students
  { id: 1, email: "john@student.com", password: "pass123", role: "student", name: "john", fullName: "John Doe" },
  { id: 2, email: "jane@student.com", password: "pass123", role: "student", name: "jane", fullName: "Jane Smith" },
  { id: 3, email: "bob@student.com", password: "pass123", role: "student", name: "bob", fullName: "Bob Johnson" },
  
  // Teachers
  { id: 4, email: "prof.smith@teacher.com", password: "pass123", role: "teacher", name: "profsmith", fullName: "Prof. Smith" },
  { id: 5, email: "prof.johnson@teacher.com", password: "pass123", role: "teacher", name: "profjohnson", fullName: "Prof. Johnson" },
  { id: 6, email: "prof.williams@teacher.com", password: "pass123", role: "teacher", name: "profwilliams", fullName: "Prof. Williams" },
  
  // Admin
  { id: 7, email: "admin@school.com", password: "admin123", role: "admin", name: "admin", fullName: "System Admin" },
];

// Function to add custom user to database
export const addCustomUser = (newUser) => {
  userDatabase.push(newUser);
};

// Function to get all users (predefined + custom)
const getAllUsers = () => {
  const customUsers = JSON.parse(localStorage.getItem("customUsers") || "[]");
  return [...userDatabase, ...customUsers];
};

// Function to find user by email
export const findUserByEmail = (email) => {
  const allUsers = getAllUsers();
  const user = allUsers.find(user => user.email.toLowerCase() === email.toLowerCase());
  return user;
};

// Function to validate user credentials
export const validateCredentials = (email, password) => {
  if (!email || !password) {
    return { valid: false, error: "Email and password are required" };
  }

  const user = findUserByEmail(email);
  
  if (!user) {
    return { valid: false, error: "User not found. Please check your email or sign up." };
  }
  
  if (user.password !== password) {
    return { valid: false, error: "Invalid password" };
  }
  
  return { valid: true, user };
};
