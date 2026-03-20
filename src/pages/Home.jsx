import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { Categories, mockData } from "../assets/mockData";
import HeroImage from "../images/hero.jpg";
import InfoSection from "../components/InfoSection";
import CategorySection from "../components/CategorySection";
import { useDispatch, useSelector } from "react-redux";
import { setProducts } from "../redux/productSlice";
import ProductCard from "../components/ProductCard";
import { motion } from "framer-motion";

const Home = () => {

  const dispatch = useDispatch();
  const products = useSelector(state => state.product);

  useEffect(() => {
    dispatch(setProducts(mockData));
  }, []);

  return (
    <div>

      <div className="bg-white mt-2 px-4 md:px-16 lg:px-24">

        <div className="container mx-auto py-4 flex flex-col md:flex-row gap-4">

          {/* LEFT CATEGORY */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="w-full md:w-3/12"
          >
            <div className="bg-red-600 text-white text-xs font-bold px-2 py-2.5">
              SHOP BY CATEGORIES
            </div>

            <ul className="space-y-4 bg-gray-100 p-3 border">
              {Categories.map((category, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                  className="text-sm font-medium cursor-pointer"
                >
                  <Link 
                    to={`/shop?category=${category}`}
                    className="flex items-center w-full"
                  >
                    <div className="w-2 h-2 border border-red-500 rounded-full mr-2"></div>
                    {category}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* HERO SECTION */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7 }}
            className="w-full md:w-9/12 mt-8 md:mt-0 h-96 relative overflow-hidden rounded-xl"
          >
            <img 
              src={HeroImage} 
              alt="" 
              className="h-full w-full object-cover hover:scale-105 transition duration-700"
            />

            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="absolute top-16 left-8"
            >
              <h2 className="text-3xl font-bold text-white drop-shadow-lg">
                Welcome to E_SHOP
              </h2>

              <p className="text-xl mt-2.5 font-bold text-white">
                MILLIONS+ PRODUCTS
              </p>

              <Link to="/shop">
                <motion.button 
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-red-600 px-8 py-2 text-white mt-4 shadow-lg hover:bg-red-700"
                >
                  SHOP NOW
                </motion.button>
              </Link>
            </motion.div>

          </motion.div>
        </div>

        {/* Sections */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <InfoSection />
          <CategorySection />
        </motion.div>

        {/* TOP PRODUCTS */}
        <div className="container mx-auto py-12">
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-2xl font-bold mb-6 text-center"
          >
            Top Products
          </motion.h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6 cursor-pointer">
            {products.products.slice(0, 5).map((product, index) => (
              
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.15 }}
                whileHover={{ scale: 1.05 }}
              >
                <ProductCard product={product} />
              </motion.div>

            ))}
          </div>
        </div>

      </div>

    </div>
  );
};

export default Home;