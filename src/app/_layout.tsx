import { Stack } from "expo-router";

//import constants
import { Strings } from "@/constants";

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerTitle: Strings.Articles,
      }}
    />
  );
}
