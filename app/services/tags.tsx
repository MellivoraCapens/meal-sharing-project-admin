import { useState } from "react";
import TagMaker from "../../Components/TagMaker";
import ThemedButton from "../../Components/ThemedButton";
import ThemedView from "../../Components/ThemedView";
import { useTags } from "../../Hooks/useTags";
import ThemedModal from "../../Components/ThemedModal";
import { View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

const Tags = () => {
  const { tags } = useTags();
  const [openCreate, setOpenCreate] = useState(false);

  return (
    <ThemedView className=" flex-1 items-center justify-center">
      <View className=" absolute bottom-10">
        <ThemedButton
          className="rounded-full shadow w-20 h-20 items-center justify-center"
          onPress={() => setOpenCreate(!openCreate)}
        >
          <Ionicons
            name="add-outline"
            size={50}
            color={"white"}
            className="text-white"
          />
        </ThemedButton>
      </View>
      {openCreate && (
        <ThemedModal
          className="w-96"
          title="Tag Maker"
          onPress={() => setOpenCreate(false)}
        >
          <TagMaker className="" />
        </ThemedModal>
      )}
    </ThemedView>
  );
};
export default Tags;
