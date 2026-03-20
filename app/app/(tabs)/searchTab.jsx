import React from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  TextInput
} from "react-native";
import FsafeView from "../../components/FsafeView";
import { useState } from "react";

const users = [
  {
    id: "1",
    name: "Kathryn Murphy",
    role: "Nursing Assistant",
    avatar: require("../../assets/images/Ellipse 72.png"),
  },
  {
    id: "2",
    name: "Wade Warren",
    role: "Web Designer",
    avatar: require("../../assets/images/Ellipse 73.png"),
  },
  {
    id: "3",
    name: "Arlene McCoy",
    role: "Marketing Coordinator",
    avatar: require("../../assets/images/Ellipse 74.png"),
  },
  {
    id: "4",
    name: "Theresa Webb",
    role: "President of Sales",
    avatar: require("../../assets/images/Ellipse 75.png"),
  },
  {
    id: "5",
    name: "Jerome Bell",
    role: "Marketing Coordinator",
    avatar: require("../../assets/images/Ellipse 76.png"),
  },
  {
    id: "6",
    name: "Marvin McKinney",
    role: "President of Sales",
    avatar: require("../../assets/images/Ellipse 60.png"),
  },
];

const Search = () => {
  const renderItem = ({ item }) => (
    <TouchableOpacity style={styles.itemContainer}>
      <Image source={item.avatar} style={styles.avatar} />

      <View style={{ marginLeft: 12 }}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.role}>{item.role}</Text>
      </View>
    </TouchableOpacity>
  );

  const [search, setSearch] = useState('');
  const filteredUsers = users.filter((item)=>
item.name.toLowerCase().includes(search.toLowerCase())
);


  return (
    <FsafeView>
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.iconBtn}>
          {/* BACK ICON */}
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Search</Text>

        <TouchableOpacity style={styles.iconBtn}>
          {/* SETTINGS ICON */}
        </TouchableOpacity>
      </View>
      <View style={styles.searchContainer}>
  {/* SEARCH ICON */}
  <Image
    source={require("../../assets/images/Home 4.png")}
    style={styles.searchIcon}
  />

  <TextInput
    placeholder="Search"
    placeholderTextColor="#999"
    value={search}
    onChangeText={setSearch}
    style={styles.searchInput}
  />
</View>

      {/* LIST */}
      <FlatList
        data={filteredUsers}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        ItemSeparatorComponent={() => <View style={styles.divider} />}
        showsVerticalScrollIndicator={false}
      />
    </FsafeView>
  );
};
const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 20,
  },

  headerTitle: {
    fontSize: 18,
    fontWeight: "600",
  },

  iconBtn: {
    width: 35,
    height: 35,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
  },

  itemContainer: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
  },

  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
  },

  name: {
    fontSize: 16,
    fontWeight: "600",
  },

  role: {
    fontSize: 13,
    color: "#888",
    marginTop: 2,
  },

  divider: {
    height: 1,
    backgroundColor: "#eee",
    marginVertical: 5,
  },
  searchContainer: {
  flexDirection: "row",
  alignItems: "center",
  backgroundColor: "#f2f2f2",
  borderRadius: 25,
  paddingHorizontal: 15,
  height: 45,
  marginBottom: 15,
},

searchIcon: {
  width: 18,
  height: 18,
  marginRight: 10,
  tintColor: "#999",
},

searchInput: {
  flex: 1,
  fontSize: 14,
},
});
export default Search;