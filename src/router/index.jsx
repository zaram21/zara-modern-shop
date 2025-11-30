import Footer from '../components/Footer'
import Navbar from '../components/Navbar'
import ToastContainer from '../components/ToastContainer'
import AnimateRouter from './AnimateRouter'

function AppRouter() {
  return (
    <div>
      <Navbar />
      <AnimateRouter />
      <Footer />
      <ToastContainer />
    </div>
  )
}

export default AppRouter