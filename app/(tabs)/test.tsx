import { Ionicons } from "@expo/vector-icons";
// Hook
import { useAuth } from "../../Hooks/useAuth";
import { useRouter } from "expo-router";
// Themed Components
import ThemedView from "../../Components/ThemedView";
import ThemedButton from "../../Components/ThemedButton";
import ThemedText from "../../Components/ThemedText";

const Test = () => {
  const { user } = useAuth();
  const router = useRouter();

  return (
    <ThemedView safeArea={true} className={"items-center justify-center "}>
      <ThemedButton
        disabled={user?.isAdmin ? !(user.isAdmin >= 2) : true}
        onPress={() => {
          router.navigate("/services/tags");
        }}
        className="justify-between flex-row w-[90%] mt-2"
      >
        <ThemedText className="text-xl self-center text-white">
          Tag Handler
        </ThemedText>
        <Ionicons
          name="pricetag"
          size={24}
          className="text-white"
          color="#ffffff"
        />
      </ThemedButton>
    </ThemedView>
  );
};

export default Test;
