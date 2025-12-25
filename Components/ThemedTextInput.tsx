import React from "react";
import { TextInput, View, Pressable, useColorScheme } from "react-native";
import { Ionicons } from "@expo/vector-icons";

interface ThemedTextInputProps {
  error?: string | null;
  placeholder?: string;
  keyboardType?: "default" | "numeric" | "email-address" | "phone-pad";
  id?: string;
  value?: string;
  secureTextEntry?: boolean;
  autoCapitalize?: "none" | "sentences" | "words" | "characters";
  autoCorrect?: boolean;
  autoComplete?: "email";
  className?: string;
  onChange?: (e: any) => void;
}

const ThemedTextInput: React.FC<ThemedTextInputProps> = ({
  secureTextEntry,
  error,
  className,
  ...props
}) => {
  const secure = secureTextEntry ?? false;
  const [toggleSecure, setToggleSecure] = React.useState(secure);
  const colorScheme = useColorScheme() ?? "light";

  const colors = {
    text: colorScheme === "dark" ? "#d4d4d4" : "#6b7280",
    error: "#ef4444",
  };

  return (
    <View
      className={
        "bg-neutral-300 dark:bg-neutral-600 h-9 rounded overflow-hidden flex-row items-center justify-between " +
        (error ? "border border-red-500 " : "") +
        (className || "")
      }
    >
      <TextInput
        className={
          "pl-2 flex-1 py-2 outline-none " +
          (error ? "text-red-500" : "text-neutral-600 dark:text-neutral-200")
        }
        secureTextEntry={toggleSecure}
        placeholderTextColor={error ? colors.error : colors.text}
        {...props}
      ></TextInput>
      {secure && (
        <Pressable
          className="p-2"
          onPress={() => setToggleSecure(!toggleSecure)}
        >
          <Ionicons
            name={toggleSecure ? "eye-off-outline" : "eye-outline"}
            size={16}
            color={typeof error === "string" ? colors.error : colors.text}
          />
        </Pressable>
      )}
    </View>
  );
};

export default ThemedTextInput;
