import { useAuth } from "../../Hooks/useAuth";
import { useRouter } from "expo-router";
import React, { useEffect } from "react";
import { ActivityIndicator } from "react-native";
import ThemedLoader from "../ThemedLoader";

interface UserOnlyProps {
  children: React.ReactNode;
}

const UserOnly: React.FC<UserOnlyProps> = ({ children }) => {
  const { user, isProcessing } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!user && !isProcessing) router.replace("/login");
  }, [user, isProcessing]);

  if (isProcessing || !user) {
    return <ThemedLoader />;
  }

  return children;
};

export default UserOnly;
