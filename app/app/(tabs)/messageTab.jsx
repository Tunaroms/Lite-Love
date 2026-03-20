import { ScrollView , Text, View, Image, TouchableOpacity, StyleSheet, TextInput, Pressable, FlatList} from "react-native";
import FsafeView from "../../components/FsafeView";
import MessageItem from "../../components/messageItem";
import {useState} from "react";

const messages = [
  {
    id: "1",
    name: "Jenny Wilson",
    message: "Let's meet tomorrow!",
    time: "2 min ago",
    avatar: require("../../assets/images/Ellipse 66.png"),
  },
  {
    id: "2",
    name: "Jane Cooper",
    message: "Hi! How's going on?",
    time: "1 hour ago",
    avatar: require("../../assets/images/Ellipse 67.png"),
  },
  {
    id: "3",
    name: "Theresa Webb",
    message: "Any plan for Fridays?",
    time: "1 hour ago",
    avatar: require("../../assets/images/Ellipse 68.png"),
  },
  {
    id: "4",
    name: "Jerome Bell",
    message: "Any plan for Fridays?",
    time: "18 mins ago",
    avatar: require("../../assets/images/Ellipse 76.png"),
  },
  {
    id: "5",
    name: "Arlene McCoy",
    message: "Its been a while i saw you",
    time: "30 mins ago",
    avatar: require("../../assets/images/Ellipse 74.png"),
  },
  {
    id: "6",
    name: "Jane Cooper",
    message: "Hi! How's going on?",
    time: "1 hour ago",
    avatar: require("../../assets/images/Ellipse 67.png"),
  },
  {
    id: "7",
    name: "Jenny Wilson",
    message: "Let's meet tomorrow!",
    time: "2 min ago",
    avatar: require("../../assets/images/Ellipse 66.png"),
  },
];

const MessageTab = ()=>{
    const [searchQuery, setSearchQuery] = useState('');

    const filteredMessages = messages.filter((item) => {
        return item.name.toLowerCase().includes(searchQuery.toLowerCase());
    });

    const Reel = ({source, text, style, isMyStory=false})=>{
        return(
            <Pressable style={{alignItems:'center', gap:5}}>
                <View style={styles.imageWrapper}>
                    <Image style={[style, {borderRadius:35}]}  source={source}
                        resizeMode="cover"/>
                        {isMyStory && (
                        <Image source={require('../../assets/images/Group 149.png')} style={styles.plusIcon}
                        resizeMode="contain"/>
                    )}
                </View>    
            <Text style={{marginTop:4}}>{text}</Text>
            </Pressable>
            
        )
    };
    
    return(
        <FsafeView style={{flex:1}}>
            <View style={{flexDirection:'row', alignItems:'center', marginTop:20, gap:105, justifyContent:'flex-start'}}>
                <Image source={require('../../assets/images/Group 3.png')} style={{ height:70, width:70}}/>
                <Text style={{fontFamily:'bold', fontSize:23}}>Message</Text>
            </View>
            <View style={styles.inputContainer}>
                <Image 
                    source={require('../../assets/images/Home 4.png')} 
                    style={{ height: 24, width: 24, resizeMode: 'contain' }}/>
                <TextInput
                    style={styles.input}
                    placeholder="Search here"
                    placeholderTextColor="white"
                    value={searchQuery}
                    onChangeText={(text) => setSearchQuery(text)}/>
            </View>
            <View>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.reelContainer}>
                <Reel text={'My Story'} source={require('../../assets/images/Ellipse 59.png')} style={{height:70, width:70}}/>
                <Reel text={'Julie'} source={require('../../assets/images/Ellipse 60.png')} style={{height:70, width:80}}/>
                <Reel text={'Darrell'} source={require('../../assets/images/Ellipse 61.png')} style={{height:70, width:70}}/>
                <Reel text={'Tanya'} source={require('../../assets/images/Ellipse 62.png')} style={{height:70, width:70}}/>
                <Reel text={'Kristin'} source={require('../../assets/images/Ellipse 64.png')} style={{height:70, width:70}}/>
                <Reel text={'Tarella'} source={require('../../assets/images/Ellipse 59.png')} style={{height:70, width:70}}/>
            </ScrollView>
            </View>
            <FlatList
                data={filteredMessages}
                renderItem={({ item }) => <MessageItem item={item} />}
                keyExtractor={(item) => item.id}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{paddingBottom:10}}/>            
        </FsafeView>
    )}
    const styles = StyleSheet.create({
      inputContainer:{
        alignSelf:'center',
        flexDirection:'row',
        borderWidth:1,
        borderRadius:25,
        width:355,
        height:48,
        paddingHorizontal:21,
        alignItems:'center',
        backgroundColor:'#FF4D6D'
    },
    input:{
        fontFamily:'semibold',
        fontsize:30,
        marginLeft:10,
        alignSelf:'center',
        outlineStyle:'none',
        color:'white'
    },
    reelPic: {
        width:70,
        height:70
    },
    imageWrapper: {
        position:'relative',
        top:0
    },
    plusIcon: {
        position:'absolute',
        bottom:-2,
        right:-2,
        width:25,
        height:25,
        zIndex:10
    },
    reelContainer: {
        marginTop:8,
        gap:15,
        alignItems:'flex-start',
        paddingLeft:20,
        flexDirection:'row'
    },
    input:{
        fontFamily:'semibold',
        fontSize:16,
        marginLeft:10,
        flex:1,
        color:'white'
    },
})
    export default MessageTab;