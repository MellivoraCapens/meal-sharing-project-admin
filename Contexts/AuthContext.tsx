import React, { createContext, useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

interface IUser {
  _id: string;
  fullname: string;
  nickname: string;
  isCook: boolean;
  profilePicture?: string;
  email: string;
  isAdmin: number;
  createdAt: Date;
  slug: string;
}

interface AuthContextType {
  user: IUser | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  error: string | null;
  loading: boolean;
  tokenExist: boolean;
  isProcessing: boolean;
}

export const AuthContext = createContext<AuthContextType>({
  user: null,
  login: async () => {},
  logout: () => {},
  error: null,
  loading: false,
  tokenExist: false,
  isProcessing: true,
});

interface AuthProviderProps {
  children: React.ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState(null);
  const [tokenExist, setTokenExist] = useState(false);
  const [error, setError] = useState<null | string>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [isProcessing, setIsProcessing] = useState<boolean>(true);

  const URL = "http://" + "192.168.1.106" + ":2025/api/v1";

  const login = async (email: string, password: string) => {
    const body = {
      email,
      password,
    };
    setError(null);
    setLoading(true);

    const response = await fetch(URL + "/auth/admin", {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    });
    const text = await response.text();

    try {
      const data = await JSON.parse(text);

      if (!data.success) {
        throw new Error(data.error);
      }

      await AsyncStorage.setItem("token", `Bearer ${data.token}`);
      setTokenExist(true);
    } catch (error: any) {
      setTokenExist(false);
      setLoading(false);
      setError(error.message);
    }
  };

  const getInitialUserValue = async () => {
    const token = await AsyncStorage.getItem("token");
    try {
      if (!token) {
        setIsProcessing(false);
        return;
      }

      const response = await fetch(URL + "/auth/me", {
        method: "GET",
        headers: {
          Authorization: token,
        },
      });

      const text = await response.text();

      const data = await JSON.parse(text);
      if (!data.success) {
        throw new Error(data.error);
      }
      console.log(data.data);
      setUser(data.data);
      setLoading(false);
    } catch (error: any) {
      setUser(null);
      setError(error.message);
      setLoading(false);
    } finally {
      setIsProcessing(false);
    }
  };

  const logout = async () => {
    await AsyncStorage.removeItem("token");
    setTokenExist(false);
    setUser(null);
  };

  useEffect(() => {
    getInitialUserValue();
  }, [tokenExist]);
  return (
    <AuthContext.Provider
      value={{ user, login, tokenExist, logout, error, loading, isProcessing }}
    >
      {children}
    </AuthContext.Provider>
  );
};
