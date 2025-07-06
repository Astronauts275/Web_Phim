import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { loginApi, registerApi, getMeApi } from '../../services/apiService';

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

export const fetchUserByToken = createAsyncThunk('auth/fetchUserByToken', async (_, { getState, rejectWithValue }) => {
    const token = getState().auth.accessToken;
    if (token) {
        try {
            const response = await getMeApi(token);
            return response.data.data;
        } catch (error) {
            return rejectWithValue(error.response.data);
        }
    }
    return rejectWithValue('No token found');
});

const authSlice = createSlice({
    name: 'auth',
    initialState: {
        user: null,
        accessToken: localStorage.getItem('accessToken') || null,
        isAuthenticated: !!localStorage.getItem('accessToken'), // SỬA LẠI DÒNG NÀY
        isLoading: !!localStorage.getItem('accessToken'), // Nếu có token, mặc định là đang tải
        error: null,
    },
    reducers: {
        logout: (state) => {
            localStorage.removeItem('accessToken');
            state.user = null;
            state.accessToken = null;
            state.isAuthenticated = false;
        },
        // --- THÊM ACTION MỚI VÀO ĐÂY ---
        updateUserProfile: (state, action) => {
            // action.payload sẽ là object user mới từ API
            state.user = action.payload;
        },
        updateFavoriteStatus: (state, action) => {
            const movieId = action.payload;
            if (state.user) {
                const index = state.user.favoriteMovies.indexOf(movieId);
                if (index >= 0) {
                    // Nếu phim đã có, xóa đi (bỏ thích)
                    state.user.favoriteMovies.splice(index, 1);
                } else {
                    // Nếu phim chưa có, thêm vào (thích)
                    state.user.favoriteMovies.push(movieId);
                }
            }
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
            })
            // --- SỬA LẠI CÁC CASE CHO fetchUserByToken ---
            .addCase(fetchUserByToken.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(fetchUserByToken.fulfilled, (state, action) => {
                state.isLoading = false; // Thêm dòng này
                state.isAuthenticated = true;
                state.user = action.payload;
            })
            .addCase(fetchUserByToken.rejected, (state) => {
                state.isLoading = false; // Thêm dòng này
                localStorage.removeItem('accessToken');
                state.isAuthenticated = false;
                state.user = null;
                state.accessToken = null;
            });
    },
});

export const { logout, updateUserProfile, updateFavoriteStatus } = authSlice.actions;
export default authSlice.reducer;
