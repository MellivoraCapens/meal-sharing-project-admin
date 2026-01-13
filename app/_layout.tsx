import { Stack } from "expo-router";
import { Platform, StatusBar, useColorScheme } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { AuthProvider } from "../Contexts/AuthContext";
import FlashMessage from "react-native-flash-message";

if (Platform.OS === "web") {
  require("../global.web.css");
}

export default function RootLayout() {
  const colorScheme = useColorScheme();

  const backgroundColor = colorScheme === "dark" ? "#262626" : "#E5E5E5";
  const tintColor = colorScheme === "dark" ? "#e5e5e5" : "rgb(82, 82, 82)";

  return (
    <AuthProvider>
      <SafeAreaProvider>
        <StatusBar />
        <Stack
          screenOptions={{
            headerShown: false,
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
          }}
        >
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen name="(auth)" options={{ headerShown: false }} />

          <Stack.Screen name="index" options={{ title: "Admin Panel" }} />
          <Stack.Screen name="services" options={{ headerShown: false }} />
        </Stack>
        <FlashMessage
          position="bottom"
          duration={3000}
          floating
          style={{
            zIndex: 9999,
            elevation: 9999,
            backgroundColor,
            alignItems: "center",
          }}
        />
      </SafeAreaProvider>
    </AuthProvider>
  );
}
