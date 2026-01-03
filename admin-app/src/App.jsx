import { Routes, Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import AdminLayout from './components/AdminLayout';
import Dashboard from './views/dashboard/Dashboard';
import Login from './views/auth/Login';

import Users from './views/users/Users';
import CreateUser from './views/users/CreateUser';
import EditUser from './views/users/EditUser';

//products
import Products from './views/product/Products';
import CreateProduct from './views/product/CreateProduct';
import EditProduct from './views/product/EditProduct';

//orders
import Orders from './views/orders/Orders';
import OrderDetails from './views/orders/OrderDetails';

// Placeholder components
// const NotAuthorized = () => <div>Not Authorized</div>;
const NotFound = () => <div>Not Found</div>;

// In old app these were specialized components, we can just use simple logic if checks inside Layout or simple wrappers
// For now, let's keep it simple.
// Note: We need to port Authenticated/Authorized or implement them inline.
// I'll implement a simple PrivateRoute check here or assume AdminLayout handles it (it conditionally renders).

function App() {
  return (
    <>
      <Routes>
        <Route path='/' element={<Login />} />

        <Route path='/admin' element={<AdminLayout />}>
          <Route index element={<Dashboard />} />

          <Route path='users'>
            <Route index element={<Users />} />
            <Route path='new' element={<CreateUser />} />
            <Route path='edit/:id' element={<EditUser />} />
          </Route>

          <Route path='products'>
            <Route index element={<Products />} />
            <Route path='new' element={<CreateProduct />} />
            <Route path='edit/:id' element={<EditProduct />} />
          </Route>

          <Route path='orders'>
            <Route index element={<Orders />} />
            <Route path=':id' element={<OrderDetails />} />
          </Route>
        </Route>

        <Route path='*' element={<NotFound />} />
      </Routes>
      <ToastContainer />
    </>
  );
}

export default App;
