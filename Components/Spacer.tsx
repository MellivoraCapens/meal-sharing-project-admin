import React from "react";
import { View } from "react-native";

interface SpacerProps {
  height?: string;
  className?: string;
}

const Spacer: React.FC<SpacerProps> = ({ height = "h-4", className }) => {
  return <View className={` w-full ${height} ${className || ""}`}></View>;
};

export default Spacer;
