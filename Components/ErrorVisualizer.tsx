import React from "react";
import { Text, View } from "react-native";

interface ErrorVisualizerProps {
  children: React.ReactNode;
  className?: string;
}

const ErrorVisualizer: React.FC<ErrorVisualizerProps> = ({
  children,
  className,
}) => {
  return (
    <View className={" " + (className || "")}>
      <Text className="text-red-500 text-xs">**{children}</Text>
    </View>
  );
};
export default ErrorVisualizer;
