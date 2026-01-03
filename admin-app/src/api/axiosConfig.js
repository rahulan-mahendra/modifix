import axios from 'axios';
const axiosInstance = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
});
// Add a request interceptor
axiosInstance.interceptors.request.use(
    (config) => {
        const user = JSON.parse(localStorage.getItem('user'));
        if (user && user.token) {
            config.headers.Authorization = `Bearer ${user.token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Add a response interceptor
axiosInstance.interceptors.response.use(
    (response) => {
        return response;
    },
    (error) => {
        if (error.response && error.response.status === 401) {
            // Auto logout if 401 (Unauthorized)
            localStorage.removeItem('user');
            window.location.href = '/'; // Simple redirect to login
        }
        return Promise.reject(error);
    }
);

export default axiosInstance;
