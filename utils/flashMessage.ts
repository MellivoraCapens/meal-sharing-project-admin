import { showMessage } from "react-native-flash-message";

export const flashSuccess = (message: string, description?: string) =>
  showMessage({
    message,
    description,
    type: "success",
    icon: "success",
    color: "green",
    iconProps: { tintColor: "green" },
  });

export const flashError = (message: string, description?: string) =>
  showMessage({
    message,
    description,
    type: "danger",
    icon: "danger",
    color: "red",
    iconProps: { tintColor: "red" },
  });
