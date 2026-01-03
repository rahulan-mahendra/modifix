import axiosInstance from '../../api/axiosConfig';

const API_URL = 'admin/auth/';

// Login user
const login = async (userData) => {
    const response = await axiosInstance.post(API_URL + 'login', userData);

    if (response.data) {
        localStorage.setItem('user', JSON.stringify(response.data));
    }

    return response.data;
};

// Logout user
const logout = () => {
    localStorage.removeItem('user');
};

const authService = {
    logout,
    login,
};

export default authService;
