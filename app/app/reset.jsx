import { View, Text, TouchableOpacity, StyleSheet, Image, TextInput } from "react-native";
import FsafeView from "../components/FsafeView";
import { useState } from "react";
import { router } from "expo-router";
import  { Entypo } from '@expo/vector-icons';


const passwordReset=()=>{
    return(
        <FsafeView>
            <TouchableOpacity syle={{alignSelf:'center'}} onPress={()=>router.back()}>
                            <Image source={require('../assets/images/Left2.png')} style={styles.back}/>
             </TouchableOpacity>
            <View style={{flexDirection:'row', marginTop:64, alignSelf:'center', left:-50, gap:25}}>
                <Text style={{fontFamily:'bold', fontSize:19}}>Reset your password</Text>
                <Image source={require('../assets/images/key.png')} style={{width:24, height:24, alignSelf:'center', marginLeft:-24 }}/>
            </View >
            <View style={{marginTop:24, alignSelf:'center' }}>
                <Text style={{fontFamily:'medium', fontSize:15, alignSelf:'center', marginLeft:-46}}>enter your email we will send an OTP in the next step to reset your password</Text>
            </View>
            <View>
                 <Image style={styles.overlay} source={require('../assets/images/Group.png')}/>
            </View>
            <View style={styles.tags}>
                <Text style={{fontFamily:'semibold',alignSelf:'center' }}>Email</Text>
            </View>
            <View style={styles.inputContainer}>
                <Entypo name="mail" size={24} color="#FF4D6D"/>
                <TextInput placeholder='Email here' placeholderTextColor={'#9B9B9B'} style={styles.input}/>
            </View>
            <TouchableOpacity onPress={()=>router.push('/otp')} style={{width:355, marginTop:209, marginLeft:-30, alignSelf:'center', alignItems:'center', height:48,backgroundColor:'#FF4D6D',borderRadius:30, justifyContent:'center'}}>
                    <Text style={{fontFamily:'semibold', fontSize:19, color:'white' }}>Next</Text>
            </TouchableOpacity>
        </FsafeView>

    )}
const styles = StyleSheet.create({
    back:{
        width:24,
        height:24,
        resizeMode:'contain',
        alignSelf:'center', 
        left:-200
    },
    inputContainer:{
        alignSelf:'center',
        flexDirection:'row',
        borderWidth:1,
        borderRadius:25,
        width:355,
        height:48,
        marginTop:8,
        paddingHorizontal:11,
        marginLeft:-30,
        alignItems:'center'
    },
    input:{
        fontsize:30,
        marginLeft:10,
        alignSelf:'center',
        outlineStyle:'none',
    },
    tags:{
        marginTop:5,
        alignSelf:'center',
        marginLeft:-300
    },
    overlay:{
    width:300,
    height:100,
    left:35,
    alignSelf:'center',
    },
})
    export default passwordReset;