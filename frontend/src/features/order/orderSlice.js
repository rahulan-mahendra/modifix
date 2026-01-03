import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import * as orderApi from '../../services/orderApi';

const initialState = {
    orders: [],
    currentOrder: null,
    loading: false,
    error: null,
    success: false
};

// Create order from cart
export const createOrder = createAsyncThunk(
    'order/create',
    async (_, { getState, rejectWithValue }) => {
        try {
            const { auth } = getState();
            const order = await orderApi.createOrder(auth.user.token);
            return order;
        } catch (error) {
            return rejectWithValue(error.response?.data?.message || error.message);
        }
    }
);

// Get my orders
export const fetchMyOrders = createAsyncThunk(
    'order/fetchMyOrders',
    async (_, { getState, rejectWithValue }) => {
        try {
            const { auth } = getState();
            const orders = await orderApi.getMyOrders(auth.user.token);
            return orders;
        } catch (error) {
            return rejectWithValue(error.response?.data?.message || error.message);
        }
    }
);

// Get order by ID
export const fetchOrderById = createAsyncThunk(
    'order/fetchById',
    async (orderId, { getState, rejectWithValue }) => {
        try {
            const { auth } = getState();
            const order = await orderApi.getOrderById(orderId, auth.user.token);
            return order;
        } catch (error) {
            return rejectWithValue(error.response?.data?.message || error.message);
        }
    }
);

const orderSlice = createSlice({
    name: 'order',
    initialState,
    reducers: {
        resetOrderState: (state) => {
            state.loading = false;
            state.error = null;
            state.success = false;
        },
        clearCurrentOrder: (state) => {
            state.currentOrder = null;
        }
    },
    extraReducers: (builder) => {
        builder
            // Create order
            .addCase(createOrder.pending, (state) => {
                state.loading = true;
                state.error = null;
                state.success = false;
            })
            .addCase(createOrder.fulfilled, (state, action) => {
                state.loading = false;
                state.currentOrder = action.payload;
                state.success = true;
                state.orders.unshift(action.payload);
            })
            .addCase(createOrder.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
                state.success = false;
            })
            // Fetch my orders
            .addCase(fetchMyOrders.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchMyOrders.fulfilled, (state, action) => {
                state.loading = false;
                state.orders = action.payload;
            })
            .addCase(fetchMyOrders.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })
            // Fetch order by ID
            .addCase(fetchOrderById.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchOrderById.fulfilled, (state, action) => {
                state.loading = false;
                state.currentOrder = action.payload;
            })
            .addCase(fetchOrderById.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });
    }
});

export const { resetOrderState, clearCurrentOrder } = orderSlice.actions;
export default orderSlice.reducer;
