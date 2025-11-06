import React, {useEffect} from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {GoogleSignin} from '@react-native-google-signin/google-signin';
import Login from './src/screens/Login';
import ProductListing from './src/screens/ProductListing';
import ProductDetails from './src/screens/ProductDetails';
import Cart from './src/screens/Cart';

const Stack = createNativeStackNavigator();

const App = () => {
  useEffect(() => {
    GoogleSignin.configure({
      webClientId: '347247877779-2821fcgs9ttfv2it8scjkni30rqml78m.apps.googleusercontent.com',
      offlineAccess: true,
    });
  }, []);

  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Login"
        screenOptions={{
          headerStyle: {backgroundColor: '#ff7b00'},
          headerTintColor: '#fff',
          headerTitleStyle: {fontWeight: 'bold'},
        }}>
         <Stack.Screen
          name="Login"
          component={Login}
          options={{headerShown: false}}
        />
        <Stack.Screen
          name="ProductListing"
          component={ProductListing}
          options={{title: 'Products'}}
        />
        <Stack.Screen
          name="ProductDetails"
          component={ProductDetails}
          options={{title: 'Product Details'}}
        /> 
        <Stack.Screen
          name="Cart"
          component={Cart}
          options={{title: 'Shopping Cart'}}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default App;





