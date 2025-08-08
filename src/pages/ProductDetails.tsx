import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

interface Product {
  id: number;
  prodName: string;
  price: number;
  prodDesc: string;
  make: string;
  prodRating: number;
  imageUrl: string;
  stock: number;
}

const ProductDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);

  const [quantity, setQuantity] = useState(1);
  const [actionLoading, setActionLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    axios.get(`http://localhost:8084/product/${id}`)
      .then(res => {
        setProduct(res.data.data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Failed to fetch product:", err);
        setLoading(false);
        setMessage("Failed to load product details.");
      });
  }, [id]);

  const handleAddToCart = () => {
    if (!product) return;

    setActionLoading(true);
    setMessage(null);

    const userId = 1; // Example user ID
const url = `http://localhost:8083/cart?userId=${userId}&prodId=${product.id}&qnty=${quantity}`;

    axios.post(url, {
      prodId: product.id,
      userId:10,
      quantity,
    })
    .then(() => {
      setMessage(`Added ${quantity} x "${product.prodName}" to cart.`);
    })
    .catch(() => {
      setMessage("Failed to add to cart. Please try again.");
    })
    .finally(() => setActionLoading(false));
  };

  const handleBuyNow = () => {
    if (!product) return;

    setActionLoading(true);
    setMessage(null);

    const userId = 1; // Replace with actual logged-in user ID
const url = `http://localhost:8083/order?userId=${userId}`;

axios.post(url)

    .then(() => {
      setMessage("Order placed successfully! Redirecting to your orders...");
    //   setTimeout(() => {
    //     navigate('/orders'); // or wherever your order history page is
    //   }, 2000);
    })
    .catch(() => {
      setMessage("Failed to place order. Please try again.");
    })
    .finally(() => setActionLoading(false));
  };

  if (loading) return <div className="container py-4">Loading product details...</div>;
  if (!product) return <div className="container py-4">Product not found.</div>;

  return (
    <div className="container py-4">
      <button className="btn btn-link mb-3" onClick={() => navigate(-1)}>
        &larr; Back to products
      </button>

      <div className="row shadow-sm rounded bg-white p-4">
        {/* Product Image */}
        <div className="col-md-5 d-flex justify-content-center align-items-center">
          <img
            src={product.imageUrl}
            alt={product.prodName}
            className="img-fluid"
            style={{ maxHeight: '350px', objectFit: 'contain' }}
          />
        </div>

        {/* Product Info */}
        <div className="col-md-7">
          <h2 className="mb-3">{product.prodName}</h2>
          <p className="text-muted small mb-1">Brand: {product.make}</p>
          <p className="mb-3">{product.prodDesc}</p>

          <div className="mb-2">
            <strong>Rating:</strong> ⭐ {product.prodRating}
          </div>

          <h3 className="text-success mb-4">₹{product.price.toLocaleString()}</h3>

          <div className="d-flex align-items-center mb-4">
            <label htmlFor="quantity" className="me-3 fw-semibold">Quantity:</label>
            <select
              id="quantity"
              className="form-select w-auto"
              value={quantity}
              onChange={e => setQuantity(Number(e.target.value))}
              disabled={actionLoading}
            >
              {Array.from({ length: Math.min(product.stock, 10) }, (_, i) => i + 1).map(qty => (
                <option key={qty} value={qty}>{qty}</option>
              ))}
            </select>
          </div>

          <div className="d-flex gap-3">
            <button
              className="btn btn-warning btn-lg flex-grow-1"
              onClick={handleAddToCart}
              disabled={product.stock === 0 || actionLoading}
            >
              {actionLoading ? 'Adding...' : 'Add to Cart'}
            </button>

            <button
              className="btn btn-danger btn-lg flex-grow-1"
              onClick={handleBuyNow}
              disabled={product.stock === 0 || actionLoading}
            >
              {actionLoading ? 'Processing...' : 'Buy Now'}
            </button>
          </div>

          {product.stock === 0 && (
            <p className="text-danger mt-3 fw-bold">Out of Stock</p>
          )}

          {message && (
            <div className="alert alert-info mt-3" role="alert">
              {message}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
