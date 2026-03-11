import {View, Text, Image, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import FsafeView from '../components/FsafeView';
import { useEffect } from 'react';
import { useRouter } from 'expo-router';


const Index=()=>{

  const router = useRouter();
  useEffect(()=>{
    setTimeout(()=>{
      router.push('/onboarding');
    },6000);

  },[]);


  return(
    <FsafeView>
      <View>
        <Image style={styles.image} source={require('../assets/images/Lite-Love.png')}/>
        <Image style={styles.overlay} source={require('../assets/images/Group.png')}/>
        <Image style={styles.overlay1} source={require('../assets/images/Group (1).png')}/>
      </View>
      <View>
        <Image style={styles.love} source={require('../assets/images/love .png')}/>
        <Image style={styles.partners} source={require('../assets/images/partners.png')}/>
      </View>
    </FsafeView>
  )
 }

 const styles = StyleSheet.create({
  image: {
    width:311,
    height:122,
    alignSelf:'center',
    resizeMode:'contain',
    top:40,
  },

  overlay:{
    width:300,
    height:100,
    top:-90,
    left:35,
    alignSelf:'center',
    },

  overlay1:{
    width:200,
    height:200,
    left:-78,
    top:-230,
    alignSelf:'center',
  },
  love:{
    width:335,
    height:284,
    alignSelf:'center',
    top:-235,
  },
  partners:{
    width:330,
    height:344,
    position:'relative',
    left:-20,
    top:-404,
    resizeMode:'contain',
    alignSelf:'center',
  }
}) 
 export default Index;
