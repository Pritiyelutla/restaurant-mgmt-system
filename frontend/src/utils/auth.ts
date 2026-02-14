import { jwtDecode } from "jwt-decode";

export interface DecodeToken{
    sub: number;
    role: string;
    country: string;
    exp: number;
}

export const getToken = () => {
  return localStorage.getItem("token");
};

export const getUserFromToken = () => {
  const token = getToken();
  if (!token) return null;

  try {
    return jwtDecode<DecodeToken>(token);
  } catch (err) {
    return null;
  }
};
