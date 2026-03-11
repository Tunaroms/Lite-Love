import { ScrollView , Text, View, Image, TouchableOpacity, StyleSheet, TextInput, Pressable} from "react-native";
import FsafeView from "../../components/FsafeView";
import React from "react";

const MessageTab = ()=>{
    const Reel = (source, text)=>{
        return(
            <Pressable style={{alignItems:'center'}}>
            <Image style={{height:60, width:60}}  source={source}/>
            <Text>{text}</Text>
            </Pressable>
        )
    }
    return(
        <FsafeView>
            <View style={{flexDirection:'row', alignSelf:'center', marginTop:20, gap:100, marginLeft:-160}}>
                <Image source={require('../../assets/images/Group 3.png')} style={{ height:70, width:70}}/>
                <Text style={{fontFamily:'bold', fontSize:23}}>Message</Text>
            </View>
            <View>
            <Pressable style={styles.inputContainer}>
                <Image source={require('../../assets/images/Home 4.png')} style={{ height:24, width:24, resizeMode:'contain'}}/>
                <Text style={styles.input}>Search here</Text>
            </Pressable>
            </View>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{marginTop:8, gap:10, paddingLeft:20}}>
                <Reel text={'My Story'} source={require('../../assets/images/Ellipse 59.png')} style={{backgroundColor:'red'}} />
                <Reel text={'My Story'} source={require('../../assets/images/Ellipse 59.png')}/>
                <Reel text={'My Story'} source={require('../../assets/images/Ellipse 59.png')}/>
                <Reel text={'My Story'} source={require('../../assets/images/Ellipse 59.png')}/>
                <Reel text={'My Story'} source={require('../../assets/images/Ellipse 59.png')}/>
            </ScrollView>
        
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
})
    export default MessageTab;