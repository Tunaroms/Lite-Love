import { View, Image } from 'react-native';
import {Tabs} from 'expo-router';
import {AntDesign} from '@expo/vector-icons';

const TabLayout = ()=>{
    const Icon =({focused, source})=>{
        return(
        <View style={{backgroundColor:focused &&'#963242',padding:10, borderRadius:50, top:16 }}> 
            <Image style={{width:24, height:24}} source={source}/>
        </View>
    )
    }
    return(
        <Tabs screenOptions={{headerShown: false, tabBarShowLabel: false, tabBarStyle:{
            position:'absolute', borderTopLeftRadius:50, borderTopRightRadius:50, height:100, backgroundColor:'#FF4D6D', justifyContent:'center', paddingTop:0, paddingBottom:0 
        }}}>

  <Tabs.Screen
    name="index"
    options={{
      title: 'Love',
      tabBarIcon: ({ focused }) => (
        <Icon
          focused={focused}
          source={require('../../assets/images/Heart 2.png')}/>
      ),
    }}
  />

  <Tabs.Screen
    name="searchTab"
    options={{
      title: 'Search',
      tabBarIcon: ({ focused }) =>(
        <Icon
          focused={focused}
          source={require('../../assets/images/Home 4.png')}
        />
      ),
    }}
  />

  <Tabs.Screen
    name="messageTab"
    options={{
      title: 'Messages',
      tabBarIcon: ({ focused }) => (
        <Icon
          focused={focused}
          source={require('../../assets/images/Message 33.png')}
        />
      ),
    }}
  />

  <Tabs.Screen
    name="profileTab"
    options={{
      title: 'Profile',
      tabBarIcon: ({ focused }) => (
        <Icon
          focused={focused}
          source={require('../../assets/images/Profile 1.png')}
        />
      ),
    }}
  />

</Tabs>
    )}
    export default TabLayout;