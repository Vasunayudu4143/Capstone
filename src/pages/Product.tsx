import React from "react";
function ProductPage()
{

    return(
        <div className="container my-4">
        <div className="row">
          {/* Product Image */}
          <div className="col-md-5 text-center">
            <img
              src="https://m.media-amazon.com/images/I/61Iz2yy2CKL._AC_SY450_.jpg"
              alt="Product"
              className="img-fluid border rounded"
              style={{ maxHeight: '450px', objectFit: 'contain' }}
            />
          </div>
  
          {/* Product Info */}
          <div className="col-md-7">
            <h3 className="mb-2">Apple iPhone 13 (128GB) - Blue</h3>
            <p className="text-muted mb-1">Brand: Apple</p>
            <div className="mb-2">
              ⭐⭐⭐⭐☆ (4.5/5) • <a href="#">5,328 ratings</a>
            </div>
  
            <hr />
  
            <h4 className="text-danger">₹69,999</h4>
            <p className="text-success">Inclusive of all taxes</p>
            <p>
              <strong>Offers:</strong> Bank offers available • EMI options • Free delivery
            </p>
  
            <hr />
  
            <p>
              The iPhone 13 features a sleek design, A15 Bionic chip, dual-camera system, and 5G connectivity.
              This variant comes with 128GB storage and a stunning Blue finish.
            </p>
  
            <ul>
              <li>6.1-inch Super Retina XDR display</li>
              <li>12MP dual-camera system with Night mode</li>
              <li>Battery life: Up to 19 hours video playback</li>
              <li>Water resistant (IP68)</li>
            </ul>
  
            <hr />
  
            {/* Buttons */}
            <div className="d-grid gap-2 d-md-block">
              <button className="btn btn-warning me-2">Add to Cart</button>
              <button className="btn btn-danger">Buy Now</button>
            </div>
          </div>
        </div>
      </div>
    )
}

export default ProductPage;