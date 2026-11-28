import React from "react";
import { Link } from "react-router";

const Products = ({ product }) => {
  return (
    <>
      <div className="bg-surface border border-border rounded-base overflow-hidden flex flex-col">
        {/* Product Image Area */}
        <div className="aspect-square bg-bg/70 border-b border-border flex items-center justify-center">
          {product.images.length > 0 ? (
            <img
              src={product.images[0].image_url}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          ) : (
            <span className="text-xs text-muted">images[0]</span>
          )}
        </div>

        {/* Product Details */}
        <div className="p-4 flex-1 flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-semibold text-text">{product.name}</h3>
            <p className="text-xs text-muted mt-0.5">{product.category.name}</p>
          </div>

          <div className="mt-4">
            <p className="text-sm font-semibold text-text">{product.price}</p>
            <Link
              to={`/products/${product._id}`}
              className="inline-block text-xs font-medium text-link hover:underline mt-2"
            >
              View Details
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default Products;
