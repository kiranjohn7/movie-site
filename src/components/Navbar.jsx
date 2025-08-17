import { use, useContext } from 'react'
import { Link } from 'react-router-dom'
import { WatchListContext } from '../hooks/WatchListContext'
const Navbar = () => {
  const {watchlist} = useContext(WatchListContext)
  return (
    <nav className='z-10 flex justify-between bg-gray-800 p-4 fixed top-0 left-0 w-full'>
        <Link to="/" className='text-xl font-bold text-white'>Movie App</Link>
        <Link to="/watchlist" className='text-xl text-white'>Watchlist({watchlist.length})</Link>
    </nav>
  )
}

export default Navbar