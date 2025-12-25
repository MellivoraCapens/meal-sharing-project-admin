import { ActivityIndicator } from "react-native";
import ThemedView from "./ThemedView";

const ThemedLoader = () => {
  return (
    <ThemedView className=" flex-1 justify-center items-center">
      <ActivityIndicator color={"#e11d48"} size="large" />
    </ThemedView>
  );
};

export default ThemedLoader;
