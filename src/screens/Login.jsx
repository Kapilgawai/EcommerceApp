// import React, {useEffect} from 'react';
// import {
//   View,
//   Text,
//   TouchableOpacity,
//   StyleSheet,
//   ActivityIndicator,
//   Alert,
//   Image,
// } from 'react-native';
// import useAuthStore from '../store/authStore';

// const Login = ({navigation}) => {
//   const {user, isLoading, error, signIn, checkAuth} = useAuthStore();

//   useEffect(() => {
//     checkAuth();
//   }, []);

//   useEffect(() => {
//     if (user) {
//       navigation.replace('ProductListing');
//     }
//   }, [user, navigation]);

//   const handleSignIn = async () => {
//     try {
//       await signIn();
//     } catch (err) {
//       Alert.alert('Login Failed', error || 'Unable to sign in with Google');
//     }
//   };

//   return (
//     <View style={styles.container}>
//       <View style={styles.content}>
//         <Text style={styles.title}>Welcome to E-Shop</Text>
//         <Text style={styles.subtitle}>Sign in to continue shopping</Text>

//         {error && <Text style={styles.error}>{error}</Text>}

//         <TouchableOpacity
//           style={styles.googleButton}
//           onPress={handleSignIn}
//           disabled={isLoading}>
//           {isLoading ? (
//             <ActivityIndicator color="#fff" />
//           ) : (
//             <>
//               <Image
//                 source={{
//                   uri: 'https://cdn.cdnlogo.com/logos/g/35/google-icon.svg',
//                 }}
//                 style={styles.googleIcon}
//               />
//               <Text style={styles.googleButtonText}>Sign in with Google</Text>
//             </>
//           )}
//         </TouchableOpacity>
//       </View>
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#f5f5f5',
//     justifyContent: 'center',
//   },
//   content: {
//     paddingHorizontal: 30,
//     alignItems: 'center',
//   },
//   title: {
//     fontSize: 32,
//     fontWeight: 'bold',
//     color: '#1a73e8',
//     marginBottom: 10,
//   },
//   subtitle: {
//     fontSize: 16,
//     color: '#666',
//     marginBottom: 40,
//   },
//   googleButton: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: '#1a73e8',
//     paddingVertical: 15,
//     paddingHorizontal: 30,
//     borderRadius: 8,
//     width: '100%',
//     justifyContent: 'center',
//   },
//   googleIcon: {
//     width: 24,
//     height: 24,
//     marginRight: 10,
//   },
//   googleButtonText: {
//     color: '#fff',
//     fontSize: 16,
//     fontWeight: '600',
//   },
//   error: {
//     color: 'red',
//     marginBottom: 20,
//     textAlign: 'center',
//   },
// });

// export default Login;



















import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Alert,
  Image,
  TextInput,
} from 'react-native';
import useAuthStore from '../store/authStore';

const Login = ({navigation}) => {
  const {user, isLoading, error, signIn, checkAuth} = useAuthStore();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  useEffect(() => {
    checkAuth();
  }, []);

  useEffect(() => {
    if (user) {
      navigation.replace('ProductListing');
    }
  }, [user, navigation]);

  const handleSignIn = async () => {
    try {
      await signIn();
    } catch (err) {
      Alert.alert('Login Failed', error || 'Unable to sign in with Google');
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        
        {/* App Logo */}
        <Image source={require('../assets/shop.png')} style={styles.logo} />

        {/* App Title */}
        <Text style={styles.title}>QuickShop</Text>

        {/* Login Heading */}
        <Text style={styles.heading}>Login</Text>

        {/* Email Input */}
        <TextInput
          style={styles.input}
          placeholder="Email"
          placeholderTextColor="#999"
          value={email}
          onChangeText={setEmail}
        />

        {/* Password Input */}
        <TextInput
          style={styles.input}
          placeholder="Password"
          placeholderTextColor="#999"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        {/* Login Button */}
        <TouchableOpacity style={styles.loginButton}>
          <Text style={styles.loginButtonText}>Login</Text>
        </TouchableOpacity>

        {/* OR Separator */}
        <View style={styles.separatorContainer}>
          <View style={styles.separatorLine} />
          <Text style={styles.separatorText}>OR</Text>
          <View style={styles.separatorLine} />
        </View>

        {/* Google Button */}
        <TouchableOpacity
          style={styles.googleButton}
          onPress={handleSignIn}
          disabled={isLoading}
        >
          {isLoading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <>
              <Image
                source={require('../assets/google.png')}
                style={styles.googleIcon}
              />
              <Text style={styles.googleButtonText}>Sign in with Google</Text>
            </>
          )}
        </TouchableOpacity>

        {error && <Text style={styles.error}>{error}</Text>}
        
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    justifyContent: 'center',
  },
  content: {
    paddingHorizontal: 30,
    alignItems: 'center',
  },
  logo: {
    width: 200,  // Increased size
    height: 200, // Increased size
    marginBottom:10,
  },
  title: {
    fontSize: 36,
    fontWeight: '900',
    color: '#FF6B00',
    marginBottom: 8,
  },
  heading: {
    fontSize: 20,
    fontWeight: '700',
    color: '#555',
    marginBottom: 25,
  },
  input: {
    width: '100%',
    backgroundColor: '#f7f7f7',
    borderRadius: 14,
    paddingVertical: 12,  // Reduced height
    paddingHorizontal: 15,
    fontSize: 15,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#FF6B00',
  },
  loginButton: {
    width: '100%',
    backgroundColor: '#FF6B00',
    borderRadius: 14,
    paddingVertical: 13, // Slightly smaller
    alignItems: 'center',
    marginTop: 8,
  },
  loginButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
  separatorContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 20,
    width: '100%',
  },
  separatorLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#ddd',
  },
  separatorText: {
    paddingHorizontal: 10,
    color: '#666',
    fontSize: 14,
  },
  googleButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FF6B00',
    paddingVertical: 12, // Smaller
    borderRadius: 14,
    width: '100%',
    justifyContent: 'center',
  },
  googleIcon: {
    width: 22,
    height: 22,
    marginRight: 10,
  },
  googleButtonText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '600',
  },
  error: {
    color: 'red',
    marginTop: 12,
    textAlign: 'center',
  },
});


export default Login;
