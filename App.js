import { useFonts } from 'expo-font';
import { View, Text, StyleSheet } from 'react-native';
import ProfileScreen from './screens/ProfileScreen';

export default function App() {
const [fontsLoaded] = useFonts({
'Montserrat': require ('./assets/fonts/Montserrat-Regular.ttf'),
'MontserratBold': require ('./assets/fonts/Montserrat-Bold.ttf'),
});
if (!fontsLoaded) {
return null;
}
return <ProfileScreen />;

}
const styles = StyleSheet.create({
container: {
flex: 1,
justifyContent: 'center',
alignItems: 'center',
},
text: {
fontFamily: 'MontserratBold',
fontSize: 24,
},
});