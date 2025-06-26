import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { loginApi, registerApi } from '../../services/apiService';

// Tạo một async thunk để xử lý logic đăng nhập
export const loginUser = createAsyncThunk('auth/login', async (userData, { rejectWithValue }) => {
    try {
        const response = await loginApi(userData);
        // Lưu token vào localStorage để duy trì đăng nhập
        localStorage.setItem('accessToken', response.data.data.accessToken);
        return response.data.data;
    } catch (error) {
        return rejectWithValue(error.response.data);
    }
});

// Tạo async thunk để xử lý logic đăng ký
export const registerUser = createAsyncThunk('auth/register', async (userData, { rejectWithValue }) => {
    try {
        // Gọi đến hàm registerApi đã được import
        const response = await registerApi(userData);
        // Sau khi đăng ký thành công, chúng ta trả về dữ liệu (chủ yếu là message)
        // để thông báo cho người dùng trên giao diện.
        return response.data;
    } catch (error) {
        // Nếu có lỗi (vd: email đã tồn tại), trả về lỗi đó
        return rejectWithValue(error.response.data);
    }
});

const authSlice = createSlice({
    name: 'auth',
    initialState: {
        user: null,
        accessToken: localStorage.getItem('accessToken') || null,
        isAuthenticated: !!localStorage.getItem('accessToken'),
        isLoading: false,
        error: null,
    },
    reducers: {
        logout: (state) => {
            localStorage.removeItem('accessToken');
            state.user = null;
            state.accessToken = null;
            state.isAuthenticated = false;
        },
    },
    extraReducers: (builder) => {
        builder
            // Cases cho Login
            .addCase(loginUser.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(loginUser.fulfilled, (state, action) => {
                state.isLoading = false;
                state.isAuthenticated = true;
                state.user = action.payload.user;
                state.accessToken = action.payload.accessToken;
                state.error = null;
            })
            .addCase(loginUser.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload;
            })
            // THÊM CÁC CASE CHO REGISTER
            .addCase(registerUser.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(registerUser.fulfilled, (state) => {
                state.isLoading = false;
                state.error = null;
            })
            .addCase(registerUser.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload; // <<< DÒNG QUAN TRỌNG NHẤT
            });
    },
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;
