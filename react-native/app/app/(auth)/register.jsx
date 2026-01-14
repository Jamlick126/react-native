import { StyleSheet, Text } from 'react-native'
import { Link } from 'expo-router';
import ThemedView from '../../components/ThemedView';
import ThemedText from '../../components/ThemedText';
import ThemedButton from '../../components/ThemedButton';
import Spacer from '../../components/Spacer';

const Register = () => {
    const handleSubmit = () => {
    // handle registration logic here
    console.log('Registration submitted');
  };
  return (
    <ThemedView style={styles.container}>

      <Spacer height={10}/>
      <ThemedText title={true} style={styles.title}>Register an Account</ThemedText>

      <ThemedButton onPress={handleSubmit}>
        <Text style={{ color: "#f2f2f2"}}>Register</Text>
      </ThemedButton>  

      <Spacer height={48}/>
      <Link href='/login'>
        <ThemedText style={{textAlign: 'center'}}>Already registered? Login</ThemedText>
      </Link>
    </ThemedView>

  )
}

export default Register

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
    }
})