import axiosInstance from '../../api/axiosConfig';

const API_URL = 'users/';

// Get All Users action
const getAllUsers = async () => {
    const response = await axiosInstance.get(API_URL);
    return response.data;
};

// Get One User action
const getOneUser = async (id) => {
    const response = await axiosInstance.get(API_URL + 'getOne/' + id);
    return response.data;
};

// Create New User action
const createUser = async (data) => {
    const response = await axiosInstance.post(API_URL + 'create', data);
    return response.data;
};

// UpdateUser action
const updateUser = async (data) => {
    const response = await axiosInstance.patch(API_URL + 'update', data);
    return response.data;
};

const userService = {
    getAllUsers,
    getOneUser,
    createUser,
    updateUser,
};

export default userService;
