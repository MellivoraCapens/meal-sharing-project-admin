import "../../global.css";
import { SafeAreaProvider } from "react-native-safe-area-context";
import UserOnly from "../../Components/Auth/UserOnly";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Home from "./home";
import Profile from "./profile";
import { Ionicons } from "@expo/vector-icons";
import Search from "./search";
import Test from "./test";
import CustomTabBar from "../../Components/CustomTabBar";
import { TagProvider } from "../../Contexts/TagContext";

export default function TabLayout() {
  const Tab = createBottomTabNavigator();

  return (
    <UserOnly>
      <TagProvider>
        <SafeAreaProvider>
          <Tab.Navigator
            screenOptions={{ animation: "fade" }}
            tabBar={(props) => <CustomTabBar {...props} />}
          >
            <Tab.Screen
              name="home"
              component={Home}
              options={{
                headerShown: false,
                title: "Home",
                tabBarIcon: ({ focused }) => (
                  <Ionicons
                    color={focused ? "#fff" : "#737373"}
                    size={24}
                    name={focused ? "home" : "home-outline"}
                  />
                ),
              }}
            />
            <Tab.Screen
              name="search"
              component={Search}
              options={{
                headerShown: false,
                title: "Search",
                tabBarIcon: ({ focused }) => (
                  <Ionicons
                    color={focused ? "#fff" : "#737373"}
                    size={24}
                    name={focused ? "search" : "search-outline"}
                  />
                ),
              }}
            />
            <Tab.Screen
              name="test"
              component={Test}
              options={{
                headerShown: false,
                title: "Test",
                tabBarIcon: ({ focused }) => (
                  <Ionicons
                    color={focused ? "#fff" : "#737373"}
                    size={24}
                    name={focused ? "grid" : "grid-outline"}
                  />
                ),
              }}
            />
            <Tab.Screen
              name="profile"
              component={Profile}
              options={{
                headerShown: false,
                title: "Profile",
                tabBarIcon: ({ focused }) => (
                  <Ionicons
                    color={focused ? "#fff" : "#737373"}
                    size={24}
                    name={focused ? "person" : "person-outline"}
                  />
                ),
              }}
            />
          </Tab.Navigator>
        </SafeAreaProvider>
      </TagProvider>
    </UserOnly>
  );
}
