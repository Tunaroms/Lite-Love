import { Stack } from 'expo-router';
import { View, Text } from 'react-native';
import { useFonts } from 'expo-font';

const RootLayout=()=>{

  const [loaded, error] = useFonts({
    regular : require('../assets/fonts/Montserrat/static/Montserrat-Regular.ttf'),
    medium : require('../assets/fonts/Montserrat/static/Montserrat-Medium.ttf'),
    bold : require('../assets/fonts/Montserrat/static/Montserrat-Black.ttf'),
    semibold : require('../assets/fonts/Montserrat/static/Montserrat-SemiBold.ttf'),
    light : require('../assets/fonts/Montserrat/static/Montserrat-Light.ttf'),
  })

  
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name='index'/>
      <Stack.Screen name='onboarding'/>
      <Stack.Screen name='login'/>
      <Stack.Screen name='otp'/>
      <Stack.Screen name='passwordReset'/>
      <Stack.Screen name='(tabs)'/>
      <Stack.Screen name='chatScreen'/>
      <Stack.Screen name='settings'/>

    </Stack>
  );
}
export default RootLayout;
