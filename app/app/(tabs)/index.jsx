import { View, ScrollView, Text, TouchableOpacity, StyleSheet, Image, TextInput, Pressable} from "react-native";
import FsafeView from "../../components/FsafeView";
import { useState } from "react";
import { router } from "expo-router";
import Feather from '@expo/vector-icons/Feather';


const Home =()=>{
    return(
        <FsafeView>
            <View style={{flexDirection:'row', gap:300, alignSelf:'center'}}>
                <TouchableOpacity onPress={()=>router.back()}>
                    <Feather name="log-out" size={24} color="#FF4D6D"/>
                </TouchableOpacity>
                <TouchableOpacity>
                    <Image source={require('../../assets/images/Frame 12.png')} style={{width:60, height:30,borderRadius:4, alignSelf:'center'}}/>
                </TouchableOpacity>
            </View>
            <View  style={{marginTop:40, alignSelf:'center'}}>
                <TouchableOpacity>
                    <Image source={require('../../assets/images/Group 2.png')} style={{width:170, height:170, alignSelf:'center'}}/>
                </TouchableOpacity>
            </View>
            <View style={{marginTop:10, alignSelf:'center'}}>
                <Text style={{fontFamily:'semibold', fontSize:24, alignSelf:'center'}}>Jane Cooper</Text>
                <Text style={{alignSelf:'center', fontFamily:'regular', fontSize:15}}>Vanadzor, 27</Text>
                <TouchableOpacity style={{width:95, marginTop:9, alignSelf:'center', alignItems:'center', height:38,backgroundColor:'#FF4D6D',borderRadius:30, justifyContent:'center'}}>
                    <Text style={{fontFamily:'semibold', fontSize:19, color:'white' }}>Like</Text>
                </TouchableOpacity>
            </View>
            <View style={{flexDirection:'row', alignSelf:'center', gap:240, marginTop:20}}>
                <Text style={{fontFamily:'medium', fontSize:13}}>Gallery</Text>
                <Pressable style={{alignSelf:'center', color:'#FF4D6D', fontFamily:'regular', fontSize:10}}>Add Image</Pressable>
            </View>
            <ScrollView>
            <View style={{alignSelf:'center', flexDirection:'row', gap:14, marginTop:10}}>
                <Image source={require('../../assets/images/Rectangle 107.png')} style={{width:105, height:136, alignSelf:'center', borderRadius:5}}/>
                <Image source={require('../../assets/images/Rectangle 108.png')} style={{width:105, height:136, alignSelf:'center', borderRadius:5}}/>
                <Image source={require('../../assets/images/Rectangle 108.png')} style={{width:105, height:136, alignSelf:'center', borderRadius:5}}/>
            </View>
            <View style={{alignSelf:'center', flexDirection:'row', gap:14, marginTop:10}}>
                <Image source={require('../../assets/images/Rectangle 107.png')} style={{width:105, height:136, alignSelf:'center', borderRadius:5}}/>
                <Image source={require('../../assets/images/Rectangle 108.png')} style={{width:105, height:136, alignSelf:'center', borderRadius:5}}/>
                <Image source={require('../../assets/images/Rectangle 108.png')} style={{width:105, height:136, alignSelf:'center', borderRadius:5}}/>
            </View>
            </ScrollView>
        </FsafeView>
    )}
    const styles = StyleSheet.create({
    back:{
        width:24,
        height:24,
        resizeMode:'contain',
        alignSelf:'center'
    },
})
    export default Home;