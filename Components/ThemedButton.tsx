import React from "react";
import { Platform, Pressable, Text } from "react-native";

interface ThemedButtonProps {
  disabled?: boolean;
  className?: string;
  children?: React.ReactNode;
  onPress?: () => void;
}

const ThemedButton: React.FC<ThemedButtonProps> = ({
  children,
  className,
  ...props
}) => {
  return (
    <Pressable
      className={
        `${props.disabled ? "opacity-50" : `${Platform.OS === "web" ? " hover:bg-rose-800" : ""} active:bg-rose-800`} bg-rose-600  p-2 rounded` +
        " " +
        (className || "")
      }
      {...props}
    >
      <Text className=" text-white">{children}</Text>
    </Pressable>
  );
};

export default ThemedButton;
