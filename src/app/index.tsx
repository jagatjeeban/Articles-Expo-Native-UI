import { Stack } from "expo-router";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  ListRenderItem,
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

const _renderArticleItemSeparator = () => {
  return <View style={styles.height20} />;
};

const _renderArticleItem: ListRenderItem<Article> = ({ item }) => {
  return <ArticleListItem article={item} />;
};

const _renderArticlesEmptyState = () => {
  return <Text>No articles found</Text>;
};

export default function Index() {
  //states
  const [articles, setArticles] = useState<Article[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isError, setIsError] = useState<boolean>(false);
  const [searchInput, setSearchInput] = useState<string>("");
  const [isSorted, setIsSorted] = useState<boolean>(false);

  //refs
  const searchRef = useRef<SearchBarCommands>(null);

  //function to display the articles
  const displayedArticles = useMemo((): Article[] => {
    const searchQuery = searchInput.toLowerCase().trim();

    const filteredArticles = searchQuery
      ? articles.filter((item) =>
          item.title.toLowerCase().includes(searchQuery),
        )
      : articles;

    if (!isSorted) return filteredArticles;

    return [...filteredArticles].sort((a, b) => a.title.localeCompare(b.title));
  }, [articles, isSorted, searchInput]);

  //function to load the articles
  const loadArticles = useCallback(async () => {
    setIsLoading(true);
    try {
      const data = await fetchArticles();
      setArticles(data);
      setIsError(false);
    } catch (error) {
      console.log("Error in fetching articles", error);
      setIsError(true);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const _renderListHeader = useCallback(() => {
    return (
      <View style={[styles.listHeaderContainer, styles.height20]}>
        <Text>{`Showing ${displayedArticles.length} results`}</Text>
      </View>
    );
  }, [displayedArticles.length]);

  //function to toggle the sorting of articles alphabetically
  const toggleSortArticlesAlphabetically = useCallback(() => {
    setIsSorted((val) => !val);
  }, []);

  useEffect(() => {
    loadArticles();
  }, [loadArticles]);

  return (
    <>
      <Stack.Screen
        options={{
          headerTransparent: true,
          headerSearchBarOptions: {
            ref: searchRef,
            placeholder: "Search Articles",
            placement: "automatic",
            onChangeText: (e) => {
              setSearchInput(e.nativeEvent.text);
            },
          },
        }}
      />
      <Stack.Toolbar placement="right">
        <Stack.Toolbar.Button
          variant={isSorted ? "prominent" : "plain"}
          onPress={toggleSortArticlesAlphabetically}
        >
          {`Sort A-Z`}
        </Stack.Toolbar.Button>
      </Stack.Toolbar>
      <View style={styles.container}>
        {isLoading ? (
          <ActivityIndicator size={"large"} />
        ) : isError ? (
          <View>
            <Text>Unable to fetch articles.</Text>
            <Pressable style={styles.retryBtn} onPress={loadArticles}>
              <Text>Retry</Text>
            </Pressable>
          </View>
        ) : (
          <FlatList
            data={displayedArticles}
            refreshControl={
              <RefreshControl refreshing={isLoading} onRefresh={loadArticles} />
            }
            contentInsetAdjustmentBehavior={"automatic"}
            renderItem={_renderArticleItem}
            onScrollBeginDrag={() => searchRef.current?.blur()}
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
  },
  retryBtn: {
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 30,
    backgroundColor: "lightblue",
    alignSelf: "center",
    marginTop: 20,
  },
});
