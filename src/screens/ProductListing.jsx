// import React, {useState, useEffect, useCallback, useMemo} from 'react';
// import {
//   View,
//   FlatList,
//   StyleSheet,
//   RefreshControl,
//   ActivityIndicator,
//   TouchableOpacity,
//   Text,
//   TextInput,
//   Image,
// } from 'react-native';
// import {fetchProducts} from '../services/api';
// import ProductCard from '../components/ProductCard';
// import useCartStore from '../store/cartStore';
// import useAuthStore from '../store/authStore';

// const ProductListing = ({navigation}) => {
//   const [products, setProducts] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [refreshing, setRefreshing] = useState(false);
//   const [page, setPage] = useState(1);
//   const [hasMore, setHasMore] = useState(true);
//   const [searchQuery, setSearchQuery] = useState('');
//   const [searchTimeout, setSearchTimeout] = useState(null);

//   const cartCount = useCartStore(state => state.getCartCount());
//   const {signOut} = useAuthStore();

//   useEffect(() => {
//     navigation.setOptions({
//       headerRight: () => (
//         <TouchableOpacity onPress={() => signOut()}>
//           <Text style={styles.logoutText}>Logout</Text>
//         </TouchableOpacity>
//       ),
//     });
//   }, [navigation]);

//   useEffect(() => {
//     loadProducts();
//   }, []);

//   const loadProducts = async (pageNum = 1, search = '') => {
//     if (loading) return;
//     setLoading(true);
//     try {
//       const data = await fetchProducts(pageNum, 10, search);
//       const newProducts = data.products || [];

//       if (pageNum === 1) {
//         setProducts(newProducts);
//       } else {
//         setProducts(prev => [...prev, ...newProducts]);
//       }

//       setHasMore(newProducts.length === 10);
//     } catch (error) {
//       console.error('Error loading products:', error);
//     }
//     setLoading(false);
//   };

//   const handleRefresh = useCallback(async () => {
//     setRefreshing(true);
//     setPage(1);
//     await loadProducts(1, searchQuery);
//     setRefreshing(false);
//   }, [searchQuery]);

//   const handleLoadMore = useCallback(() => {
//     if (!loading && hasMore) {
//       const nextPage = page + 1;
//       setPage(nextPage);
//       loadProducts(nextPage, searchQuery);
//     }
//   }, [loading, hasMore, page, searchQuery]);

//   const handleSearch = useCallback(
//     text => {
//       setSearchQuery(text);

//       if (searchTimeout) {
//         clearTimeout(searchTimeout);
//       }

//       const timeout = setTimeout(() => {
//         setPage(1);
//         loadProducts(1, text);
//       }, 500);

//       setSearchTimeout(timeout);
//     },
//     [searchTimeout],
//   );

//   const renderFooter = useMemo(() => {
//     if (!loading) return null;
//     return (
//       <View style={styles.footer}>
//         <ActivityIndicator size="small" />
//       </View>
//     );
//   }, [loading]);

//   const keyExtractor = useCallback(item => item.id || item._id, []);

//   return (
//     <View style={styles.container}>
//      <View style={styles.searchContainer}>
//   <View style={styles.searchWrapper}>
//     <Image
//       source={require('../assets/search.png')}
//       style={styles.searchIcon}
//     />
//     <TextInput
//       style={styles.searchInput}
//       placeholder="Search products..."
//       value={searchQuery}
//       onChangeText={handleSearch}
//       placeholderTextColor="#ffb98a"
//     />
//   </View>
// </View>

//       <FlatList
//         data={products}
//         renderItem={({item}) => (
//           <ProductCard
//             product={item}
//             onPress={() => navigation.navigate('ProductDetails', {product: item})}
//           />
//         )}
//         keyExtractor={keyExtractor}
//         numColumns={2}
//         contentContainerStyle={styles.listContent}
//         refreshControl={
//           <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />
//         }
//         onEndReached={handleLoadMore}
//         onEndReachedThreshold={0.5}
//         ListFooterComponent={renderFooter}
//       />

//       <TouchableOpacity
//         style={styles.cartButton}
//         onPress={() => navigation.navigate('Cart')}>
//         <Image
//           source={require('../assets/cart.png')}
//           style={styles.cartIcon}
//         />
//         {cartCount > 0 && (
//           <View style={styles.badge}>
//             <Text style={styles.badgeText}>{cartCount}</Text>
//           </View>
//         )}
//       </TouchableOpacity>
//     </View>
//   );
// };

// const ORANGE = '#ff7b00';
// const LIGHT_ORANGE = 'rgba(255, 153, 51, 0.8)';

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#ffffff',
//   },
//   searchContainer: {
//     padding: 15,
//     backgroundColor: 'transparent',
//   },
//  searchWrapper: {
//   flexDirection: 'row',
//   alignItems: 'center',
//   backgroundColor: '#fff',
//   borderRadius: 40,
//   borderWidth: 1,
//   borderColor: ORANGE,
//   paddingHorizontal: 15,
//   height: 45,
//   shadowColor: ORANGE,
//   shadowOffset: {width: 2, height: 3},
//   shadowOpacity: 0.3,
//   shadowRadius: 4,
//   elevation: 4,
// },
// searchIcon: {
//   width: 18,
//   height: 18,
//   tintColor: ORANGE,
//   marginRight: 8,
// },
// searchInput: {
//   flex: 1,
//   fontSize: 14,
//   paddingVertical: 0,
//   color: '#000',
// },
//   listContent: {
//     padding: 10,
//   },
//   footer: {
//     paddingVertical: 20,
//   },
//   cartButton: {
//     position: 'absolute',
//     bottom: 25,
//     right: 20,
//     backgroundColor: LIGHT_ORANGE,
//     width: 60,
//     height: 60,
//     borderRadius: 30,
//     justifyContent: 'center',
//     alignItems: 'center',
//     elevation: 8,
//     shadowColor: ORANGE,
//     shadowOffset: {width: 0, height: 4},
//     shadowOpacity: 0.4,
//     shadowRadius: 5,
//   },
//   cartIcon: {
//     width: 30,
//     height: 30,
   
