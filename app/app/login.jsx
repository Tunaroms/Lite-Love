import { Text, View, Modal, Image, TouchableOpacity, StyleSheet, TextInput, Linking, Pressable } from "react-native";
import FsafeView from "../components/FsafeView";
import { router } from "expo-router";
import  { Entypo, FontAwesome, AntDesign, Feather } from '@expo/vector-icons';
import { useState, useEffect } from "react";

const Login=()=>{
     const [showPassword, setShowPassword] =useState(false);

     const handleFacebookPress =()=>{
         Linking.openURL('https://www.facebook.com')};
     
     const googleHandle =()=>{
         Linking.openURL('https://www.google.com')};

const [modalVisible, setModalVisible]= useState(false);
useEffect(()=>{
    let timer;
    if (modalVisible) {
        timer=setTimeout(()=>{
            setModalVisible(false);
      router.push('./messageTab');
    },3000);
}
return()=>clearTimeout(timer);
}, [modalVisible]);

    return(
        <FsafeView>
            <TouchableOpacity syle={{alignSelf:'center'}} onPress={()=>router.back()}>
                <Image source={require('../assets/images/Left2.png')} style={styles.back}/>
            </TouchableOpacity>
            <View>
                <Image style={styles.logo} source={require('../assets/images/Group547.png')}/>
            </View>
            <View style={styles.tags}>
                <Text style={{fontFamily:'semibold',alignSelf:'center' }}>Email</Text>
            </View>
            <View style={styles.inputContainer}>
                <Entypo name="mail" size={24} color="#FF4D6D"/>
                <TextInput placeholder='Email here' placeholderTextColor={'#9B9B9B'} style={styles.input}/>
            </View>
            <View style={styles.tags}>
                <Text style={{fontFamily:'semibold', alignSelf:'center'}}>Password</Text>
            </View>
            <View style={styles.inputContainer}>
                <FontAwesome name="lock" size={24} color="#FF4D6D" />
                <TextInput placeholder='password here' secureTextEntry={!showPassword} placeholderTextColor={'#9B9B9B'} style={styles.input}/>
                <TouchableOpacity style={{marginLeft:110}} onPress={()=>setShowPassword(!showPassword)}>
                    <Feather name={showPassword?'eye':'eye-off'} size={24} color="#383838"/>
                </TouchableOpacity>
            </View>
            <View>
                <TouchableOpacity onPress={()=>router.push('/reset')} style={{alignSelf:'center', left:100, marginTop:14}}>
                    <Text style={{fontSize:13}}>
                        Forgot password?
                    </Text>
                </TouchableOpacity>
            </View>
            <TouchableOpacity onPress={()=>setModalVisible(true)} style={{width:355, marginTop:29, marginLeft:-30, alignSelf:'center', alignItems:'center', height:48,backgroundColor:'#FF4D6D',borderRadius:30, justifyContent:'center'}}>
                    <Text style={{fontFamily:'semibold', fontSize:19, color:'white' }}>Log In</Text>
            </TouchableOpacity>
            <View style={{flexDirection:'row',  alignItems:'center', justifyContent:'center', marginVertical:20}}>
                    <View style={{height:1, flex:1, backgroundColor:'black'}}/>
                    <Text style={{fontSize:14, marginHorizontal:10, fontFamily:'light'}}>Or Continue With</Text>
                    <View style={{height:1, flex:1, backgroundColor:'black'}}/>
                </View>
                <View style={{flexDirection:'row', marginTop:0, gap:30, alignContent:'center', alignSelf:'center'}}>
                    <TouchableOpacity onPress={handleFacebookPress}>
                        <Image style={styles.fbgg} source={require('../assets/images/image 1.png')}/>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={googleHandle}>
                        <Image style={styles.fbgg} source={require('../assets/images/image 2.png')}/>
                    </TouchableOpacity>
                </View>
                <View style={{marginTop:0, flexDirection:'row', gap:10, alignSelf:'center'}}>
                    <Text style={{fontFamily:'light', fontSize:14}}>Don't have an account?</Text>
                    <TouchableOpacity onPress={()=>router.push('/onboarding')}>
                        <Text style={{fontFamily:'medium', fontSize:13}}>Register</Text>
                    </TouchableOpacity>
                </View>
             <View>
                    <Modal animationType='fade' transparent={true} visible={modalVisible} onRequestClose={()=>setModalVisible(false)}>
                        <TouchableOpacity onPress={()=>setModalVisible(true)}>
                            <View style={{justifyContent:'center', alignSelf:'center'}}>
                                <Image source={require('../assets/images/Rectangle 9160.png')} style={{width:330, height:356, alignSelf:'center',  justifyContent:'center', borderRadius:2, marginTop:80 }}/>
                                <Image source={require('../assets/images/Ellipse 78.png')} style={{width:185, height:185, position:'absolute', alignSelf:'center', justifyContent:'center'}}/>
                                <Image source={require('../assets/images/Ellipse 77.png')}style={{width:154, height:154, position:'absolute', alignSelf:'center',  justifyContent:'center'}} />
                                <Image source={require('../assets/images/Profile 1.png')} style={{width:96, height:96, position:'absolute', alignSelf:'center', justifyContent:'center'}} />
                                <Image source={require('../assets/images/Ellipse 77.png')} style={{left:249, top:120, alignSelf:'center', width:20, height:20, position:'absolute', justifyContent:'center'}}/>
                                <Image source={require('../assets/images/Ellipse 77.png')} style={{left:39, top:150, alignSelf:'center', width:11, height:11, position:'absolute', justifyContent:'center'}}/>
                                <Image source={require('../assets/images/Ellipse 77.png')} style={{left:49, top:300, alignSelf:'center', width:15, height:15, position:'absolute', justifyContent:'center'}}/>
                                <Image source={require('../assets/images/Ellipse 77.png')} style={{left:279, top:300, alignSelf:'center', width:12, height:12, position:'absolute', justifyContent:'center'}}/>
                                <Text style={{fontFamily:'bold', fontSize:20, position:'absolute', alignSelf:'center', marginTop:280, color:'#FF4D6D'}}>Log In Successful</Text>
                            </View>
                        </TouchableOpacity>
                    </Modal>
                </View>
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
    logo:{
        alignSelf:'center',
        width:311,
        height:122,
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
    fbgg:{
        width:24,
        height:24,
    },
    tags:{
        marginTop:15,
        alignSelf:'center',
        marginLeft:-300
    },
})

    export default Login;