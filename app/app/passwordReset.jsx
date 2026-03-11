import { View, Text, TouchableOpacity, StyleSheet, Image, TextInput} from "react-native";
import FsafeView from "../components/FsafeView";
import { useState } from "react";
import { router } from "expo-router";
import  { FontAwesome, Feather } from '@expo/vector-icons';


const passwordReset =()=>{
    const [showPassword, setShowPassword] =useState(false);
    return(
        <FsafeView>
             <TouchableOpacity syle={{alignSelf:'center'}} onPress={()=>router.back()}>
                <Image source={require('../assets/images/Left2.png')} style={styles.back}/>
            </TouchableOpacity>
            <View style={{flexDirection:'row', marginTop:64, alignSelf:'center', left:-54}}>
                <Text style={{fontFamily:'bold', fontSize:18}}>Create new password</Text>
                <Image source={require('../assets/images/lock.png')} style={{width:24, height:24, alignSelf:'center', marginLeft:24 }}/>
            </View>
            <View>
                <Image style={styles.overlay} source={require('../assets/images/Group.png')}/>
            </View>
            <View style={{marginTop:24, alignSelf:'center' }}>
                <Text style={{fontFamily:'medium', fontSize:15, alignSelf:'center', marginLeft:-46}}>Create your new password if you've forgotten it</Text>
            </View>
            <View style={styles.tags}>
                <Text style={{fontFamily:'semibold', alignSelf:'center'}}>Enter new password</Text>
            </View>
            <View style={styles.inputContainer}>
                <FontAwesome name="lock" size={24} color="#FF4D6D" />
                <TextInput placeholder='New password' secureTextEntry={!showPassword} placeholderTextColor={'#9B9B9B'} style={styles.input}/>
                <TouchableOpacity style={{marginLeft:110}} onPress={()=>setShowPassword(!showPassword)}>
                    <Feather name={showPassword?'eye':'eye-off'} size={24} color="#383838"/>
                </TouchableOpacity>
            </View>
            <View style={styles.tags}>
                <Text style={{fontFamily:'semibold', alignSelf:'center'}}>Comfirm new password</Text>
            </View>
            <View style={styles.inputContainer}>
                <FontAwesome name="lock" size={24} color="#FF4D6D" />
                <TextInput placeholder='Comfirm new password' secureTextEntry={!showPassword} placeholderTextColor={'#9B9B9B'} style={styles.input}/>
                <TouchableOpacity style={{marginLeft:110}} onPress={()=>setShowPassword(!showPassword)}>
                    <Feather name={showPassword?'eye':'eye-off'} size={24} color="#383838"/>
                </TouchableOpacity>
            </View>
            <TouchableOpacity onPress={()=>router.push('/login')} style={{width:355, marginTop:209, marginLeft:-30, alignSelf:'center', alignItems:'center', height:48,backgroundColor:'#FF4D6D',borderRadius:30, justifyContent:'center'}}>
                <Text style={{fontFamily:'semibold', fontSize:19, color:'white' }}>Save New Password</Text>
            </TouchableOpacity>
        </FsafeView>

    )
}
const styles = StyleSheet.create({
    back:{
        width:24,
        height:24,
        resizeMode:'contain',
        alignSelf:'center', 
        left:-200
    },
    overlay:{
    width:300,
    height:100,
    left:35,
    alignSelf:'center',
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
        marginTop:15,
        alignSelf:'center',
        marginLeft:-300
    },
})    
    export default passwordReset;