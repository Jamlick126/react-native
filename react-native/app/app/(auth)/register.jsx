import { Keyboard, StyleSheet, Text } from 'react-native'
import { Link } from 'expo-router';
import { useState } from 'react';
import { TouchableWithoutFeedback } from 'react-native';
 
import ThemedView from '../../components/ThemedView';
import ThemedText from '../../components/ThemedText';
import ThemedButton from '../../components/ThemedButton';
import Spacer from '../../components/Spacer';
import ThemedTextInput from '../../components/ThemedTextInput';


const Register = () => {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    const handleSubmit = () => {
    // handle registration logic here
    console.log('Registration submitted', email, password);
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
    }
})