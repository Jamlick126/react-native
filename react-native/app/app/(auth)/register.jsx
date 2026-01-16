import { Keyboard, StyleSheet, Text } from 'react-native'
import { Link } from 'expo-router';
import { useState } from 'react';
import { TouchableWithoutFeedback } from 'react-native';
import { useUser } from '../../hooks/useUser'
import { Colors } from '../../constants/Colors';

 
import ThemedView from '../../components/ThemedView';
import ThemedText from '../../components/ThemedText';
import ThemedButton from '../../components/ThemedButton';
import Spacer from '../../components/Spacer';
import ThemedTextInput from '../../components/ThemedTextInput';


const Register = () => {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState(null)

    const { register } = useUser()

    const handleSubmit = async () => {
      setError(null)
    // handle registration logic here
    try {
        await register(email, password)
    } catch(error) {
        setError(error.message)
    }
  
  };
  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>

   
    <ThemedView style={styles.container}>

      <Spacer height={10}/>
      <ThemedText title={true} style={styles.title}>Register an Account</ThemedText>

      <ThemedTextInput 
      style={{width: '80%'}}
      placeholder="Email"
      keyboardType="email-address"
      onChangeText={setEmail}
      value={email}

      />
      <Spacer height={10}/>
      <ThemedTextInput 
      style={{width: '80%'}}
      placeholder="Password"
      onChangeText={setPassword}
      value={password}
      secureTextEntry
     />

     <Spacer height={20}/>

      <ThemedButton onPress={handleSubmit}>
        <Text style={{ color: "#f2f2f2"}}>Register</Text>
      </ThemedButton> 
      <Spacer height={10}/>
        {error && <Text style={styles.error}>{error}</Text>}

      <Spacer height={48}/>
      <Link href='/login'>
        <ThemedText style={{textAlign: 'center'}}>Already registered? Login</ThemedText>
      </Link>
    </ThemedView>
  </TouchableWithoutFeedback>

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
    },
    error: {
          color: Colors.warning,
          padding: 12,
          backgroundColor: '#f5c1c8',
          borderWidth: 1,
          borderRadius: 6,
          marginHorizontal: 10,
        }
})