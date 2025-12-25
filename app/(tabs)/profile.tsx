import { useColorScheme, View } from "react-native";
import ThemedButton from "../../Components/ThemedButton";
import ThemedText from "../../Components/ThemedText";
import ThemedView from "../../Components/ThemedView";
import { useAuth } from "../../Hooks/useAuth";
import { Ionicons } from "@expo/vector-icons";
import Spacer from "../../Components/Spacer";

const Profile = () => {
  const { user, logout } = useAuth();
  const colorScheme = useColorScheme();

  const backgroundColor = colorScheme === "dark" ? "#262626" : "#E5E5E5";

  return (
    <ThemedView
      safeArea={true}
      className=" items-center justify-center font-semibold"
    >
      <View
        className={
          (colorScheme === "dark" ? "bg-neutral-500" : " bg-neutral-300") +
          " rounded-full p-5 "
        }
      >
        <Ionicons name="person" size={50} color={backgroundColor} />
      </View>
      <Spacer height="h-10" />
      <ThemedText>{user?.fullname}</ThemedText>
      <ThemedText className=" font-extralight">{user?.email}</ThemedText>
      <ThemedText className=" font-extralight">{user?.role}</ThemedText>
      <Spacer height="h-10" />
      <ThemedButton
        className="px-10"
        onPress={() => {
          logout();
        }}
      >
        Logout
      </ThemedButton>
    </ThemedView>
  );
};

export default Profile;
