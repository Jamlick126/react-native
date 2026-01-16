import { Stack} from 'expo-router';
import { StatusBar } from 'react-native-web';
import { Colors } from '../../constants/Colors';
import { useColorScheme } from 'react-native';
import { useUser } from '../../hooks/useUser';
import GuestOnly from '../../components/auth/GuestOnly';

export default function AuthLayout() {
    const { user } = useUser(null)
    console.log(user)

    const colorScheme = useColorScheme()
    console.log(colorScheme);
    const theme = Colors[colorScheme] ?? Colors.light
  return (
    <GuestOnly>
    <StatusBar style="auto" />

    <Stack  screenOptions={{ headerStyle: {backgroundColor: theme.navBackground},
       headerTintColor: theme.title,}}/>
    
    </GuestOnly>
  )
}