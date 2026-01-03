import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import cartService from '../../services/cartService';

const initialState = {
    cartItems: [],
    isLoading: false,
    isSuccess: false,
    isError: false,
    message: '',
};

// Get user cart from backend
export const getCart = createAsyncThunk('cart/get', async (_, thunkAPI) => {
    try {
        return await cartService.getCart();
    } catch (error) {
        const message = (error.response && error.response.data && error.response.data.message) || error.message || error.toString();
        return thunkAPI.rejectWithValue(message);
    }
});

// Add item to cart
export const addToCart = createAsyncThunk('cart/add', async (itemData, thunkAPI) => {
    try {
        return await cartService.addToCart(itemData);
    } catch (error) {
        const message = (error.response && error.response.data && error.response.data.message) || error.message || error.toString();
        return thunkAPI.rejectWithValue(message);
    }
});

// Update quantity
export const updateQuantity = createAsyncThunk('cart/update', async (itemData, thunkAPI) => {
    try {
        // Optimistic update
        thunkAPI.dispatch(cartSlice.actions.optimisticUpdateQuantity(itemData));
        return await cartService.updateCartItem(itemData);
    } catch (error) {
        const message = (error.response && error.response.data && error.response.data.message) || error.message || error.toString();
        return thunkAPI.rejectWithValue(message);
    }
});

// Remove from cart
export const removeFromCart = createAsyncThunk('cart/remove', async (productId, thunkAPI) => {
    try {
        // Optimistic remove
        thunkAPI.dispatch(cartSlice.actions.optimisticRemove(productId));
        return await cartService.removeFromCart(productId);
    } catch (error) {
        const message = (error.response && error.response.data && error.response.data.message) || error.message || error.toString();
        return thunkAPI.rejectWithValue(message);
    }
});

// Clear cart
export const clearCart = createAsyncThunk('cart/clear', async (_, thunkAPI) => {
    try {
        return await cartService.clearCart();
    } catch (error) {
        const message = (error.response && error.response.data && error.response.data.message) || error.message || error.toString();
        return thunkAPI.rejectWithValue(message);
    }
});

export const cartSlice = createSlice({
    name: 'cart',
    initialState,
    reducers: {
        reset: (state) => {
            state.isLoading = false;
            state.isSuccess = false;
            state.isError = false;
            state.message = '';
        },
        clearCartLocal: (state) => {
            state.cartItems = [];
        },
        optimisticUpdateQuantity: (state, action) => {
            const { productId, quantity } = action.payload;
            state.cartItems = state.cartItems.map((item) => {
                const itemId = item.productId?._id || item.productId;
                return itemId === productId ? { ...item, quantity } : item;
            });
        },
        optimisticRemove: (state, action) => {
            state.cartItems = state.cartItems.filter((item) => {
                const itemId = item.productId?._id || item.productId;
                return itemId !== action.payload;
            });
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(getCart.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(getCart.fulfilled, (state, action) => {
                state.isLoading = false;
                state.isSuccess = true;
                state.cartItems = action.payload.items || [];
            })
            .addCase(getCart.rejected, (state, action) => {
                state.isLoading = false;
                state.isError = true;
                state.message = action.payload;
            })
            .addCase(addToCart.fulfilled, (state, action) => {
                state.isLoading = false;
                state.cartItems = action.payload.items || [];
            })
            .addCase(updateQuantity.fulfilled, (state, action) => {
                state.isLoading = false;
                // Full sync with server state
                state.cartItems = action.payload.items || [];
            })
            .addCase(removeFromCart.fulfilled, (state, action) => {
                state.isLoading = false;
                // Full sync with server state
                state.cartItems = action.payload.items || [];
            })
            .addCase(clearCart.fulfilled, (state) => {
                state.isLoading = false;
                state.cartItems = [];
            })
            // Cleanup on logout (listening to auth/logout)
            .addMatcher(
                (action) => action.type === 'auth/logout/fulfilled',
                (state) => {
                    state.cartItems = [];
                    state.isSuccess = false;
                    state.isError = false;
                    state.message = '';
                }
            );
    },
});

export const { reset, clearCartLocal } = cartSlice.actions;
export default cartSlice.reducer;
