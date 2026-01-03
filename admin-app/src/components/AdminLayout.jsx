import { Outlet, Navigate } from 'react-router-dom';
import SideBar from './SideBar';
import TopBar from './TopBar';
import Footer from './Footer';
import { useSelector } from 'react-redux';

const AdminLayout = () => {
    const { user } = useSelector((state) => state.auth);

    if (user) {
        return (
            <div id='wrapper'>
                <SideBar />

                <div id='content-wrapper' className='d-flex flex-column'>
                    <div id='content'>
                        <TopBar />

                        <div className='container-fluid'>
                            <Outlet />
                        </div>
                    </div>

                    <Footer />
                </div>
            </div>
        );
    }
    return <Navigate to="/" replace />;
};

export default AdminLayout;
