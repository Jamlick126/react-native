import { StyleSheet, Text} from 'react-native'
import { Link } from 'expo-router';
// import client from './lib/appwrite';

// themed component 
import ThemedView from '../components/ThemedView';
import ThemedCard from '../components/ThemedCard';
import ThemedLogo from '../components/ThemedLogo';
import Spacer from '../components/Spacer';
import ThemedText from '../components/ThemedText';

const Home = () => {
  return (
    <ThemedView style={styles.container}>

      <ThemedLogo style={styles.img}></ThemedLogo>
      <Spacer height={10}/>

      <ThemedText style={[styles.title, {color: 'purple'}]} title={true}>Home Page</ThemedText>
      <Spacer height={10}/>

      <ThemedText>Reading App</ThemedText>

      <Spacer />
      <ThemedCard style={styles.card}>
        <ThemedText>This is a card</ThemedText>
      </ThemedCard>
      <Spacer />

      <Link href="/login" style={styles.link}>
        <ThemedText>Login Page</ThemedText>
      </Link>
      <Link href="/register" style={styles.link}>
        <ThemedText>Register Page</ThemedText>
      </Link>
      <Link href="/profile" style={styles.link}>
        <ThemedText>Profile Page</ThemedText>
      </Link>
    </ThemedView>
  )
}

export default Home

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    title: {
        fontSize: 20,
        fontWeight: 'bold',
    },
    img: {
        marginVertical: 20,
        width: 48,
        height: 48,
    },
     link: {
        marginBottom: 20,
        marginTop: 20,
    }
})