import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Atmosphere from '../components/background/Atmosphere';

const MainLayout = () => (
  <div className="relative min-h-screen overflow-hidden bg-midnight text-white">
    <Atmosphere />
    <div className="relative z-10 flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1 px-4 pb-16 pt-28 sm:px-8 lg:px-16">
        <Outlet />
      </main>
      <Footer />
    </div>
  </div>
);

export default MainLayout;


