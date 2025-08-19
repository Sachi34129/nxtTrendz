import CartContext from '../../context/CartContext'
import './index.css'

const CartSummary = () => (
  <CartContext.Consumer>
    {value => {
      const {cartList} = value
      const cartListLength = cartList.length
      const total = cartList.reduce(
        (acc, item) => acc + item.price * item.quantity,
        0,
      )
      return (
        <div className="summary-container">
          {total === 0 ? (
            <h1 className="summary-heading">Your Cart Is Empty</h1>
          ) : (
            <h1 className="summary-heading">
              Order Total: <span className="total-price">Rs {total}/-</span>
            </h1>
          )}
          <p className="product-summary">{cartListLength} Items in cart</p>
          <button type="button" className="checkout-btn">
            Checkout
          </button>
        </div>
      )
    }}
  </CartContext.Consumer>
)

export default CartSummary
