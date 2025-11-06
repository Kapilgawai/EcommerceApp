import {create} from 'zustand';

const useCartStore = create(set => ({
  cartItems: [],
  couponCode: '',
  discount: 0,

  addToCart: product => {
    set(state => {
      const existingItem = state.cartItems.find(item => item.id === product.id);
      if (existingItem) {
        return {
          cartItems: state.cartItems.map(item =>
            item.id === product.id
              ? {...item, quantity: item.quantity + 1}
              : item,
          ),
        };
      }
      return {
        cartItems: [...state.cartItems, {...product, quantity: 1}],
      };
    });
  },

  removeFromCart: productId => {
    set(state => ({
      cartItems: state.cartItems.filter(item => item.id !== productId),
    }));
  },

  updateQuantity: (productId, quantity) => {
    if (quantity <= 0) return;
    set(state => ({
      cartItems: state.cartItems.map(item =>
        item.id === productId ? {...item, quantity} : item,
      ),
    }));
  },

  decreaseQuantity: productId => {
    set(state => {
      const item = state.cartItems.find(item => item.id === productId);
      if (item && item.quantity > 1) {
        return {
          cartItems: state.cartItems.map(item =>
            item.id === productId
              ? {...item, quantity: item.quantity - 1}
              : item,
          ),
        };
      }
      return state;
    });
  },

  applyCoupon: code => {
    let discountAmount = 0;
    if (code === 'SAVE10') {
      discountAmount = 10;
    } else if (code === 'SAVE20') {
      discountAmount = 20;
    }
    set({couponCode: code, discount: discountAmount});
  },

  clearCart: () => {
    set({cartItems: [], couponCode: '', discount: 0});
  },

  getCartTotal: () => {
    const state = useCartStore.getState();
    return state.cartItems.reduce(
      (total, item) => total + item.price * item.quantity,
      0,
    );
  },

  getCartCount: () => {
    const state = useCartStore.getState();
    return state.cartItems.reduce((count, item) => count + item.quantity, 0);
  },
}));

export default useCartStore;
