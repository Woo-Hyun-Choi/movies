import { createStaticNavigation } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import TabNavigation from "./TabNavigation";
import DetailScreen from "../screens/Detail";
import { headerStyles } from "./config";

const MainNavigation = createNativeStackNavigator({
  screenOptions: { ...headerStyles, headerBackButtonDisplayMode: "minimal" },
  screens: {
    Tabs: { screen: TabNavigation, options: { headerShown: false } },
    Detail: {
      screen: DetailScreen,
      options: ({ route }) => ({ title: route.params.title })
    }
  }
});

export default createStaticNavigation(MainNavigation);
