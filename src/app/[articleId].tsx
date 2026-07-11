import { useQuery } from "@tanstack/react-query";
import { useLocalSearchParams } from "expo-router";
import { useMemo } from "react";
import { StyleSheet, Text, View } from "react-native";

//import apis
import { fetchArticles } from "@/features/articles/api";

//import types
import { Article } from "@/features/articles/types";

const ArticleDetails = () => {
  const { articleId } = useLocalSearchParams();

  const { data = [] } = useQuery({
    queryKey: ["articles"],
    queryFn: fetchArticles,
  });

  const selectedArticle = useMemo((): Article | undefined => {
    return data.find((item) => item.id === Number(articleId));
  }, [data, articleId]);

  return (
    <View>
      <Text style={styles.headerTitle}>{selectedArticle?.title}</Text>
      <Text style={styles.bodyText}>{selectedArticle?.body}</Text>
    </View>
  );
};

export default ArticleDetails;

const styles = StyleSheet.create({
  headerTitle: {
    fontSize: 20,
    fontWeight: "600",
    marginTop: 20,
    marginHorizontal: 20,
  },
  bodyText: {
    fontSize: 16,
    margin: 20,
  },
});
