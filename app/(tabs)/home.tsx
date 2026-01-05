import { Text } from "react-native";
import { useAuth } from "../../Hooks/useAuth";
import { useRouter } from "expo-router";

/* Themed Component */
import ThemedButton from "../../Components/ThemedButton";
import ThemedText from "../../Components/ThemedText";
import ThemedView from "../../Components/ThemedView";
import Spacer from "../../Components/Spacer";

const Home = () => {
  const { user, logout } = useAuth();
  const router = useRouter();

  return (
    <ThemedView
      safeArea={true}
      className=" flex-1 justify-center items-center "
    >
      {user && <ThemedText>{`Welcome, ${user.fullname}!`}</ThemedText>}
    </ThemedView>
  );
};

export default Home;
