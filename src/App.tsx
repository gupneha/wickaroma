import { Route, Routes } from 'react-router-dom'
import HomeScreen from './screens/HomeScreen'
import CartScreen from './screens/CartScreen'

const App: React.FC = () => {


  return(
    <Routes>
      <Route path='/' element={<HomeScreen />}/>
      <Route path='/cart' element={<CartScreen />}/>
    </Routes>
  )
}

export default App
