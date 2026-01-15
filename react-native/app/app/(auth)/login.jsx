import { StyleSheet, Text, Keyboard } from 'react-native'
import { Link } from 'expo-router';
import { useState } from 'react';
import { TouchableWithoutFeedback } from 'react-native';
import { useUser } from '../../hooks/useUser'; 

import ThemedView from '../../components/ThemedView';
import ThemedText from '../../components/ThemedText';
import Spacer from '../../components/Spacer';
import ThemedButton from '../../components/ThemedButton';
import ThemedTextInput  from '../../components/ThemedTextInput'
 

const Login = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const { user,login } = useUser()

  const handleSubmit =  async () => {
    console.log('current user:', user)
    await login(email, password);
    // handle login logic here
    console.log('Login submitted', email, password);
  };
  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <ThemedView style={styles.container}>

        <Spacer height={10}/>
        <ThemedText title={true} style={styles.title}>
          Login to Your Account
        </ThemedText>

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
          <Text style={{ color: "#f2f2f2"}}>Login</Text>
        </ThemedButton>

        <Spacer height={48}/>

        <Link href='/register'>
          <ThemedText style={{textAlign: 'center'}}>No Account? Register</ThemedText>
        </Link>
      </ThemedView> 
    </TouchableWithoutFeedback>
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