//   },
  
//   badge: {
//     position: 'absolute',
//     top: -4,
//     right: -6,
//     backgroundColor: 'red',
//     borderRadius: 10,
//     minWidth: 20,
//     height: 20,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   badgeText: {
//     color: '#fff',
//     fontSize: 12,
//     fontWeight: 'bold',
//   },
//   logoutText: {
//     color: ORANGE,
//     fontSize: 16,
//     marginRight: 15,
//     fontWeight: 'bold',
//   },
// });

// export default ProductListing;












import React, {useState, useEffect, useCallback, useMemo} from 'react';
import {
  View,
  FlatList,
  StyleSheet,
  RefreshControl,
  ActivityIndicator,
  TouchableOpacity,
  Text,
  TextInput,
  Image,
} from 'react-native';
import {fetchProducts} from '../services/api';
import ProductCard from '../components/ProductCard';
import useCartStore from '../store/cartStore';
import useAuthStore from '../store/authStore';

const ProductListing = ({navigation}) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchTimeout, setSearchTimeout] = useState(null);

  const cartCount = useCartStore(state => state.getCartCount());
  const {signOut} = useAuthStore();

  useEffect(() => {
    navigation.setOptions({
      headerShown: false, // ✅ Hides default header
    });
  }, []);

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async (pageNum = 1, search = '') => {
    if (loading) return;
    setLoading(true);
    try {
      const data = await fetchProducts(pageNum, 10, search);
      const newProducts = data.products || [];

      if (pageNum === 1) {
        setProducts(newProducts);
      } else {
        setProducts(prev => [...prev, ...newProducts]);
      }

      setHasMore(newProducts.length === 10);
    } catch (error) {
      console.error('Error loading products:', error);
    }
    setLoading(false);
  };

  const handleSearch = text => {
    setSearchQuery(text);
    if (searchTimeout) clearTimeout(searchTimeout);
    const timeout = setTimeout(() => {
      setPage(1);
      loadProducts(1, text);
    }, 500);
    setSearchTimeout(timeout);
  };

  const renderFooter = () => loading ? (
    <View style={styles.footer}>
      <ActivityIndicator size="small" />
    </View>
  ) : null;

  return (
    <View style={styles.container}>

      <View style={styles.searchContainer}>
        <View style={styles.searchWrapper}>
          <Image
            source={require('../assets/search.png')}
            style={styles.searchIcon}
          />
          <TextInput
            style={styles.searchInput}
            placeholder="Search products..."
            value={searchQuery}
            onChangeText={handleSearch}
            placeholderTextColor="#ffb98a"
          />
        </View>
      </View>

      <FlatList
        data={products}
        renderItem={({item}) => (
          <ProductCard
            product={item}
            onPress={() => navigation.navigate('ProductDetails', {product: item})} // ✅ ALWAYS sending product
          />
        )}
        keyExtractor={item => item.id?.toString() || item._id?.toString()}
        numColumns={2}
        contentContainerStyle={styles.listContent}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={() => {
            setRefreshing(true);
            loadProducts(1, searchQuery).finally(()=>setRefreshing(false));
          }} />
        }
        onEndReached={() => {
          if (!loading && hasMore) {
            const nextPage = page + 1;
            setPage(nextPage);
            loadProducts(nextPage, searchQuery);
          }
        }}
        onEndReachedThreshold={0.5}
        ListFooterComponent={renderFooter}
      />

      <TouchableOpacity
        style={styles.cartButton}
        onPress={() => navigation.navigate('Cart')}>
        <Image source={require('../assets/cart.png')} style={styles.cartIcon} />
        {cartCount > 0 && (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{cartCount}</Text>
          </View>
        )}
      </TouchableOpacity>

    </View>
  );
};

const ORANGE = '#ff7b00';
const LIGHT_ORANGE = 'rgba(255, 153, 51, 0.8)';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  searchContainer: {
    padding: 15,
    backgroundColor: 'transparent',
  },
 searchWrapper: {
  flexDirection: 'row',
  alignItems: 'center',
  backgroundColor: '#fff',
  borderRadius: 40,
  borderWidth: 1,
  borderColor: ORANGE,
  paddingHorizontal: 15,
  height: 45,
  shadowColor: ORANGE,
  shadowOffset: {width: 2, height: 3},
  shadowOpacity: 0.3,
  shadowRadius: 4,
  elevation: 4,
},
searchIcon: {
  width: 18,
  height: 18,
  tintColor: ORANGE,
  marginRight: 8,
},
searchInput: {
  flex: 1,
  fontSize: 14,
  paddingVertical: 0,
  color: '#000',
},
  listContent: {
    padding: 10,
  },
  footer: {
    paddingVertical: 20,
  },
  cartButton: {
    position: 'absolute',
    bottom: 25,
    right: 20,
    backgroundColor: LIGHT_ORANGE,
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8,
    shadowColor: ORANGE,
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.4,
    shadowRadius: 5,
  },
  cartIcon: {
    width: 30,
    height: 30,
   
  },
  
  badge: {
    position: 'absolute',
    top: -4,
    right: -6,
    backgroundColor: 'red',
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgeText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  logoutText: {
    color: '#FFFFFF',
    fontSize: 16,
    marginRight: 15,
    fontWeight: 'bold',
  },
});

export default ProductListing;
