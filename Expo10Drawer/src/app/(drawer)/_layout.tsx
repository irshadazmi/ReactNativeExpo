import { Drawer } from "expo-router/drawer";
import { Pressable, Text } from "react-native";
import { useRouter } from "expo-router";

export default function DrawerLayout() {

  const router = useRouter();

  const logout = () => {
    router.replace("/login");
  };

  return (

    <Drawer
      screenOptions={{
        headerRight: () => (
          <Pressable onPress={logout} style={{ marginRight: 15 }}>
            <Text>Logout</Text>
          </Pressable>
        )
      }}
    >

      <Drawer.Screen
        name="(tabs)"
        options={{ title: "Dashboard" }}
      />

      <Drawer.Screen
        name="insights"
        options={{ title: "Insights" }}
      />

      <Drawer.Screen
        name="help"
        options={{ title: "Help" }}
      />

      <Drawer.Screen
        name="settings"
        options={{ title: "Settings" }}
      />

      <Drawer.Screen
        name="about"
        options={{ title: "About" }}
      />

    </Drawer>

  );

}