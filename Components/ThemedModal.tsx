import React from "react";
import { Keyboard, Modal, Platform, Pressable, View } from "react-native";
import ThemedText from "./ThemedText";
import ThemedButton from "./ThemedButton";
import { Ionicons } from "@expo/vector-icons";

interface ThemedModalProps {
  children?: React.ReactNode;
  title: string;
  className?: string;
  onPress: () => void;
}

const ThemedModal: React.FC<ThemedModalProps> = ({
  children,
  className,
  title,
  onPress,
}) => {
  return (
    <Modal transparent={true} animationType="fade">
      <Pressable
        className=" cursor-default absolute inset-0 bg-black/50"
        onPress={onPress}
      ></Pressable>
      <View className=" cursor-default absolute inset-0 justify-center items-center">
        <Pressable
          onPress={Platform.OS === "web" ? undefined : Keyboard.dismiss}
          className={
            (className || "") +
            " cursor-default dark:bg-neutral-900 bg-neutral-200 p-2 rounded"
          }
        >
          <View className=" flex-row justify-between">
            <ThemedText className="self-center text-lg">{title}</ThemedText>
            <ThemedButton onPress={onPress} className="self-end">
              <Ionicons name="close" size={16} color="white" />
            </ThemedButton>
          </View>
          {children}
        </Pressable>
      </View>
    </Modal>
  );
};

export default ThemedModal;
