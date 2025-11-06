// import React, {useState} from 'react';
// import {
//   View,
//   Text,
//   Image,
//   ScrollView,
//   TouchableOpacity,
//   StyleSheet,
//   Share,
//   Alert,
// } from 'react-native';
// import useCartStore from '../store/cartStore';

// const ProductDetails = ({route, navigation}) => {
//   const {product} = route.params;
//   const {cartItems, addToCart, updateQuantity} = useCartStore();
  
//   const cartItem = cartItems.find(item => item.id === product.id);
//   const [quantity, setQuantity] = useState(cartItem?.quantity || 1);

//   const productImage = product.images?.[0] || product.image || 'https://via.placeholder.com/400';
//   const productName = product.name || product.title || 'Product';
//   const productPrice = product.price || product.sellingPrice || 0;
//   const productDescription = product.description || 'No description available';
//   const specifications = product.specifications || [];

//   const handleAddToCart = () => {
//     if (cartItem) {
//       updateQuantity(product.id, quantity);
//       Alert.alert('Success', 'Cart updated successfully');
//     } else {
//       for (let i = 0; i < quantity; i++) {
//         addToCart({
//           id: product.id,
//           name: productName,
//           price: productPrice,
//           image: productImage,
//         });
//       }
//       Alert.alert('Success', 'Product added to cart');
//     }
//     navigation.goBack();
//   };

//   const handleShare = async () => {
//     try {
//       await Share.share({
//         message: `Check out ${productName} for ₹${productPrice}`,
//         title: productName,
//       });
//     } catch (error) {
//       console.error('Share error:', error);
//     }
//   };

//   const incrementQuantity = () => {
//     setQuantity(prev => prev + 1);
//   };

//   const decrementQuantity = () => {
//     if (quantity > 1) {
//       setQuantity(prev => prev - 1);
//     }
//   };

//   return (
//     <ScrollView style={styles.container}>
//       <Image source={{uri: productImage}} style={styles.image} />

//       <View style={styles.content}>
//         <View style={styles.header}>
//           <Text style={styles.name}>{productName}</Text>
//           <TouchableOpacity onPress={handleShare}>
//             <Text style={styles.shareButton}>Share 📤</Text>
//           </TouchableOpacity>
//         </View>

//         <Text style={styles.price}>₹{productPrice}</Text>

//         <View style={styles.section}>
//           <Text style={styles.sectionTitle}>Description</Text>
//           <Text style={styles.description}>{productDescription}</Text>
//         </View>

//         {specifications.length > 0 && (
//           <View style={styles.section}>
//             <Text style={styles.sectionTitle}>Specifications</Text>
//             {specifications.map((spec, index) => (
//               <Text key={index} style={styles.specification}>
//                 • {spec}
//               </Text>
//             ))}
//           </View>
//         )}

//         <View style={styles.quantitySection}>
//           <Text style={styles.sectionTitle}>Quantity</Text>
//           <View style={styles.quantityControls}>
//             <TouchableOpacity
//               style={styles.quantityButton}
//               onPress={decrementQuantity}>
//               <Text style={styles.quantityButtonText}>-</Text>
//             </TouchableOpacity>
//             <Text style={styles.quantityText}>{quantity}</Text>
//             <TouchableOpacity
//               style={styles.quantityButton}
//               onPress={incrementQuantity}>
//               <Text style={styles.quantityButtonText}>+</Text>
//             </TouchableOpacity>
//           </View>
//         </View>

//         <TouchableOpacity
//           style={styles.addToCartButton}
//           onPress={handleAddToCart}>
//           <Text style={styles.addToCartText}>
//             {cartItem ? 'Update Cart' : 'Add to Cart'}
//           </Text>
//         </TouchableOpacity>
//       </View>
//     </ScrollView>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#fff',
//   },
//   image: {
//     width: '100%',
//     height: 300,
//     resizeMode: 'cover',
//   },
//   content: {
//     padding: 20,
//   },
//   header: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'flex-start',
//     marginBottom: 10,
//   },
//   name: {
//     fontSize: 24,
//     fontWeight: 'bold',
//     color: '#333',
//     flex: 1,
//   },
//   shareButton: {
//     fontSize: 16,
//     color: '#1a73e8',
//   },
//   price: {
//     fontSize: 28,
//     fontWeight: 'bold',
//     color: '#1a73e8',
//     marginBottom: 20,
//   },
//   section: {
//     marginBottom: 20,
//   },
//   sectionTitle: {
//     fontSize: 18,
//     fontWeight: 'bold',
//     color: '#333',
//     marginBottom: 10,
//   },
//   description: {
//     fontSize: 16,
//     color: '#666',
//     lineHeight: 24,
//   },
//   specification: {
//     fontSize: 14,
//     color: '#666',
//     marginBottom: 5,
//   },
//   quantitySection: {
//     marginBottom: 20,
//   },
//   quantityControls: {
//     flexDirection: 'row',
//     alignItems: 'center',
//   },
//   quantityButton: {
//     backgroundColor: '#e0e0e0',
//     width: 40,
//     height: 40,
//     borderRadius: 20,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   quantityButtonText: {
//     fontSize: 20,
//     fontWeight: 'bold',
//     color: '#333',
//   },
//   quantityText: {
//     fontSize: 18,
//     fontWeight: 'bold',
//     marginHorizontal: 20,
//     color: '#333',
//   },
//   addToCartButton: {
//     backgroundColor: '#1a73e8',
//     paddingVertical: 15,
//     borderRadius: 8,
//     alignItems: 'center',
//     marginTop: 10,
//   },
//   addToCartText: {
//     color: '#fff',
//     fontSize: 18,
//     fontWeight: 'bold',
//   },
// });

