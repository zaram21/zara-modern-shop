import PageTransition from '../components/PageTransition'
import {Link} from "react-router-dom"

function NotFound() {
  return (
    <PageTransition>
      <div className='pt-24 px-8 text-center'>
        <h1 className='text-4xl font-heading mb-4'>404</h1>
        <p className='mb-4'>Page not found</p>
        <Link to="/" className='bg-accent text-white py-2 px-4 rounded hover:bg-opacity-90 transition'>Go Home</Link>
      </div>
    </PageTransition>
  )
}

export default NotFound