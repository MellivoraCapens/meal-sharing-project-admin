import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  Text,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
// Hooks
import { useEffect, useState } from "react";
import { useTags } from "../../Hooks/useTags";
// Components
import TagMaker from "../../Components/TagMaker";
import ThemedButton from "../../Components/ThemedButton";
import ThemedView from "../../Components/ThemedView";
import ThemedModal from "../../Components/ThemedModal";
import ThemedText from "../../Components/ThemedText";
import ThemedTextInput from "../../Components/ThemedTextInput";
import { isSubsequence } from "../../utils/isSubsequence";

const Tags = () => {
  const [slugFilter, setSlugFilter] = useState("");
  const { tags, getAllTags, getTagsByCategory, loading } = useTags();
  const [openTagHandler, setOpenTagHandler] = useState(false);
  const [selectedForUpdate, setSelectedForUpdate] = useState<null | ITag>(null);
  const [selectedCategory, setSelectedCategory] = useState<null | string>(null);
  const categories = ["cuisine", "dietary", "dish-type", "flavor", "other"];
  const [shownTags, setShownTags] = useState<ITag[]>();

  useEffect(() => {
    if (slugFilter.length === 0) return setShownTags(tags);
    if (slugFilter.length > 0) {
      const filteredTags = [...tags].filter((tag) =>
        isSubsequence(tag.slug, slugFilter)
      );
      if (filteredTags.length > 0) setShownTags(filteredTags);
    }
  }, [slugFilter, tags]);

  return (
    <ThemedView className=" flex-1 items-center ">
      <View className=" flex-row dark:bg-neutral-900 w-full justify-center py-1">
        <ThemedButton
          onPress={() => {
            setSelectedCategory(null);
            getAllTags();
          }}
          className={
            "rounded-full mr-1 p-1 border border-rose-600" +
            (null === selectedCategory ? "" : " bg-transparent ")
          }
        >
          <Text
            className={
              "text-xs " +
              (null === selectedCategory ? "text-white" : "text-rose-600")
            }
          >
            All Tags
          </Text>
        </ThemedButton>
        {categories.map((category, index) => {
          return (
            <ThemedButton
              onPress={() => {
                setSelectedCategory(category);
                getTagsByCategory(category);
              }}
              className={
                "rounded-full mr-1 p-1 border border-rose-600" +
                (category === selectedCategory ? "" : " bg-transparent ")
              }
            >
              <Text
                className={
                  "text-xs " +
                  (category === selectedCategory
                    ? "text-white"
                    : "text-rose-600")
                }
              >
                {category}
              </Text>
            </ThemedButton>
          );
        })}
      </View>
      {tags.length > 20 && (
        <View className="w-[90%] mb-1">
          <ThemedTextInput
            placeholder="Slug Filter"
            value={slugFilter}
            onChange={(e) => setSlugFilter(e.nativeEvent.text.toLowerCase())}
          ></ThemedTextInput>
        </View>
      )}
      <View className=" z-10 absolute bottom-10">
        <ThemedButton
          className=" rounded-full shadow w-20 h-20 items-center justify-center"
          onPress={() => {
            setSelectedForUpdate(null);
            setOpenTagHandler(!openTagHandler);
          }}
        >
          <Ionicons
            name="add-outline"
            size={50}
            color={"white"}
            className="text-white"
          />
        </ThemedButton>
      </View>
      {openTagHandler && (
        <ThemedModal
          className="w-96"
          title={`Tag ${!!selectedForUpdate ? "Updater" : "Creater"}`}
          onPress={() => setOpenTagHandler(false)}
        >
          <TagMaker
            category={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            toggle={setOpenTagHandler}
            update={!!selectedForUpdate}
            selectedTag={selectedForUpdate}
          />
        </ThemedModal>
      )}

      {!loading || !(tags.length === 0) ? (
        <ScrollView
          showsVerticalScrollIndicator={false}
          scrollEnabled={tags.length > 20}
          contentContainerStyle={{ paddingBottom: 120 }}
          className=" w-[90%]"
        >
          {shownTags?.map((tag, index) => {
            return (
              <Pressable
                key={tag.slug + index}
                className={
                  "flex-row justify-between items-center rounded py-2 px-2 my-1 bg-neutral-300 dark:bg-neutral-700" +
                  (index % 2 === 0 ? "" : "")
                }
                onPress={() => {
                  setOpenTagHandler(true);
                  setSelectedForUpdate(tag);
                }}
              >
                <ThemedText className=" w-1/4">{tag.slug}</ThemedText>
                <ThemedText className=" w-1/4">{tag.category}</ThemedText>
                <View className=" w-1/4">
                  <ThemedText
                    numberOfLines={1}
                    className="font-light text-xs"
                  >{`${tag.label.en}, ${tag.label.tr}`}</ThemedText>
                </View>
                <View className=" w-1/4 items-end">
                  <Text
                    className={
                      (tag.status === "active"
                        ? "bg-green-500"
                        : " bg-red-500") + " text-white px-1 rounded font-light"
                    }
                  >
                    {tag.status}
                  </Text>
                </View>
              </Pressable>
            );
          })}
        </ScrollView>
      ) : (
        <View className=" flex-1 justify-center items-center">
          <ActivityIndicator size="large" color={"#e11d48"}></ActivityIndicator>
        </View>
      )}
    </ThemedView>
  );
};
export default Tags;
