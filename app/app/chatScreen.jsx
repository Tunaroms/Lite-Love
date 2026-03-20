import {View, Text, StyleSheet, FlatList, TextInput, TouchableOpacity, Image, KeyboardAvoidingView, Platform} from "react-native";
import { useState, useRef, useEffect } from "react";
import { useLocalSearchParams, useRouter } from "expo-router";

const Chat = () => {
    useEffect(()=>{
        setTimeout(()=>{
            flatListRef.current?.scrollToEnd({animated:false});
        },100);
    },[]);
    const flatListRef= useRef(null);
  const { name, avatar } = useLocalSearchParams();

  const [message, setMessage] = useState("");

  const [messages, setMessages] = useState([
    {
      id: "1",
      text: "Hello 👋",
      sender: "other",
    },
    {
      id: "2",
      text: "Hi! How are you?",
      sender: "me",
    },
    {
      id: "3",
      text: "Let's meet tomorrow!",
      sender: "other",
    },
    {
      id: "4",
      text: "Any plans for Friday?",
      sender: "me",
    },
    {
      id: "5",
      text: "Its been a while i saw you",
      sender: "other",
    },
  ]);

  // send message
  const sendMessage = () => {
    if (message.trim() === "") return;

     const newMessages =[
      ...messages,
      {
        id: Date.now().toString(),
        text: message,
        sender: "me",
      },
    ];
    setMessage (newMessages);
    setMessage("");
    setTimeout(()=>{
        flatListRef.current?.scrollToEnd({animated:true});
    })
  };

  // render each message
  const renderItem = ({ item }) => {
    const isMe = item.sender === "me";

    return (
      <View
        style={[
          styles.messageRow,
          { justifyContent: isMe ? "flex-end" : "flex-start" },
        ]}
      >
        {!isMe && (
          <Image source={avatar} style={styles.avatar} />
        )}

        <View
          style={[styles.bubble,
            {
              backgroundColor: isMe ? "#ff6b8a" : "#f1f1f1",
            },
          ]}
        >
          <Text style={{ color: isMe ? "#fff" : "#000" }}>
            {item.text}
          </Text>
        </View>

        {isMe && (
          <Image source={require('../assets/images/love .png')} style={styles.heart}/>
        )}
      </View>
    );
  };

  return (
    <KeyboardAvoidingView style={{flex:1}} behaviour={Platform.OS==='ios'?'padding':'height'}>
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Image onPress={()=>router.back()} source={require('../assets/images/Left2.png')} style={styles.backicon}/>
        <Text style={styles.headerText}>{name}</Text>
        <View style={{flexDirection:'row', gap:15, alignSelf:'flex-end'}}>
            <TouchableOpacity>
            <Image source={require('../assets/images/Call.png')} style={styles.iconTop}/>
            <Image source={require('../assets/images/Frame 2.png')} style={styles.iconTop}/>
            </TouchableOpacity>
        </View>
      </View>

      {/* Messages */}
      <View style={{flex:1}}>
        <FlatList
        ref={flatListRef}
        data={messages}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 15 }}
        onContentSizeChange={()=>flatListRef.current?.scrollToEnd({animated:true})}
        keyboardShouldPersistTaps='handled'/>

      {/* Input bar */}
      <View style={styles.inputContainer}>
        <View style={{flexDirection:'row', gap:10}}>
            <Image source={require('../assets/images/Group 149.png')} style={styles.icon}/>
            <Image source={require('../assets/images/Frame (1).png')} style={styles.icon}/>
            <Image source={require('../assets/images/Frame (2).png')} style={styles.icon}/>
        </View>
        <TextInput
          value={message}
          onChangeText={setMessage}
          placeholder="Message"
          style={styles.input}
        />

        <TouchableOpacity onPress={sendMessage}>
          <Image source={require('../assets/images/Vector (4).png')} style={styles.sendIcon}/>
        </TouchableOpacity>
      </View>
      </View>
    </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    marginTop:30
  },

  header: {
    padding: 15,
    alignItems: "center",
    borderBottomWidth: 1,
    borderColor: "#eee",
  },

  headerText: {
    fontSize: 18,
    fontWeight: "bold",
  },

  messageRow: {
    flexDirection: "row",
    alignItems: "flex-end",
    marginBottom: 10,
  },

  avatar: {
    width: 30,
    height: 30,
    borderRadius: 15,
    marginHorizontal: 5,
  },

  bubble: {
    maxWidth: "70%",
    padding: 10,
    borderRadius: 15,
  },

  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    padding: 10,
    borderTopWidth: 1,
    borderColor: "#ff6b8a",
    backgroundColor: "#fff",
  },

  input: {
    flex: 1,
    backgroundColor: "#ff6b8a",
    borderRadius: 10,
    paddingHorizontal: 15,
    marginRight: 10,
    height: 40,
    marginLeft: 15
  },
  icon:{
    width:28,
    height:28,
    color:'white'
},
  sendIcon:{
    width:24,
    height:24
},
  heart:{
    width:14,
    height:14,
    marginTop:3,
    alignSelf:'flex-start'
},
backicon:{
    width:25,
    height:25,
    alignSelf:'flex-start'
},
iconTop:{
    width:28,
    height:28
},
});
export default Chat;