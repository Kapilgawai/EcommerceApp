import React from 'react';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';

const EmptyCart = ({navigation}) => {
  return (
    <View style={styles.container}>
      <Text style={styles.icon}>🛒</Text>

      <Text style={styles.title}>Your cart is empty</Text>
      <Text style={styles.subtitle}>Add some products to get started</Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('ProductListing')}>
        <Text style={styles.buttonText}>Continue Shopping</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  icon: {
    fontSize: 90,
    marginBottom: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#FF7A00', // Orange main
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#888',
    marginBottom: 35,
    textAlign: 'center',
  },
  button: {
    backgroundColor: '#FF7A00', // Orange button
    paddingHorizontal: 35,
    paddingVertical: 14,
    borderRadius: 12, // More rounded
    elevation: 3, // Slight shadow on Android
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default EmptyCart;
