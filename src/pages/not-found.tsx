
import { Link } from 'react-router-dom'

const NotFound = () => {
  return (
    <div> 
        <h2>Page Not Found</h2>
       <Link to='/'><button>Go back to Home</button></Link> 
    </div>
  )
}

export default NotFound