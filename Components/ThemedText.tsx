import React from "react";
import { Text } from "react-native";

interface ThemedTextProps {
  className?: string;
  children?: React.ReactNode;
}

const ThemedText: React.FC<ThemedTextProps> = ({ className, children }) => {
  className = className + " text-neutral-600 dark:text-neutral-200";

  return <Text className={className}>{children}</Text>;
};

export default ThemedText;
