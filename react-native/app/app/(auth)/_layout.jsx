import { Stack} from 'expo-router';
import { StatusBar } from 'react-native-web';
import { Colors } from '../../constants/Colors';
import { useColorScheme } from 'react-native';

export default function AuthLayout() {
    const colorScheme = useColorScheme()
    console.log(colorScheme);
    const theme = Colors[colorScheme] ?? Colors.light
  return (
    <>
    <StatusBar style="auto" />

    <Stack  screenOptions={{ headerStyle: {backgroundColor: theme.navBackground},
       headerTintColor: theme.title,}}/>
    
    </>
  )
}