import { useAuth } from "../../Hooks/useAuth";
import { useRouter } from "expo-router";
import React, { useEffect } from "react";

interface GuestOnlyProps {
  children: React.ReactNode;
}

const GuestOnly: React.FC<GuestOnlyProps> = ({ children }) => {
  const { user, isProcessing } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (user && !isProcessing) router.replace("/home");
  }, [user, isProcessing]);

  return children;
};

export default GuestOnly;
