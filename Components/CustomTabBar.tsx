import { BottomTabBarProps } from "@react-navigation/bottom-tabs";
import {
  Pressable,
  Text,
  useColorScheme,
  View,
  useWindowDimensions,
  Platform,
} from "react-native";

const CustomTabBar: React.FC<BottomTabBarProps> = ({
  state,
  descriptors,
  navigation,
}) => {
  const colorScheme = useColorScheme();
  const { width } = useWindowDimensions();
  const platform = Platform.OS;
  const webWide = width > 767 ? platform === "web" : false;

  const background =
    colorScheme === "dark" ? " bg-neutral-700 " : " bg-neutral-200 ";

  return (
    <View
      className={
        "  justify-between items-center rounded-full overflow-hidden  absolute bottom-5 first-letter:" +
        background +
        (webWide ? " left-5 h-1/3" : "w-[90%] self-center flex-row")
      }
    >
      {state.routes.map((route, index) => {
        const isFocused = state.index === index;
        const { options } = descriptors[route.key];

        const handlePress = () => {
          console.log({ state: state.index, index: index });
          navigation.navigate(route.name);
        };
        return (
          <Pressable
            className={
              (isFocused ? "bg-rose-600" : "") +
              " items-center justify-center p-4 rounded " +
              (webWide ? "h-1/4" : "flex-row w-1/4")
            }
            onPress={() => handlePress()}
            key={route.key}
          >
            {options.tabBarIcon?.({
              focused: isFocused,
              color: isFocused ? "#737373" : "#737373",
              size: 24,
            })}
          </Pressable>
        );
      })}
    </View>
  );
};

export default CustomTabBar;
