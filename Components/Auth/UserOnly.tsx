import { useAuth } from "../../Hooks/useAuth";
import { useRouter } from "expo-router";
import React, { useEffect } from "react";
import ThemedLoader from "../ThemedLoader";

interface UserOnlyProps {
  children: React.ReactNode;
}

const UserOnly: React.FC<UserOnlyProps> = ({ children }) => {
  const { user, isProcessing } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!user && !isProcessing) router.replace("/");
  }, [user, isProcessing]);

  if (isProcessing || !user) {
    return <ThemedLoader />;
  }

  if (user.isAdmin < 1) {
    router.replace("/");
  }

  return children;
};

export default UserOnly;
