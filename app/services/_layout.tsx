import { Stack, useRouter } from "expo-router";
import { Platform, Pressable, useColorScheme } from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { TagProvider } from "../../Contexts/TagContext";

export default function servicesLayout() {
  const colorScheme = useColorScheme();
  const router = useRouter();

  const backgroundColor = colorScheme === "dark" ? "#262626" : "#E5E5E5";
  const tintColor = colorScheme === "dark" ? "#e5e5e5" : "rgb(82, 82, 82)";

  return (
    <TagProvider>
      <Stack
        screenOptions={{
          headerStyle: {
            backgroundColor: backgroundColor,
          },
          headerTitleStyle: {
            fontWeight: "bold",
          },

          headerTitleAlign: "center",
          headerShadowVisible: false,
          headerTintColor: tintColor,
          animation: "fade",
          headerLeft: () => {
            return (
              <Pressable
                className={
                  (Platform.OS === "web" ? "ml-2 " : "") + " active:opacity-25"
                }
                onPress={() => router.navigate("/test")}
              >
                <Ionicons
                  name="arrow-back"
                  size={25}
                  style={{ color: tintColor }}
                />
              </Pressable>
            );
          },
        }}
      >
        <Stack.Screen name="tags" options={{ title: "Tag Handler" }} />
      </Stack>
    </TagProvider>
  );
}
