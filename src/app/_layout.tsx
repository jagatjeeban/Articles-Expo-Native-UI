import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Stack } from "expo-router";

//import constants
import { Strings } from "@/constants";

const queryClient = new QueryClient();

export default function RootLayout() {
  return (
    <QueryClientProvider client={queryClient}>
      <Stack>
        <Stack.Screen
          name="index"
          options={{ headerTitle: Strings.Articles }}
        />
        <Stack.Screen
          name="[articleId]"
          options={{ headerTitle: "Article Details" }}
        />
      </Stack>
    </QueryClientProvider>
  );
}
