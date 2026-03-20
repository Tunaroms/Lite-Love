import { View, Text, Image, StyleSheet, TouchableOpacity } from "react-native";
import {useRouter} from 'expo-router';

const MessageItem = ({item}) =>{
    const router=useRouter();
    const handlePress = ()=>{
        router.push({
            pathname:'/chatScreen',
            params:{name: item.name, image: item.avatar}
        });
    };
    return(
        <TouchableOpacity onPress={handlePress}>
            <View style={styles.row} >
            <Image source={item.avatar} style={styles.avatar} />

      <View style={styles.textContainer}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.message}>{item.message}</Text>
      </View>

      <View style={styles.rightSide}>
        <Text style={styles.time}>{item.time}</Text>
        <View style={styles.dot} />
      </View>
    </View>
    </TouchableOpacity>
    )
};
const styles = StyleSheet.create({
    row: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 15,
  },

  avatar: {
    width: 55,
    height: 55,
    borderRadius: 30,
  },

  textContainer: {
    flex: 1,
    marginLeft: 12,
  },

  name: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1c1c1c",
  },

  message: {
    fontSize: 14,
    color: "#8e8e8e",
    marginTop: 3,
  },

  rightSide: {
    alignItems: "flex-end",
  },

  time: {
    fontSize: 12,
    color: "#ff6b8a",
  },

  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#ff6b8a",
    marginTop: 5,
  }
})
    export default MessageItem;