import { View, Text, TouchableOpacity, StyleSheet, Image, TextInput } from "react-native";
import FsafeView from "../components/FsafeView";
import { useState, useRef } from "react";
import { router } from "expo-router";



const otpScreen =()=>{

    const [otp, setOtp]=useState(['','','','']);
    const inputs= useRef([]);

    const handleOTPChange=(value, index)=>{
            const newOtp=[...otp];
            newOtp[index]=value;
            setOtp(newOtp);

            if (value&&index<3){
                inputs.current[+1].focus();
            }
        }
    
    return(
        <FsafeView>
            <TouchableOpacity syle={{alignSelf:'center'}} onPress={()=>router.back()}>
                <Image source={require('../assets/images/Left2.png')} style={styles.back}/>
            </TouchableOpacity>
            <View style={{flexDirection:'row', marginTop:64, alignSelf:'center', left:-54, gap:40}}>
                <Text style={{fontFamily:'bold', fontSize:18}}>Reset your password</Text>
                <Image source={require('../assets/images/key.png')} style={{width:24, height:24, alignSelf:'center', marginLeft:-24 }}/>
            </View >
            <View style={{marginTop:24, alignSelf:'center' }}>
                <Text style={{fontFamily:'medium', fontSize:15, alignSelf:'center', marginLeft:-46}}>enter your email we will send an OTP in the next step to reset your password</Text>
            </View>
            <View>
                <Image style={styles.overlay} source={require('../assets/images/Group.png')}/>
            </View>
            <View style={styles.otpCont}> {otp.map((digit, index)=>(
                <TextInput key={index} style={styles.otpbox} keyboardType="numeric" maxLength={1} value={digit} ref={(el)=>(inputs.current[index]=el)} onChangeText={(value)=>handleOTPChange(value, index)}/>

            ))}
            </View>
             <TouchableOpacity onPress={()=>router.push('/passwordReset')} style={{width:355, marginTop:209, marginLeft:-30, alignSelf:'center', alignItems:'center', height:48,backgroundColor:'#FF4D6D',borderRadius:30, justifyContent:'center'}}>
                    <Text style={{fontFamily:'semibold', fontSize:19, color:'white' }}>Next</Text>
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
    otpCont:{
        flexDirection:'row',
        justifyContent:'space-between',
        alignSelf:'center',
        width:'80%',
        marginTop:30,
        gap:13,
        left:-40
    },
    otpbox:{
        width:50,
        height:50,
        borderWidth:2,
        borderRadius:10,
        borderColor:'#FF4D6D',
        textAlign:'center',
        fontWeight:'bold',
        fontSize:20,
        fontFamily:'semibold',
    }
})    
    export default otpScreen;