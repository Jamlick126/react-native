import { StyleSheet, Pressable, Text } from 'react-native'
import { Link } from 'expo-router';
import ThemedView from '../../components/ThemedView';
import ThemedText from '../../components/ThemedText';
import Spacer from '../../components/Spacer';
import ThemedButton from '../../components/ThemedButton';

const Login = () => {
  const handleSubmit = () => {
    // handle login logic here
    console.log('Login submitted');
  };
  return (
    <ThemedView style={styles.container}>

      <Spacer height={10}/>
      <ThemedText title={true} style={styles.title}>Login to Your Account</ThemedText>
      
      <ThemedButton onPress={handleSubmit}>
        <Text style={{ color: "#f2f2f2"}}>Login</Text>
      </ThemedButton>

      <Spacer height={48}/>

      <Link href='/register'>
        <ThemedText style={{textAlign: 'center'}}>No Account? Register</ThemedText>
      </Link>
    </ThemedView>

  )
}

export default Login

const styles = StyleSheet.create({
     container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    title: {
        textAlign: 'center',
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 20,
    },
})