import React, { useEffect } from 'react'
import ProductCard from '../components/ProductCard';
import { useDispatch, useSelector } from "react-redux";
import { setProducts } from "../redux/productSlice";
import { mockData } from '../assets/mockData';
import { motion } from "framer-motion";

const Shop = () => {

  const dispatch = useDispatch();
  const products = useSelector(state => state.product);

  useEffect(() => {
    dispatch(setProducts(mockData));
  }, []);

  return (

    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="mx-auto py-12 px-4 md:px-16 lg:px-8"
    >

      {/* Title Animation */}
      <motion.h2 
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-3xl font-bold mb-8 text-center"
      >
        Shop Our Products
      </motion.h2>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6 cursor-pointer">

        {products.products.map((product, index) => (

          <motion.div
            key={index}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.08 }}
            whileHover={{ scale: 1.05 }}
            className="transition-all duration-300"
          >
            <ProductCard product={product} />
          </motion.div>

        ))}

      </div>

    </motion.div>
  )
}

export default Shop;