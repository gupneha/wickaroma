import '../App.css'

import BANNER from '../assets/banner.png'
import CANDLE_JAR from '../assets/img_jar.png'
import CANDLE_BOBA from '../assets/img_boba.png'
import CANDLE_BUBBLE from '../assets/img_bubble.png'
import CANDLE_URLI from '../assets/img_urli.png'
import CANDLE_SWEETS from '../assets/img_sweets.png'
import CANDLE_FESTIVAL from '../assets/img_festival.png'
import CANDLE_SCENTED_PETAL from '../assets/img_petals.png'
import CANDLE_FLOWER from '../assets/img_jar.png'
import { useCart } from '../context/CartContext'
import Footer from '../components/Footer'
import { HomeFilled, LeftOutlined, RightOutlined, SearchOutlined, ShoppingCartOutlined } from '@ant-design/icons'
import { useNavigate } from 'react-router-dom'
import Header from '../components/Header'

interface Product {
    id: number,
    name: string,
    price: number,
    image: string
}

const products: Product[] = [
    { id: 1, name: 'Jar Candle', price: 299, image: CANDLE_JAR },
    { id: 2, name: 'Christmas Special', price: 499, image: CANDLE_FESTIVAL },
    { id: 3, name: 'Boba Candle', price: 399, image: CANDLE_BOBA },
    { id: 4, name: 'Scented Candle with Petals', price: 399, image: CANDLE_SCENTED_PETAL },
    { id: 5, name: 'Urlis', price: 349, image: CANDLE_URLI },
    { id: 6, name: 'Laddu Candle', price: 99, image: CANDLE_SWEETS },
    { id: 7, name: 'Flower Candle', price: 499, image: CANDLE_FLOWER },
    { id: 8, name: 'Bubble Candle', price: 199, image: CANDLE_BUBBLE },
]



const HomeScreen: React.FC = () => {

    const { addToCart } = useCart()

    const navigate = useNavigate()

    return (
        <>
            <div>
                {/* <div style={{ width: '100vw', display: 'flex', flexDirection: 'column'}}>
                    <div style={{
                        width: '100vw', backgroundColor: '#000', padding: 8, flexDirection: 'row',
                        display: 'flex', justifyContent: 'space-around', 
                    }}>
                        <LeftOutlined style={{ width: 20, height: 20, color: '#c7c7c7' }} />
                        <span className='header-text'>BLACK FRIDAY SPECIAL: UP TO 30% OFF.
                            <span className='header-text-yellow'> EXPLORE NOW</span>
                        </span>
                        <RightOutlined style={{ width: 20, height: 20, color: '#c7c7c7' }} />
                    </div>

                    <div style={{width: '100vw', backgroundColor: '#fff', padding: 8, flexDirection: 'row',
                        display: 'flex', justifyContent: 'space-around',}}>
                        <h1 className='logo-text'>WICK & AROMA</h1>
                        <SearchOutlined className='icon-action icon-action-search' />
                        <ShoppingCartOutlined className='icon-action icon-action-cart' onClick={() => navigate('/cart')}/>
                    </div>



                    <div style={{
                        display: 'flex', flexDirection: 'row', paddingBottom: 8, position: 'fixed', marginTop: 80,
                        width: '100vw', backgroundColor: '#fff', borderTopWidth: 0, borderBottomWidth: 1, borderStyle: 'solid', borderColor: '#4e4e4e'
                    }}>
                        {['HOME', 'BLACK FRIDAY', 'FESTIVE SPECIAL', 'FRAGRANCE', 'GIFTING', 'SKINCARE', 'OFFERS'].map(tab => (

                            <div style={{ flex: 1, alignItems: 'center', display: 'flex', flexDirection: 'row', justifyContent: 'center' }}>
                                {tab === 'HOME' &&
                                    <HomeFilled size={30} color='#ececec' />
                                }
                                <span
                                    key={tab}
                                    className='header-tab' >{tab}</span>
                            </div>
                        ))}
                    </div>
                </div> */}

                    {/* Header with tabs */}
                    <Header />

                {/* Main Scrollable Content */}
                <div style={{ paddingTop: 122 }}>
                    <div style={{
                        width: '100vw',
                        height: '30vw',
                        backgroundImage: `url(${BANNER})`,
                        backgroundSize: 'cover'
                    }}>

                    </div>

                    <h2 className='sub-heading-text'>Experience Our Handmade Luxe Candles</h2>

                    <div style={{}}>
                        <div className='grid-container'>
                            {products.map(product => (
                                <div className='grid-item'>
                                    <img src={product.image} className='grid-image' />
                                    <span className='grid-text'>{product.name}</span>
                                    <span className='grid-text-red'>Rs {product.price}/-</span>
                                    <button className='grid-button'
                                        onClick={() => {
                                            addToCart({
                                                id: product.id,
                                                name: product.name,
                                                price: product.price,
                                                image: product.image,
                                                quantity: 1
                                            })
                                        }}>Add to Cart</button>
                                </div>
                            ))}

                        </div>
                    </div>
                </div>

                <Footer />
            </div>


        </>
    )
}

export default HomeScreen