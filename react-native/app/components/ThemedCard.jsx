import { View, useColorScheme, StyleSheet } from 'react-native'
import { Colors } from '../constants/Colors';


const ThemedCard = ({ style, ...props}) => {
    const colorScheme = useColorScheme()
    const theme = Colors[colorScheme] ?? Colors.light

  return (
    <View style={[
        { backgroundColor: theme.uiBackground },
        styles.card, style]}
        {...props}>
     
    </View>
  )
}

export default ThemedCard

const styles = StyleSheet.create({
     card: {
        backgroundColor: '#0088dc',
        padding: 10,
        borderRadius: 5,
        boxShadow: ' 4px 4px rgba(0,0,0,0.2)',
        marginBottom: 20,
    }
})

