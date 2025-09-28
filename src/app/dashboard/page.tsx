import Navbar from '../components/nav';
import Sidebar from '../components/sideBar';
import BookingData from '../components/bookingdata';

const DashboardPage = () => {
  return (
    <div>
      <Navbar />
      <Sidebar />
      <main>
        <BookingData />
        
      </main>
    </div>
  );
};

export default DashboardPage;
