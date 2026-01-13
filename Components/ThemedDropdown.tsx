import React, { useEffect } from "react";
import { Keyboard, Platform, Pressable, View } from "react-native";
import ThemedText from "./ThemedText";
import { Ionicons } from "@expo/vector-icons";

interface ThemedDropdownProps {
  children: React.ReactNode;
  className?: string;
  list: string[];
  onChange: (value: string) => void;
  value?: string;
}
const ThemedDropdown: React.FC<ThemedDropdownProps> = ({
  children,
  className,
  list,
  value,
  onChange,
  ...props
}) => {
  const [selected, setSelected] = React.useState<string | null>(null);
  const [focus, setFocus] = React.useState(false);

  useEffect(() => {
    if (value) {
      setSelected(value);
    }
  }, [value]);

  return (
    <View className={"z-10 " + (className || "")}>
      <Pressable
        className="bg-neutral-300 justify-between z-[1] items-center flex-row rounded dark:bg-neutral-600 h-9"
        onPress={() => {
          setFocus(!focus);
          Platform.OS === "web" ? undefined : Keyboard.dismiss();
        }}
        {...props}
      >
        <ThemedText className="ml-2 text-neutral-500 dark:text-neutral-200">
          {selected || children}
        </ThemedText>
        <Ionicons
          name={focus ? "caret-up" : "caret-down"}
          className="mr-2 text-neutral-500 dark:text-neutral-200"
        />
      </Pressable>
      <View>
        {focus && (
          <View className="bg-neutral-300 dark:bg-neutral-600 mt-1  rounded overflow-hidden absolute w-full">
            {list.map((item, index) => {
              return (
                <Pressable
                  className={
                    "h-9 justify-center " +
                    (index % 2 !== 0
                      ? " bg-neutral-300 dark:bg-neutral-700 "
                      : " bg-neutral-200 dark:bg-neutral-600 ") +
                    " hover:bg-rose-600/5"
                  }
                  onPress={() => {
                    onChange(item);
                    setSelected(item);
                    setFocus(false);
                  }}
                  key={index + item}
                >
                  <ThemedText className="ml-2">{item}</ThemedText>
                </Pressable>
              );
            })}
          </View>
        )}
      </View>
    </View>
  );
};

export default ThemedDropdown;
