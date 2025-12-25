import { Stack } from "expo-router";
import "../../global.css";
import { SafeAreaProvider } from "react-native-safe-area-context";
import GuestOnly from "../../Components/Auth/GuestOnly";

export default function AuthLayout() {
  return (
    <GuestOnly>
      <SafeAreaProvider>
        <Stack>
          <Stack.Screen name="login" options={{ headerShown: false }} />
        </Stack>
      </SafeAreaProvider>
    </GuestOnly>
  );
}
