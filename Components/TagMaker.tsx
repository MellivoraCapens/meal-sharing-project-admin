import { ActivityIndicator, View } from "react-native";
import ThemedTextInput from "./ThemedTextInput";
import ThemedDropdown from "./ThemedDropdown";
import ThemedText from "./ThemedText";
import ThemedButton from "./ThemedButton";
import { useTags } from "../Hooks/useTags";
import React, { useState } from "react";

interface TagMakerProps {
  className?: string;
}

const TagMaker: React.FC<TagMakerProps> = ({ className }) => {
  const { tags, createTag, loading } = useTags();
  const categories = ["cuisine", "dietary", "dish-type", "flavor", "other"];
  const [tag, setTag] = useState({
    slug: "",
    category: "",
    label: { en: "", tr: "" },
  });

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
              onPress={() => {
                console.log(loading, tag);
                createTag(tag);
              }}
            >
              <ThemedText className=" text-white">Create Tag</ThemedText>
            </ThemedButton>
          </View>
        </View>
      </View>
    </View>
  );
};

export default TagMaker;
