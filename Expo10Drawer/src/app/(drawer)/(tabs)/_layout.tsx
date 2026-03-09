import { Tabs } from "expo-router";
import { IconSymbol } from "../../../components/ui/icon-symbol";

export default function TabLayout() {

  return (

    <Tabs screenOptions={{ headerShown: false }}>

      <Tabs.Screen
        name="dashboard"
        options={{
          title: "Dashboard",
          tabBarIcon: ({ color }) => (
            <IconSymbol name="house.fill" size={24} color={color} />
          )
        }}
      />

      <Tabs.Screen
        name="transactions"
        options={{
          title: "Transactions",
          tabBarIcon: ({ color }) => (
            <IconSymbol name="list.bullet.rectangle" size={24} color={color} />
          )
        }}
      />

      <Tabs.Screen
        name="budget"
        options={{
          title: "Budget",
          tabBarIcon: ({ color }) => (
            <IconSymbol name="dollarsign.circle.fill" size={24} color={color} />
          )
        }}
      />

    </Tabs>

  );

}