import React, { createContext, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export interface ITag {
  slug: string;
  category: string;
  label: {
    en: string;
    tr: string;
  };
}

interface TagProviderProps {
  children: React.ReactNode;
}

export const TagContext = createContext({
  tags: [] as ITag[],
  loading: false,
  createTag: async (tag: ITag) => {},
  getAllTags: async () => {},
});

export const TagProvider: React.FC<TagProviderProps> = ({ children }) => {
  const [tags, setTags] = useState<ITag[]>([]);
  const [loading, setLoading] = useState(false);

  const URL = "http://" + "192.168.1.106" + ":2025/api/v1";

  const getAllTags = async () => {
    const token = await AsyncStorage.getItem("token");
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
        throw new Error(data.error);
      }
      setTags(data.data);
    } catch (error) {
      console.error("Failed to fetch tags:", error);
    }
  };

  const createTag = async (tag: ITag) => {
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
        throw new Error(data.error);
      }
      console.log(data.data);
      setTags((prevTags) => [...prevTags, data.data]);
    } catch (error) {
      console.error("Failed to create tag:", error);
    } finally {
      console.log(loading);
      setLoading(false);
    }
  };

  return (
    <TagContext.Provider value={{ tags, createTag, getAllTags, loading }}>
      {children}
    </TagContext.Provider>
  );
};
