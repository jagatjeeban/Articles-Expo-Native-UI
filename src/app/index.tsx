import { useQuery } from "@tanstack/react-query";
import { router, Stack } from "expo-router";
import { useCallback, useMemo, useRef, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  ListRenderItem,
  Platform,
  Pressable,
  RefreshControl,
  StyleSheet,
  Text,
  View,
} from "react-native";

//import article components
import { ArticleListItem } from "@/features/articles/components";

//import apis
import { fetchArticles } from "@/features/articles/api";

//import types
import type { SearchBarCommands } from "react-native-screens";
import { Article } from "../features/articles/types";

//import constants
import { Strings } from "@/constants";

const _renderArticleItemSeparator = () => {
  return <View style={styles.height20} />;
};

const _renderArticlesEmptyState = () => {
  return <Text>No articles found</Text>;
};

export default function Index() {
  const { isLoading, isError, data, refetch } = useQuery({
    queryKey: ["articles"],
    queryFn: fetchArticles,
  });

  //states
  const [searchInput, setSearchInput] = useState<string>("");
  const [isSorted, setIsSorted] = useState<boolean>(false);

  //refs
  const searchRef = useRef<SearchBarCommands>(null);

  //function to display the articles
  const displayedArticles = useMemo((): Article[] => {
    const articles = data ?? [];
    const searchQuery = searchInput.toLowerCase().trim();

    const filteredArticles = searchQuery
      ? articles.filter((item) =>
          item.title.toLowerCase().includes(searchQuery),
        )
      : articles;

    if (!isSorted) return filteredArticles;

    return [...filteredArticles].sort((a, b) => a.title.localeCompare(b.title));
  }, [data, isSorted, searchInput]);

  const _renderListHeader = useCallback(() => {
    const count = displayedArticles.length;
    return (
      <View style={[styles.listHeaderContainer, styles.height20]}>
        {count > 0 && (
          <Text>{`Showing ${count} ${count > 1 ? "results" : "result"}`}</Text>
        )}
      </View>
    );
  }, [displayedArticles.length]);

  const _renderArticleItem: ListRenderItem<Article> = useCallback(
    ({ item }) => {
      return <ArticleListItem article={item} onClick={navigateToDetails} />;
    },
    [],
  );

  //function to toggle the sorting of articles alphabetically
  const toggleSortArticlesAlphabetically = useCallback(() => {
    setIsSorted((val) => !val);
  }, []);

  //function to navigate to the article details
  const navigateToDetails = useCallback((articleId: number) => {
    router.push({ pathname: "/[articleId]", params: { articleId: articleId } });
  }, []);

  //function to handle the scroll begin drag
  const handleScrollBeginDrag = useCallback(() => {
    if (searchRef.current) searchRef.current?.blur();
  }, [searchRef]);

  return (
    <>
      <Stack.Screen
        options={{
          headerTransparent: Platform.OS === "ios",
          headerSearchBarOptions: {
            ref: searchRef,
            placeholder: Strings.SearchArticles,
            tintColor: "black",
            placement: "automatic",
            onChangeText: (e) => {
              setSearchInput(e.nativeEvent.text);
            },
          },
        }}
      />
      <Stack.Toolbar placement="right" asChild>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={"Sort A-Z"}
          onPress={toggleSortArticlesAlphabetically}
          style={[
            styles.sortButton,
            {
              backgroundColor:
                Platform.OS === "android"
                  ? isSorted
                    ? "lightblue"
                    : "lightgrey"
                  : undefined,
            },
          ]}
        >
          <Text>{isSorted ? "Original" : `Sort A-Z`}</Text>
        </Pressable>
      </Stack.Toolbar>
      <View style={styles.container}>
        {isLoading ? (
          <ActivityIndicator size={"large"} />
        ) : isError ? (
          <View>
            <Text>Unable to fetch articles.</Text>
            <Pressable style={styles.retryBtn} onPress={() => refetch()}>
              <Text>Retry</Text>
            </Pressable>
          </View>
        ) : (
          <FlatList
            data={displayedArticles}
            refreshControl={
              <RefreshControl refreshing={isLoading} onRefresh={refetch} />
            }
            contentInsetAdjustmentBehavior={"automatic"}
            renderItem={_renderArticleItem}
            onScrollBeginDrag={handleScrollBeginDrag}
            ItemSeparatorComponent={_renderArticleItemSeparator}
            ListHeaderComponent={_renderListHeader}
            ListFooterComponent={_renderArticleItemSeparator}
            ListEmptyComponent={_renderArticlesEmptyState}
            keyExtractor={(item: Article) => item.id.toString()}
          />
        )}
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  height20: {
    height: 20,
  },
  listHeaderContainer: {
    marginLeft: 20,
    marginBottom: 10,
    marginTop: Platform.OS === "android" ? 10 : undefined,
  },
  retryBtn: {
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 30,
    backgroundColor: "lightblue",
    alignSelf: "center",
    marginTop: 20,
  },
  sortButton: {
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 20,
  },
});
