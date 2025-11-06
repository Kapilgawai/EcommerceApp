import React, {memo} from 'react';
import {View, Text, Image, TouchableOpacity, StyleSheet} from 'react-native';
import useCartStore from '../store/cartStore';

const ProductCard = memo(({product, onPress}) => {
  const {cartItems, addToCart, removeFromCart} = useCartStore();
  
  const isInCart = cartItems.some(item => item.id === product.id);
  const productImage = product.images?.[0] || product.image || 'https://via.placeholder.com/150';
  const productName = product.name || product.title || 'Product';
  const productPrice = product.price || product.sellingPrice || 0;
  const discount = product.discount || 0;

  const handleCartAction = () => {
    if (isInCart) {
      removeFromCart(product.id);
    } else {
      addToCart({
        id: product.id,
        name: productName,
        price: productPrice,
        image: productImage,
        discount,
      });
    }
  };

  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <Image source={{uri: productImage}} style={styles.image} />
      
      {discount > 0 && (
        <View style={styles.discountBadge}>
          <Text style={styles.discountText}>{discount}% OFF</Text>
        </View>
      )}

      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={2}>
          {productName}
        </Text>
        <Text style={styles.price}>₹{productPrice}</Text>

        <TouchableOpacity
          style={[styles.cartButton, isInCart && styles.removeButton]}
          onPress={handleCartAction}>
          <Text style={styles.cartButtonText}>
            {isInCart ? 'Remove' : 'Add to Cart'}
          </Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
});

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: '#fff',
    margin: 5,
    borderRadius: 8,
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
  },
  image: {
    width: '100%',
    height: 150,
    resizeMode: 'cover',
  },
  discountBadge: {
    position: 'absolute',
    top: 10,
    right: 10,
    backgroundColor: '#f44336',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  discountText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  info: {
    padding: 10,
  },
  name: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 5,
  },
  price: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1a73e8',
    marginBottom: 10,
  },
  cartButton: {
    backgroundColor: '#1a73e8',
    paddingVertical: 8,
    borderRadius: 4,
    alignItems: 'center',
  },
  removeButton: {
    backgroundColor: '#f44336',
  },
  cartButtonText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
});

export default ProductCard;