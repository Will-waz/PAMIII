import React from "react";
import { View, Text, FlatList, Image } from "react-native";

const App = () => {
  // Array de dados
  const data = [
    {
      id: "1",
      title: "Enantato de testoterona",
      description: "Descrição do livro A",
      image: require ("./images/e1.jpg"),
    },
    {
      id: "2",
      title: "Acetato de trembolona",
      description: "Descrição do livro B",
      image: require ("./images/t1.jpg"),
    },
    {
      id: "3",
      title: "Durateston",
      description: "Descrição do livro C",
      image:  require ("./images/d1.jpg"),
    },
  ];

  // Renderização de cada item
  const renderItem = ({ item }) => (
    <View style={{ flexDirection: "row", margin: 10, alignItems: "center" }}>
      <Image
        source={ item.image }
        style={{ width: 60, height: 60, borderRadius: 8, marginRight: 10 }}
      />
      <View>
        <Text style={{ fontSize: 18, fontWeight: "bold" }}>{item.title}</Text>
        <Text>{item.description}</Text>
      </View>
    </View>
  );

  return (
    <View style={{ flex: 1, paddingTop: 40 }}>
      <FlatList
        data={data}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
      />
    </View>
  );
};

export default App;