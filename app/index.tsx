import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

// Custom themed components
import ThemedView from "../Components/ThemedView";
import ThemedButton from "../Components/ThemedButton";
import Spacer from "../Components/Spacer";
import { Text, View } from "react-native";
import ThemedText from "../Components/ThemedText";

const Index = () => {
  const router = useRouter();

  return (
    <ThemedView safeArea={true} className=" flex-1 items-center justify-center">
      <Spacer className=" flex-1" />
      <Text className=" text-rose-600 text-sm font-light">
        {"A D M I N   P A N E L"}
      </Text>
      <View className=" flex justify-center items-center border-[6px] border-rose-600 rounded px-9 pt-5 pb-5 rounded-t-2xl">
        <Ionicons
          name="restaurant-outline"
          className=" text-rose-600"
          color={"#e11d48"}
          size={100}
        />
        <Spacer height="h-3" />
        <Text className=" text-rose-600 text-lg font-bold"> G R A P E S </Text>
      </View>
      <ThemedButton
        className="px-[74.86px] rounded-b-2xl mt-1"
        onPress={() => router.replace("/login")}
      >
        <ThemedText className="text-white">Login</ThemedText>
      </ThemedButton>
      <View className="flex-1 items-center justify-end">
        <Text className=" text-sm font-thin text-rose-600">M&M Co. Ltd.</Text>
        <Spacer />
      </View>
    </ThemedView>
  );
};

export default Index;
