import { LeftOutlined, RightOutlined, ShoppingCartOutlined } from '@ant-design/icons'
import './Header.css'

const Header: React.FC = () => {


    return (
        <div className='main'>
            <div className='wrapper top-wrapper'>
                <LeftOutlined style={{ width: 20, height: 20, color: '#c7c7c7' }} />
                <span className='top-text'>BLACK FRIDAY SPECIAL: UP TO 30% OFF.
                    <span className='top-text top-text-yellow'> EXPLORE NOW</span>
                </span>
                <RightOutlined style={{ width: 20, height: 20, color: '#c7c7c7' }} />
            </div>

            <div className='wrapper logo-wrapper' style={{}}>
                <p className='logo-text'>WICK & AROMA</p>
                <ShoppingCartOutlined style={{ fontSize: 20 }} className='cart-icon' />
            </div>
        </div>
    )
}

export default Header