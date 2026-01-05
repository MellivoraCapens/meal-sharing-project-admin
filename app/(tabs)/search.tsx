import { Platform, useWindowDimensions, View } from "react-native";
import ThemedTextInput from "../../Components/ThemedTextInput";
import ThemedView from "../../Components/ThemedView";
import ThemedButton from "../../Components/ThemedButton";
import { Ionicons } from "@expo/vector-icons";
import ThemedText from "../../Components/ThemedText";
import { useState } from "react";

const Search = () => {
  const { width } = useWindowDimensions();
  const platform = Platform.OS === "web";
  const webWide = width > 767 ? platform : false;

  const [query, setQuery] = useState();

  return (
    <ThemedView safeArea={true} className=" flex-1 items-center">
      <View
        className={
          " bg-neutral-200 dark:bg-neutral-800 rounded-t-[12px] p-2 flex-row justify-between w-[90%] " +
          (platform ? " mt-1 " : " ")
        }
      >
        <ThemedTextInput
          value={query}
          onChange={(e) => setQuery(e.nativeEvent.text)}
          placeholder="Search..."
          className="flex-1 mr-1"
        ></ThemedTextInput>
        <ThemedButton className=" w-[15%] items-center justify-center">
          <Ionicons
            name="search"
            size={17}
            className="text-white"
            color="#ffffff"
          />
        </ThemedButton>
      </View>

      <View
        className={
          "flex-1 w-[90%] bg-neutral-300 dark:bg-neutral-800 m-1 " +
          (webWide
            ? " rounded-b "
            : Platform.OS === "ios"
              ? " rounded-b-xl "
              : "") +
          (platform && !webWide ? " mb-12 " : "")
        }
      ></View>
    </ThemedView>
  );
};

export default Search;
