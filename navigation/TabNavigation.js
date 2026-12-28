import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import MoviesScreen from "../screens/Movies";
import TVScreen from "../screens/TV";
import SearchScreen from "../screens/Search";
import { BG_COLOR } from "../constants/Colors";
import TabBarIcon from "../src/components/TabBarIcon";
import { headerStyles } from "./config";

const icon = name => ({
  tabBarIcon: ({ focused }) => <TabBarIcon focused={focused} name={name} />
});

export default createBottomTabNavigator({
  screenOptions: {
    ...headerStyles,
    tabBarShowLabel: false,
    tabBarStyle: { backgroundColor: BG_COLOR }
  },
  screens: {
    Movies: { screen: MoviesScreen, options: icon("film") },
    TV: { screen: TVScreen, options: icon("tv") },
    Search: { screen: SearchScreen, options: icon("search") }
  }
});
