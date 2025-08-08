import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Product } from '../interfaces/Product';

const AdminProductPage: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [showModal, setShowModal] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [currentProduct, setCurrentProduct] = useState<Partial<Product>>({});

  const BASE_URL = 'http://localhost:8084/product';

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await axios.get(BASE_URL);
        // Extract products from ApiResponse.data
        setProducts(response.data.data || []);
      } catch (err: any) {
        setError(err.message || 'Failed to fetch products');
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const handleDelete = async (id: number) => {
    if (!window.confirm('Are you sure you want to delete this product?')) return;

    try {
      await axios.delete(`${BASE_URL}/${id}`);
      setProducts((prev) => prev.filter((p) => p.id !== id));
    } catch (err: any) {
      alert('Failed to delete product: ' + (err.message || 'Unknown error'));
    }
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      if (editMode && currentProduct.id) {
        // Use POST /product/update to update
        const response = await axios.post(`${BASE_URL}/update`, currentProduct);
        const updatedProduct = response.data.data;
        setProducts((prev) =>
          prev.map((p) => (p.id === updatedProduct.id ? updatedProduct : p))
        );
      } else {
        // Use POST /product to create
        const response = await axios.post(BASE_URL, currentProduct);
        const newProduct = response.data.data;
        setProducts((prev) => [...prev, newProduct]);
      }
      setShowModal(false);
      setCurrentProduct({});
      setEditMode(false);
    } catch (err: any) {
      alert('Failed to save product: ' + (err.message || 'Unknown error'));
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type } = e.target;
    setCurrentProduct((prev) => ({
      ...prev,
      [name]: type === 'number' ? Number(value) : value,
    }));
  };

  return (
    <div className="container mt-4">
      <h2>Admin Product Management</h2>
      <button
        className="btn btn-primary mb-3"
        onClick={() => {
          setShowModal(true);
          setEditMode(false);
          setCurrentProduct({});
        }}
      >
        Add Product
      </button>

      {loading && <p>Loading...</p>}
      {error && <p className="text-danger">{error}</p>}

      <table className="table table-striped table-bordered table-hover">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Category</th>
            <th>Qty</th>
            <th>Price</th>
            <th>UOM</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((prod) => (
            <tr key={prod.id}>
              <td>{prod.id}</td>
              <td>{prod.prodName}</td>
              <td>{prod.prodCat}</td>
              <td>{prod.availabilityQty}</td>
              <td>₹{prod.price?.toFixed(2)}</td>
              <td>{prod.uom}</td>
              <td>
                <button
                  className="btn btn-warning btn-sm me-2"
                  onClick={() => {
                    setCurrentProduct(prod);
                    setEditMode(true);
                    setShowModal(true);
                  }}
                >
                  Edit
                </button>
                <button className="btn btn-danger btn-sm" onClick={() => handleDelete(prod.id!)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {showModal && (
        <div className="modal show fade d-block" tabIndex={-1} role="dialog">
          <div className="modal-dialog">
            <form onSubmit={handleFormSubmit}>
              <div className="modal-content">
                <div className="modal-header">
                  <h5 className="modal-title">{editMode ? 'Edit Product' : 'Add Product'}</h5>
                  <button type="button" className="btn-close" onClick={() => setShowModal(false)}></button>
                </div>
                <div className="modal-body">
                  <input
                    className="form-control mb-2"
                    name="prodName"
                    placeholder="Name"
                    value={currentProduct.prodName || ''}
                    onChange={handleChange}
                    required
                  />
                  <input
                    className="form-control mb-2"
                    name="prodDesc"
                    placeholder="Description"
                    value={currentProduct.prodDesc || ''}
                    onChange={handleChange}
                  />
                  <input
                    className="form-control mb-2"
                    name="prodCat"
                    placeholder="Category"
                    value={currentProduct.prodCat || ''}
                    onChange={handleChange}
                  />
                  <input
                    className="form-control mb-2"
                    name="make"
                    placeholder="Make"
                    value={currentProduct.make || ''}
                    onChange={handleChange}
                  />
                  <input
                    type="number"
                    className="form-control mb-2"
                    name="availabilityQty"
                    placeholder="Quantity"
                    value={currentProduct.availabilityQty ?? ''}
                    onChange={handleChange}
                  />
                  <input
                    type="number"
                    className="form-control mb-2"
                    name="price"
                    placeholder="Price"
                    value={currentProduct.price ?? ''}
                    onChange={handleChange}
                  />
                  <input
                    className="form-control mb-2"
                    name="uom"
                    placeholder="UOM"
                    value={currentProduct.uom || ''}
                    onChange={handleChange}
                  />
                  <input
                    type="number"
                    step="0.1"
                    className="form-control mb-2"
                    name="prodRating"
                    placeholder="Rating"
                    value={currentProduct.prodRating ?? ''}
                    onChange={handleChange}
                  />
                  <input
                    className="form-control mb-2"
                    name="imageUrl"
                    placeholder="Image URL"
                    value={currentProduct.imageUrl || ''}
                    onChange={handleChange}
                  />
                  <input
                    type="date"
                    className="form-control"
                    name="dateOfManufacture"
                    placeholder="Date of Manufacture"
                    value={currentProduct.dateOfManufacture || ''}
                    onChange={handleChange}
                  />
                </div>
                <div className="modal-footer">
                  <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary">
                    Save
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminProductPage;
