import React from "react";
import {
  Keyboard,
  Platform,
  Pressable,
  useWindowDimensions,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

interface ThemedViewProps {
  className?: string;
  children?: React.ReactNode;
  safeArea?: boolean;
}

const ThemedView: React.FC<ThemedViewProps> = ({
  children,
  className,
  safeArea,
}) => {
  const { width } = useWindowDimensions();
  const webWide = width > 767 ? Platform.OS === "web" : false;

  if (!safeArea) {
    return (
      <View className="flex-1 bg-neutral-100 dark:bg-neutral-900 ">
        <Pressable
          onPress={Platform.OS === "web" ? undefined : Keyboard.dismiss}
          className={
            " flex-1 cursor-default " + (webWide && " w-3/4 self-center ")
          }
        >
          <View className={" " + (className || "")}>{children}</View>
        </Pressable>
      </View>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-neutral-100 dark:bg-neutral-900 ">
      <Pressable
        onPress={Platform.OS === "web" ? undefined : Keyboard.dismiss}
        className={
          "flex-1 cursor-default " + (webWide && " w-3/4 self-center ")
        }
      >
        <View className={"" + (className || "")}>{children}</View>
      </Pressable>
    </SafeAreaView>
  );
};

export default ThemedView;
