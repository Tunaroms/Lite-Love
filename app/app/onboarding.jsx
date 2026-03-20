import FsafeView from '../components/FsafeView';
import {Text, View, Image, StyleSheet, Modal, TouchableOpacity, TextInput, Linking } from 'react-native';
import { useEffect, useState} from 'react';
import  { Entypo, FontAwesome, AntDesign, Feather } from '@expo/vector-icons';
import {Picker} from '@react-native-picker/picker';
import Checkbox from 'expo-checkbox';
import {router} from 'expo-router';




const Onboarding=()=>{
    const [selected, setSelected]=useState(null);

    const [showPassword, setShowPassword] =useState(false);

     const [day, setDay] =useState('1');
     const [month, setMonth] =useState('01');
     const [year, setYear] =useState('2000');

const generateNumbers=(start, end)=>{let numbers=[];
    for (let i=start;i<=end;i++){numbers.push(i.toString());

    }
    return numbers;
}
const days=generateNumbers(1,31);
const yaers=generateNumbers(1950,2024).reverse();

const [isChecked, setIsChecked]=useState(false);

const [modalVisible, setModalVisible]= useState(false);
useEffect(()=>{
    let timer;
    if (modalVisible) {
        timer=setTimeout(()=>{
            setModalVisible(false);
      router.push('/login');
    },3000);
}
return()=>clearTimeout(timer);
}, [modalVisible]);

const handleFacebookPress =()=>{
    Linking.openURL('https://www.facebook.com')};

const googleHandle =()=>{
    Linking.openURL('https://www.google.com')};


    return(
<FsafeView>
    <View>
        <Image style={styles.logo} source={require('../assets/images/Group547.png')}/>
    </View>

    <View style={{flexDirection:'row', gap:5, alignSelf:'center', marginLeft:-220}}>
        <TouchableOpacity onPress={()=>setSelected('Male')} style={{padding:6, height:11, borderWidth:2, backgroundColor: selected==='Male'?'red':'white'}}/>
            <Text style={{fontFamily:'semibold'}}> Male</Text>
        <TouchableOpacity onPress={()=>setSelected('Female')} style={{left:30, padding:6, height:11, borderWidth:2, backgroundColor: selected==='Female'?'red':'white'}}/>
            <Text style={{left:30, fontFamily:'semibold'}}>Female</Text>
    </View>
    <View style={styles.tags}>
        <Text style={{fontFamily:'semibold'}}>Name</Text>
    </View>
    <View style={styles.inputContainer}>
        <AntDesign name="user" size={24} color="#FF4D6D"/>
        <TextInput placeholder='enter your name' placeholderTextColor={'#9B9B9B'} style={styles.input}/>
    </View>
    <View style={styles.tags}>
        <Text style={{fontFamily:'semibold'}}>Date Of Birth</Text>
    </View>
    <View style={styles.dobViews}>
        <View style={styles.dob}>
            <Picker selectedValue={day} onValueChange={(v)=>setDay(v)} style={styles.pickerbox}>
                {days.map((d)=>(
                    <Picker.Item key={d} label={d} value={d}/>
                ))}
            </Picker>
        </View>
        <View style={styles.dob}>
            <Picker selectedValue={month} onValueChange={(itemValue)=>setMonth(itemValue)} style={styles.pickerbox}>
                <Picker.Item label='Jan' value='Jan'/>
                <Picker.Item label='Feb' value='Feb'/>
                <Picker.Item label='Mar' value='Mar'/>
                <Picker.Item label='Apr' value='Apr'/>
                <Picker.Item label='May' value='May'/>
                <Picker.Item label='Jun' value='Jun'/>
                <Picker.Item label='Jul' value='Jul'/>
                <Picker.Item label='Aug' value='Aug'/>
                <Picker.Item label='Sept' value='Sept'/>
                <Picker.Item label='Oct' value='Oct'/>
                <Picker.Item label='Nov' value='Nov'/>
                <Picker.Item label='Dec' value='Dec'/>
            </Picker>
        </View>
        <View style={styles.dob}>
            <Picker selectedValue={year} onValueChange={(v)=>setYear(v)} style={styles.pickerbox}>
                {yaers.map((y)=>(
                    <Picker.Item key={y} label={y} value={y}/>
                ))}
            </Picker>
        </View>
        
    </View>
    <View style={styles.tags}>
        <Text style={{fontFamily:'semibold'}}>Email</Text>
    </View>
    <View style={styles.inputContainer}>
        <Entypo name="mail" size={24} color="#FF4D6D"/>
        <TextInput placeholder='enter your email here' placeholderTextColor={'#9B9B9B'} style={styles.input}/>
    </View>
    <View style={styles.tags}>
        <Text style={{fontFamily:'semibold'}}>Password</Text>
    </View>
    <View style={styles.inputContainer}>
        <FontAwesome name="lock" size={24} color="#FF4D6D" />
        <TextInput placeholder='enter your password' secureTextEntry={!showPassword} placeholderTextColor={'#9B9B9B'} style={styles.input}/>
        <TouchableOpacity style={{marginLeft:110}} onPress={()=>setShowPassword(!showPassword)}>
            <Feather name={showPassword?'eye':'eye-off'} size={24} color="#383838"/>
        </TouchableOpacity>
    </View>
    <View style={{marginTop:9, flexDirection:'row', gap:5, alignSelf:'center', marginLeft:-250}}>
         <Checkbox value={isChecked}onValueChange={setIsChecked} color={isChecked ? '#ee4362':undefined} style={styles.checkbox} />
         <Text style={{marginLeft:10, fontSize:14}}>Remember Me</Text>
    </View>
    <TouchableOpacity onPress={()=>setModalVisible(true)} style={{width:355, marginTop:12, marginLeft:-30, alignSelf:'center', alignItems:'center', height:48,backgroundColor:'#FF4D6D',borderRadius:30, justifyContent:'center'}}>
        <Text style={{fontFamily:'semibold', fontSize:19, color:'white' }}>Register</Text>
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
        <Text style={{fontFamily:'light', fontSize:14}}>Already have an account?</Text>
        <TouchableOpacity onPress={()=>router.push('/login')}>
            <Text style={{fontFamily:'medium', fontSize:13}}>Log In</Text>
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
                    <Text style={{fontFamily:'bold', fontSize:20, position:'absolute', alignSelf:'center', marginTop:280, color:'#FF4D6D'}}>Registered Successfully</Text>
                </View>
            </TouchableOpacity>
        </Modal>
    </View>
</FsafeView>
    )
}
const styles = StyleSheet.create({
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
    dob:{
        borderRadius:25,
        borderWidth:1,
        height:48,
        width:90,
        justifyContent:'center',
        overflow:'hidden',
    },
    pickerbox:{
        fontSize:16,
        fontFamily:'regular',
        backgroundColor:'transparent',
        borderWidth:0,
        marginLeft:15
    },
    tags:{
        marginTop:15,
        alignSelf:'center',
        marginLeft:-300
    },
    dobViews:{
        flexDirection:'row',
        gap:18,
        marginTop:10,
        alignSelf:'center',
        marginLeft:-90
    }, 
    checkbox:{
        width:16,
        height:16,
        borderRadius:4,
        borderColor:'#463c3c',
    },
    fbgg:{
        width:24,
        height:24,
    }
})

    export default Onboarding;