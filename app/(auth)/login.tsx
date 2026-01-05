import { useAuth } from "../../Hooks/useAuth";
import { useState } from "react";
import { ActivityIndicator, View } from "react-native";

// Themed Components
import ThemedView from "../../Components/ThemedView";
import ThemedText from "../../Components/ThemedText";
import Spacer from "../../Components/Spacer";
import ThemedTextInput from "../../Components/ThemedTextInput";
import ThemedButton from "../../Components/ThemedButton";
import ErrorVisualizer from "../../Components/ErrorVisualizer";

const Login = () => {
  const { login, error, loading } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [validEmail, setValidEmail] = useState(false);
  const [validPassword, setValidPassword] = useState(false);

  const handleSubmit = async (email: string, password: string) => {
    if (validEmail && validPassword) {
      await login(email, password);
    }
  };

  return (
    <ThemedView safeArea={true} className="flex-1 items-center justify-center">
      <ThemedText className=" text-4xl">Admin Panel</ThemedText>
      <Spacer height={"h-20"} />

      <ThemedText className=" font-extralight text-2xl">Log In</ThemedText>
      <Spacer height={"h-10"} />
      <View className={loading ? "opacity-50" : ""}>
        <ThemedTextInput
          error={error}
          className=" w-60"
          id="email-input"
          onChange={(e) => {
            const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[A-Za-z]{2,}$/;
            if (regex.test(e.nativeEvent.text)) {
              setValidEmail(true);
            }
            if (!regex.test(e.nativeEvent.text)) {
              setValidEmail(false);
            }
            setEmail(e.nativeEvent.text);
          }}
          placeholder="E-mail"
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
          autoComplete="email"
          value={email}
        />
        <Spacer height={"h-5"} />

        <ThemedTextInput
          error={error}
          className=" w-60"
          id="password-input"
          onChange={(e) => {
            const regex =
              /^(?=.{12,128}$)(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?])(?!.*(.)\1\1)[^\s]+$/;
            if (regex.test(e.nativeEvent.text)) {
              setValidPassword(true);
            }
            if (!regex.test(e.nativeEvent.text)) {
              setValidPassword(false);
            }
            setPassword(e.nativeEvent.text);
          }}
          placeholder="Password"
          keyboardType="default"
          value={password}
          secureTextEntry
        />
        {error ? (
          <ErrorVisualizer className="w-60 pt-1">{error}</ErrorVisualizer>
        ) : (
          <Spacer height={"h-5"} />
        )}
      </View>
      <Spacer height={"h-5"} />

      <View className="w-60 items-center flex-row justify-between">
        <ThemedButton
          disabled={!validEmail || !validPassword || loading}
          className="px-10"
          onPress={() => handleSubmit(email, password)}
        >
          <ThemedText className=" text-white">Submit</ThemedText>
        </ThemedButton>
        {loading && <ActivityIndicator color={"#e11d48"} />}
      </View>
      <ThemedText className="font-thin text-sm"></ThemedText>
      <Spacer height="h-20"></Spacer>
    </ThemedView>
  );
};

export default Login;