// export default ProductDetails;













import React, {useState} from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Share,
  Alert,
} from 'react-native';
import useCartStore from '../store/cartStore';

const ORANGE = '#ff7b00';
const LIGHT_ORANGE = 'rgba(255, 153, 51, 0.15)';

const ProductDetails = ({route = {}, navigation}) => {
  const product = route?.params?.product || {};

  const {cartItems, addToCart, updateQuantity} = useCartStore();
  const cartItem = cartItems.find(item => item.id === product.id);
  const [quantity, setQuantity] = useState(cartItem?.quantity || 1);

  const productImage = product.images?.[0] || product.image;
  const productName = product.name || product.title || 'Product';
  const productPrice = product.price || product.sellingPrice || 0;
  const productDescription = product.description || 'No description available';

  const handleAddToCart = () => {
    if (!product?.id) {
      Alert.alert("Error", "Product data missing.");
      return;
    }

    if (cartItem) {
      updateQuantity(product.id, quantity);
      Alert.alert('Updated', '✅ Cart updated successfully!');
    } else {
      addToCart({
        id: product.id,
        name: productName,
        price: productPrice,
        image: productImage,
        quantity,
      });
      Alert.alert('Added', '✅ Product added to cart!');
    }

    navigation.goBack();
  };

  return (
    <ScrollView style={styles.container}>
      <Image source={{uri: productImage}} style={styles.image} />

      <View style={styles.content}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.name}>{productName}</Text>

          <TouchableOpacity
            style={styles.shareButton}
            onPress={() =>
              Share.share({
                message: `Check out ${productName} for ₹${productPrice}`,
              })
            }>
            <Text style={styles.shareIcon}>📤</Text>
          </TouchableOpacity>
        </View>

        {/* Price */}
        <Text style={styles.price}>₹{productPrice}</Text>

        {/* Description */}
        <Text style={styles.sectionTitle}>Description</Text>
        <Text style={styles.description}>{productDescription}</Text>

        {/* Quantity Selector */}
        <View style={styles.quantitySection}>
          <Text style={styles.sectionTitle}>Quantity</Text>
          <View style={styles.quantityControls}>
            <TouchableOpacity
              style={styles.quantityButton}
              onPress={() => quantity > 1 && setQuantity(quantity - 1)}>
              <Text style={styles.quantityButtonText}>-</Text>
            </TouchableOpacity>

            <Text style={styles.quantityText}>{quantity}</Text>

            <TouchableOpacity
              style={styles.quantityButton}
              onPress={() => setQuantity(quantity + 1)}>
              <Text style={styles.quantityButtonText}>+</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Add to Cart Button */}
        <TouchableOpacity
          style={styles.addToCartButton}
          onPress={handleAddToCart}>
          <Text style={styles.addToCartText}>
            {cartItem ? 'Update Cart' : 'Add to Cart '}
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  image: {
    width: '100%',
    height: 330,
    resizeMode: 'cover',
  },
  content: {
    padding: 20,
    backgroundColor: '#fff',
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    marginTop: -20,
    paddingTop: 30,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  name: {
    fontSize: 26,
    fontWeight: '800',
    color: '#333',
    flex: 1,
  },
  shareButton: {
    padding: 10,
    backgroundColor: LIGHT_ORANGE,
    borderRadius: 10,
  },
  shareIcon: {
    fontSize: 20,
  },
  price: {
    fontSize: 30,
    fontWeight: 'bold',
    color: ORANGE,
    marginVertical: 10,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: ORANGE,
    marginTop: 15,
    marginBottom: 8,
  },
  description: {
    fontSize: 15,
    color: '#444',
    lineHeight: 22,
  },
  quantitySection: {
    marginTop: 10,
  },
  quantityControls: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 5,
  },
  quantityButton: {
    width: 45,
    height: 45,
    borderRadius: 22,
    borderWidth: 2,
    borderColor: ORANGE,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
    shadowColor: ORANGE,
    shadowOpacity: 0.3,
    elevation: 4,
  },
  quantityButtonText: {
    fontSize: 22,
    fontWeight: 'bold',
    color: ORANGE,
  },
  quantityText: {
    fontSize: 20,
    fontWeight: 'bold',
    marginHorizontal: 20,
  },
  addToCartButton: {
    backgroundColor: ORANGE,
    paddingVertical: 15,
    borderRadius: 40,
    alignItems: 'center',
    marginTop: 20,
    shadowColor: ORANGE,
    shadowOpacity: 0.4,
    shadowRadius: 6,
    elevation: 6,
  },
  addToCartText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  },
});

export default ProductDetails;
