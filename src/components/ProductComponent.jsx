import React from "react";
import { useDispatch } from "react-redux";
import { addToCart } from "../redux/CartSlice";

export const ProductComponent = () => {

  const dispatch = useDispatch()


  const products = [
    {
      id: 1,
      name: "iPhone 15",
      price: 1200,
      color: "Blue",
      image:
        "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&q=80&w=600",
    },
    {
      id: 2,
      name: "iPad Air",
      price: 800,
      color: "Silver",
      image:
        "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&q=80&w=600",
    },
    {
      id: 3,
      name: "MacBook Air",
      price: 999,
      color: "Space Grey",
      image:
        "https://images.unsplash.com/photo-1517336714731-489689fd1ca4?auto=format&fit=crop&q=80&w=600",
    },
    {
      id: 4,
      name: "Apple Watch",
      price: 399,
      color: "Starlight",
      image:
        "https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&q=80&w=600",
    },
  ];

  return (
    <div className="container mx-auto p-6">
      {/* 1. Header Section (Outside the Grid) */}
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold text-gray-800">OUR PRODUCTS</h1>
        <p className="text-gray-500 mt-2">Check out the latest tech</p>
      </div>

      {/* 2. Grid Container (Row & Column Layout) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((pr) => {
          return (
            <div
              key={pr.id}
              className="group bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
            >
              {/* Image Section */}
              <div className="relative aspect-square overflow-hidden bg-gray-100">
                <img
                  src={pr.image}
                  alt={pr.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />

                {/* Quick View Overlay */}
                <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center p-4">
                  <button className="w-full bg-white/90 backdrop-blur-sm text-gray-900 py-2 rounded-lg font-semibold text-sm shadow-sm translate-y-4 group-hover:translate-y-0 transition-transform cursor-pointer">
                    Quick View
                  </button>
                </div>
              </div>

              {/* Content Section */}
              <div className="p-5">
                <div className="flex justify-between items-start mb-1">
                  <h3 className="text-lg font-bold text-gray-900 leading-tight">
                    {pr.name}
                  </h3>
                  <span className="text-primary font-bold text-lg">
                    ${pr.price}
                  </span>
                </div>

                <p className="text-sm text-gray-500 mb-4">
                  Color:{" "}
                  <span className="text-gray-900 font-medium">{pr.color}</span>
                </p>

                <button onClick={()=>{dispatch(addToCart(pr))}} className="w-full bg-black text-white py-3 rounded-xl font-bold transition-all hover:opacity-90 active:scale-95 cursor-pointer">
                  Add to Cart
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
