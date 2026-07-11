import { Pressable, StyleSheet, Text } from "react-native";

//import types
import { Article } from "@/features/articles/types";

type ArticleListItemProps = {
  article: Article;
  onClick: (id: number) => void;
};

const ArticleListItem = ({ article, onClick }: ArticleListItemProps) => {
  return (
    <Pressable
      onPress={() => onClick(article.id)}
      style={[styles.mainContainer, styles.shadow]}
    >
      <Text numberOfLines={2} style={styles.titleContainer}>
        {article.title}
      </Text>
      <Text>{article.body}</Text>
    </Pressable>
  );
};

export default ArticleListItem;

const styles = StyleSheet.create({
  mainContainer: {
    backgroundColor: "white",
    padding: 15,
    borderRadius: 20,
    marginHorizontal: 20,
  },
  shadow: {
    shadowColor: "lightgrey",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.7,
    shadowRadius: 20,
    elevation: 20,
  },
  titleContainer: {
    fontSize: 20,
    fontWeight: "600",
    marginBottom: 20,
  },
});
