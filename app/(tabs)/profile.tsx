import { Image, View } from "react-native";
import { useAuth } from "../../Hooks/useAuth";
import { Ionicons } from "@expo/vector-icons";
/* Themed Components */
import ThemedButton from "../../Components/ThemedButton";
import ThemedText from "../../Components/ThemedText";
import ThemedView from "../../Components/ThemedView";
import Spacer from "../../Components/Spacer";

const Profile = () => {
  const { user, logout } = useAuth();
  const userProfilePicture = user?.profilePicture;

  return (
    <ThemedView
      safeArea={true}
      className=" flex-1 items-center justify-center font-semibold"
    >
      <View className="h-36 w-36 shadow rounded-full">
        <View
          className={
            " bg-neutral-300 border-neutral-400 dark:bg-neutral-600 h-36 w-36 items-center justify-center overflow-hidden border rounded-full "
          }
        >
          {userProfilePicture ? (
            <Image className="h-36 w-36" source={{ uri: userProfilePicture }} />
          ) : (
            <Ionicons name="person" size={50} color={"#a3a3a3"} />
          )}
        </View>
      </View>
      <Spacer height="h-10" />
      <ThemedText>{user?.fullname}</ThemedText>
      <ThemedText className=" font-extralight">{user?.email}</ThemedText>
      <ThemedText className=" font-extralight">
        level: {user?.isAdmin}
      </ThemedText>
      <Spacer height="h-10" />
      <ThemedButton
        className="px-10"
        onPress={() => {
          logout();
        }}
      >
        <ThemedText className=" text-white">Logout</ThemedText>
      </ThemedButton>
    </ThemedView>
  );
};

export default Profile;
