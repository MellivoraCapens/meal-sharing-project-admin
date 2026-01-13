import React, { createContext, useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { flashError, flashSuccess } from "../utils/flashMessage";

interface TagProviderProps {
  children: React.ReactNode;
}

interface TagContextValue {
  tags: ITag[];
  loading: boolean;
  createTag: (tag: ITag, category: null | string) => Promise<boolean>;
  updateTag: (tag: ITag, category: null | string) => Promise<boolean>;
  updateTagStatus: (tag: ITag, category: null | string) => Promise<boolean>;
  getTagsByCategory: (category: string) => Promise<boolean>;
  getAllTags: () => Promise<void>;
}

export const TagContext = createContext<TagContextValue | undefined>(undefined);

export const TagProvider: React.FC<TagProviderProps> = ({ children }) => {
  const [tags, setTags] = useState<ITag[]>([]);
  const [loading, setLoading] = useState(false);

  const URL = process.env.EXPO_PUBLIC_API_URL;

  const getAllTags = async () => {
    const token = await AsyncStorage.getItem("token");
    setLoading(true);

    try {
      if (!token) {
        throw new Error("No token found");
      }
      const response = await fetch(URL + "/tag/get-all", {
        method: "GET",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
          Authorization: token,
        },
      });
      const text = await response.text();

      const data = await JSON.parse(text);
      if (!data.success) {
        flashError(data.error);
        throw new Error(data.error);
      }
      setTags(data.data);
    } catch (error) {
      console.error("Failed to fetch tags:", error);
    } finally {
      setLoading(false);
    }
  };

  const createTag = async (tag: ITag, category: null | string) => {
    const token = await AsyncStorage.getItem("token");
    setLoading(true);
    try {
      if (!token) {
        return;
      }
      const response = await fetch(URL + "/tag/create", {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
          Authorization: token,
        },
        body: JSON.stringify(tag),
      });
      const text = await response.text();

      const data = await JSON.parse(text);
      if (!data.success) {
        flashError(data.error);
        throw new Error(data.error);
      }
      flashSuccess(
        "Tag created!",
        `slug: ${data.data.slug}, category: ${data.data.category}`
      );
      console.log(data.data);
      if (category === tag.category) {
        getTagsByCategory(category);
      } else {
        getAllTags();
      }

      return data.success;
    } catch (error) {
      console.error("Failed to create tag:", error);
      return false;
    } finally {
      setLoading(false);
    }
  };

  const updateTag = async (tag: ITag, category: null | string) => {
    const token = await AsyncStorage.getItem("token");
    setLoading(true);
    try {
      if (!token) {
        throw new Error("No token found");
      }
      const body = {
        slug: tag.slug,
        category: tag.category,
        label: {
          en: tag.label.en,
          tr: tag.label.tr,
        },
      };

      const response = await fetch(URL + `/tag/update/${tag._id}`, {
        method: "PUT",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
          Authorization: token,
        },
        body: JSON.stringify(body),
      });
      const text = await response.text();
      const data = await JSON.parse(text);

      if (!data.success) {
        flashError(data.error);
        throw new Error(data.error);
      }
      if (category) {
        await getTagsByCategory(category);
      } else {
        await getAllTags();
      }
      flashSuccess(data.message);
      return true;
    } catch (error) {
      console.error("Failed to update tag:", error);
      return false;
    } finally {
      setLoading(false);
    }
  };

  const updateTagStatus = async (tag: ITag, category: null | string) => {
    const token = await AsyncStorage.getItem("token");
    setLoading(true);
    try {
      if (!token) {
        throw new Error("No token found");
      }

      const response = await fetch(
        URL + `/tag/status/${tag._id}/${tag.status}`,
        {
          method: "PUT",
          headers: {
            Authorization: token,
          },
        }
      );
      const text = await response.text();
      const data = await JSON.parse(text);

      if (!data.success) {
        flashError(data.error);
        throw new Error(data.error);
      }
      console.log(data.message);
      flashSuccess(
        data.message,
        "status: " + (tag.status === "deleted" ? "active" : "deleted")
      );
      console.log(data);
      if (category) {
        await getTagsByCategory(category);
      } else {
        await getAllTags();
      }
      return data.success;
    } catch (error) {
      console.error("Failed to update tag:", error);
      return false;
    } finally {
      setLoading(false);
    }
  };

  const getTagsByCategory = async (category: string) => {
    const token = await AsyncStorage.getItem("token");
    setLoading(true);
    try {
      if (!token) {
        throw new Error("No token found");
      }

      const response = await fetch(URL + `/tag/${category}`, {
        method: "GET",
        headers: {
          Authorization: token,
        },
      });
      const text = await response.text();
      const data = await JSON.parse(text);

      if (!data.success) {
        flashError(data.error);
        throw new Error(data.error);
      }

      setTags(data.data);
      return data.success;
    } catch (error) {
      console.error("Failed to fetch tags by Category:", error);
      return false;
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getAllTags();
  }, []);

  return (
    <TagContext.Provider
      value={{
        tags,
        createTag,
        updateTag,
        updateTagStatus,
        getAllTags,
        getTagsByCategory,
        loading,
      }}
    >
      {children}
    </TagContext.Provider>
  );
};
