import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useLocation } from 'react-router-dom';

const CartPage: React.FC = () => {
  const [cartItems, setCartItems] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const userId = queryParams.get('userId') || '1'; // fallback userId

  useEffect(() => {
    axios
      .get(`http://localhost:8083/cart?userId=${userId}`)
      .then((res: any) => {
        setCartItems(res.data.data || []);
        setLoading(false);
      })
      .catch(() => {
        setError('Failed to load cart items');
        setLoading(false);
      });
  }, [userId]);

  const totalItems = cartItems.reduce((acc: number, item: any) => acc + (item.quantity || 1), 0);
  const totalPrice = cartItems.reduce(
    (acc: number, item: any) => acc + (item.price || 0) * (item.quantity || 1),
    0
  );

  return (
    <div className="container my-4">
      <h2 className="mb-4">Your Shopping Cart</h2>

      {loading && <p>Loading...</p>}
      {error && <p className="text-danger">{error}</p>}

      {!loading && !error && cartItems.length === 0 && (
        <p className="text-center text-muted">Your cart is currently empty.</p>
      )}

      {!loading && !error && cartItems.length > 0 && (
        <>
          <div className="list-group mb-4">
            {cartItems.map((item: any, index: number) => (
              <div key={index} className="list-group-item d-flex align-items-center">
                <img
                  src={item.imageUrl || 'https://via.placeholder.com/80'}
                  alt={item.prodName}
                  className="me-3"
                  style={{ width: '80px', height: '80px', objectFit: 'contain' }}
                />
                <div className="flex-grow-1">
                  <h6 className="mb-1">{item.prodName}</h6>
                  <small className="text-muted">
                    Qty: {item.quantity || 1} × ₹{item.price || 'N/A'}
                  </small>
                </div>
                <div className="fw-bold">₹{(item.price * item.quantity).toFixed(2)}</div>
              </div>
            ))}
          </div>

          <div className="border-top pt-3 d-flex justify-content-between">
            <h5>Total ({totalItems} items):</h5>
            <h5>₹{totalPrice.toFixed(2)}</h5>
          </div>

          <div className="mt-4 text-end">
            <a href="/checkout" className="btn btn-success">
              Proceed to Checkout
            </a>
          </div>
        </>
      )}
    </div>
  );
};

export default CartPage;
