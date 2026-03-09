import { Stack } from "expo-router";

export default function DashboardLayout() {

  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{ title: "Dashboard", headerLeft: () => null }}
      />

      <Stack.Screen
        name="expense"
        options={{ title: "Expense Details" }}
      />

      <Stack.Screen
        name="budget"
        options={{ title: "Monthly Budget" }}
      />
    </Stack>
  );

}