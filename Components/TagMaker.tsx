import { ActivityIndicator, Text, View } from "react-native";
// Hooks
import { useTags } from "../Hooks/useTags";
import React, { SetStateAction, useEffect, useState } from "react";
// Components
import ThemedTextInput from "./ThemedTextInput";
import ThemedDropdown from "./ThemedDropdown";
import ThemedText from "./ThemedText";
import ThemedButton from "./ThemedButton";

interface TagMakerProps {
  className?: string;
  selectedTag?: ITag | null;
  update?: boolean;
  category: null | string;
  toggle: React.Dispatch<SetStateAction<boolean>>;
  setSelectedCategory: React.Dispatch<SetStateAction<string | null>>;
}

const TagMaker: React.FC<TagMakerProps> = ({
  className,
  selectedTag,
  toggle,
  category,
  setSelectedCategory,
  update,
}) => {
  const { tags, createTag, updateTag, updateTagStatus, loading } = useTags();
  const categories = ["cuisine", "dietary", "dish-type", "flavor", "other"];
  const [tag, setTag] = useState<ITag>({
    slug: "",
    category: "",
    label: { en: "", tr: "" },
  });

  useEffect(() => {
    if (update && selectedTag) {
      setTag(selectedTag);
    }
  }, []);

  const handleChange = (field: string, value: string) => {
    if (field === "slug" || field === "category") {
      setTag({ ...tag, [field]: value });
    } else {
      setTag({
        ...tag,
        label: { ...tag.label, [field]: value },
      });
    }
  };
  return (
    <View className={className || "" + " w-full "}>
      <View>
        <ThemedTextInput
          value={tag.slug}
          placeholder="Slug"
          onChange={(e) =>
            handleChange("slug", e.nativeEvent.text.toLowerCase())
          }
          className=" mt-1"
        />
        <ThemedDropdown
          onChange={(value) => handleChange("category", value)}
          value={tag.category}
          list={categories}
          className=" mt-1"
        >
          Category
        </ThemedDropdown>
        <View className="ml-4">
          <ThemedText className="mt-1">Label</ThemedText>
          <ThemedTextInput
            value={tag.label.en}
            placeholder="English"
            onChange={(e) => handleChange("en", e.nativeEvent.text)}
            className=" mt-1"
          />
          <ThemedTextInput
            placeholder="Turkish"
            value={tag.label.tr}
            onChange={(e) => handleChange("tr", e.nativeEvent.text)}
            className=" mt-1"
          />
          <View className="flex-row justify-end">
            {loading && (
              <ActivityIndicator
                className="pr-4"
                size="small"
                color={"#e11d48"}
              />
            )}
            <ThemedButton
              disabled={
                !tag.category ||
                !tag.slug ||
                !tag.label.en ||
                !tag.label.tr ||
                loading
              }
              className=" self-end px-4 mt-1"
              onPress={async () => {
                if (update) {
                  const updateResult = await updateTag(tag, category);
                  console.log(updateResult);
                  if (updateResult) {
                    if (category) setSelectedCategory(category);
                    toggle(false);
                  }
                  return;
                }
                const createResult = await createTag(tag, category);
                if (createResult) {
                  if (category !== tag.category) {
                    setSelectedCategory(null);
                  }
                  toggle(false);
                }
                console.log(createResult);
              }}
            >
              <ThemedText className=" text-white">
                {update ? "Update" : "Create"} Tag
              </ThemedText>
            </ThemedButton>
            {update && (
              <ThemedButton
                className="self-end px-4 mt-1 ml-1"
                onPress={async () => {
                  const response = await updateTagStatus(tag, category);
                  if (response) {
                    if (category) setSelectedCategory(category);
                    toggle(false);
                  }
                  console.log(response);
                }}
              >
                <Text className="text-white">
                  {tag.status === "deleted" ? "Activate" : "Delete"} Tag
                </Text>
              </ThemedButton>
            )}
          </View>
        </View>
      </View>
    </View>
  );
};

export default TagMaker;
