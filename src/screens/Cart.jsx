import React, {useState} from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Alert,
  TextInput,
} from 'react-native';
import useCartStore from '../store/cartStore';
import CartItem from '../components/CartItem';
import EmptyCart from '../components/EmptyCart';

const Cart = ({navigation}) => {
  const {
    cartItems,
    removeFromCart,
    updateQuantity,
    clearCart,
    applyCoupon,
    couponCode,
    discount,
  } = useCartStore();

  const [inputCoupon, setInputCoupon] = useState('');

  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );
  const discountAmount = (subtotal * discount) / 100;
  const tax = (subtotal - discountAmount) * 0.18;
  const total = subtotal - discountAmount + tax;

  const handleRemoveItem = productId => {
    Alert.alert(
      'Remove Item',
      'Are you sure you want to remove this item from cart?',
      [
        {text: 'Cancel', style: 'cancel'},
        {
          text: 'Remove',
          style: 'destructive',
          onPress: () => removeFromCart(productId),
        },
      ],
    );
  };

  const handleApplyCoupon = () => {
    if (inputCoupon.trim()) {
      applyCoupon(inputCoupon.trim().toUpperCase());
      if (inputCoupon.toUpperCase() === 'SAVE10' || inputCoupon.toUpperCase() === 'SAVE20') {
        Alert.alert('Success', 'Coupon applied successfully');
      } else {
        Alert.alert('Invalid', 'Invalid coupon code. Try SAVE10 or SAVE20');
      }
    }
  };

  const handleCheckout = () => {
    Alert.alert(
      'Checkout',
      `Total Amount: ₹${total.toFixed(2)}\n\nProceed to payment?`,
      [
        {text: 'Cancel', style: 'cancel'},
        {
          text: 'Proceed',
          onPress: () => {
            Alert.alert('Success', 'Order placed successfully!');
            clearCart();
            navigation.navigate('ProductListing');
          },
        },
      ],
    );
  };

  if (cartItems.length === 0) {
    return <EmptyCart navigation={navigation} />;
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={cartItems}
        renderItem={({item}) => (
          <CartItem
            item={item}
            onRemove={() => handleRemoveItem(item.id)}
            onUpdateQuantity={updateQuantity}
          />
        )}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContent}
      />

      <View style={styles.couponSection}>
        <TextInput
          style={styles.couponInput}
          placeholder="Enter coupon code"
          value={inputCoupon}
          onChangeText={setInputCoupon}
          autoCapitalize="characters"
        />
        <TouchableOpacity style={styles.applyButton} onPress={handleApplyCoupon}>
          <Text style={styles.applyButtonText}>Apply</Text>
        </TouchableOpacity>
      </View>

      {couponCode && (
        <View style={styles.appliedCoupon}>
          <Text style={styles.appliedCouponText}>
            Coupon "{couponCode}" applied ({discount}% off)
          </Text>
        </View>
      )}

      <View style={styles.priceBreakdown}>
        <View style={styles.priceRow}>
          <Text style={styles.priceLabel}>Subtotal</Text>
          <Text style={styles.priceValue}>₹{subtotal.toFixed(2)}</Text>
        </View>

        {discount > 0 && (
          <View style={styles.priceRow}>
            <Text style={styles.priceLabel}>Discount ({discount}%)</Text>
            <Text style={[styles.priceValue, styles.discount]}>
              -₹{discountAmount.toFixed(2)}
            </Text>
          </View>
        )}

        <View style={styles.priceRow}>
          <Text style={styles.priceLabel}>Tax (18%)</Text>
          <Text style={styles.priceValue}>₹{tax.toFixed(2)}</Text>
        </View>

        <View style={[styles.priceRow, styles.totalRow]}>
          <Text style={styles.totalLabel}>Total</Text>
          <Text style={styles.totalValue}>₹{total.toFixed(2)}</Text>
        </View>
      </View>

      <TouchableOpacity style={styles.checkoutButton} onPress={handleCheckout}>
        <Text style={styles.checkoutButtonText}>Proceed to Checkout</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  listContent: {
    padding: 15,
  },
  couponSection: {
    flexDirection: 'row',
    padding: 15,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  couponInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 15,
    paddingVertical: 10,
    marginRight: 10,
    fontSize: 16,
  },
  applyButton: {
    backgroundColor: '#1a73e8',
    paddingHorizontal: 20,
    borderRadius: 8,
    justifyContent: 'center',
  },
  applyButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  appliedCoupon: {
    backgroundColor: '#e8f5e9',
    padding: 10,
    marginHorizontal: 15,
  },
  appliedCouponText: {
    color: '#2e7d32',
    fontSize: 14,
    textAlign: 'center',
  },
  priceBreakdown: {
    backgroundColor: '#fff',
    padding: 15,
    marginTop: 10,
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  priceLabel: {
    fontSize: 16,
    color: '#666',
  },
  priceValue: {
    fontSize: 16,
    color: '#333',
    fontWeight: '500',
  },
  discount: {
    color: '#4caf50',
  },
  totalRow: {
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
    paddingTop: 10,
    marginTop: 5,
  },
  totalLabel: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  totalValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1a73e8',
  },
  checkoutButton: {
    backgroundColor: '#1a73e8',
    margin: 15,
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  checkoutButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default Cart;