import {create} from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {GoogleSignin} from '@react-native-google-signin/google-signin';

const useAuthStore = create(set => ({
  user: null,
  token: null,
  isLoading: false,
  error: null,

  setUser: user => set({user}),
  setToken: token => set({token}),
  setLoading: isLoading => set({isLoading}),
  setError: error => set({error}),

  signIn: async () => {
    set({isLoading: true, error: null});
    try {
      await GoogleSignin.hasPlayServices();
      const userInfo = await GoogleSignin.signIn();
      const tokens = await GoogleSignin.getTokens();

      await AsyncStorage.setItem('user', JSON.stringify(userInfo));
      await AsyncStorage.setItem('token', tokens.accessToken);

      set({
        user: userInfo,
        token: tokens.accessToken,
        isLoading: false,
        error: null,
      });
    } catch (error) {
      set({
        isLoading: false,
        error: error.message || 'Failed to sign in',
      });
      throw error;
    }
  },

  signOut: async () => {
    try {
      await GoogleSignin.signOut();
      await AsyncStorage.removeItem('user');
      await AsyncStorage.removeItem('token');
      set({user: null, token: null, error: null});
    } catch (error) {
      set({error: error.message || 'Failed to sign out'});
    }
  },

  checkAuth: async () => {
    try {
      const user = await AsyncStorage.getItem('user');
      const token = await AsyncStorage.getItem('token');
      if (user && token) {
        set({user: JSON.parse(user), token});
      }
    } catch (error) {
      console.log('Auth check error:', error);
    }
  },
}));

export default useAuthStore;
