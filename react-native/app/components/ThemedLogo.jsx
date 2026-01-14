import { Image, useColorScheme } from 'react-native';
//images
import DarkLogo from '../assets/image/logo-dark.png';
import LightLogo from '../assets/image/logo-light.png';

const ThemedLogo = ({...props}) => {
    const colorScheme = useColorScheme()
    const logo = colorScheme === 'dark' ? LightLogo : DarkLogo

  return (
    <Image source={logo} {...props}  />

    
  )
} 

export default ThemedLogo