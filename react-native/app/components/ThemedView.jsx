import { useColorScheme, SafeAreaViewBase, View } from 'react-native'
import {Colors} from '../constants/Colors';
import { SafeAreaView } from 'react-native-web';


const ThemedView = ({ style, safe = false, ...props}) => {
    const colorScheme = useColorScheme()
    const theme = Colors[colorScheme] ?? Colors.light

    if(!safe) return (
      <View style={[
        { backgroundColor: theme.background },
        style]}
        {...props} />
    )

    const insets = useSafeAreaInsets(); 

  return (
    <SafeAreaViewBase style={[
        { backgroundColor: theme.background,
          paddingTop: insets.top,
          paddingBottom: insets.bottom,
         },
        style]}
        {...props} />
  )
}

export default ThemedView