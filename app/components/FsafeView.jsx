import { SafeAreaView } from "react-native-safe-area-context";
import { TouchableWithoutFeedback, Dimensions } from "react-native";

const FsafeView = ({children, bgColor})=>{

    const {width} = Dimensions.get('screen');

    return(
            <SafeAreaView style={{marginTop:10, paddingHorizontal:width*0.04, backgroundColor:'white', flex:1,}}>
                {children}
            </SafeAreaView>


    )}

    export default FsafeView;