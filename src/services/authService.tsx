import api from "./api";
import axios, { AxiosError } from "axios";


// Define interfaces for better type safety
interface RegistrationData {
  FullName: string;
  Email: string;
  Phone: string;
  Password: string;
}

interface LoginData {
  email: string;
  password: string;
  // Add other error properties as needed, e.g., errors: string[]
}

interface ApiErrorResponse {
  message: string;
  // Add other error properties as needed, e.g., errors: string[]
}

export const registerUser = async (userData: RegistrationData) => {
  try {
    return await api.post("/auth/register", userData);
  } catch (error) {
    if (axios.isAxiosError(error)) {
      const axiosError = error as AxiosError<ApiErrorResponse>; // Type assertion for better type inference
      throw new Error(
        axiosError.response?.data?.message || // Use axiosError for type-safe access
        axiosError.message ||
        "Registration failed"
      );
    }
    throw error;
  }
};

export const loginUser = async (userData: LoginData) => {
  try {
    return await api.post("/auth/login", userData);
  } catch (error) {
    if (axios.isAxiosError(error)) {
      const axiosError = error as AxiosError<ApiErrorResponse>;
      throw new Error(
        axiosError.response?.data?.message ||
        axiosError.message ||
        "Login failed"
      );
    }
    throw error;
  }
};