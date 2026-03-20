import React from "react";
import { motion } from "framer-motion";

const About = () => {
  return (
    <div className="bg-white min-h-screen py-12 px-4 md:px-16 lg:px-24">
      <div className="container mx-auto">

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold text-center mb-10 text-gray-800"
        >
          About Us
        </motion.h1>

        {/* Main Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="bg-white border border-gray-100 rounded-2xl p-8"
        >
          <p className="text-gray-600 text-lg mb-6 leading-relaxed">
            Welcome to <span className="text-red-600 font-semibold">E-Shop</span>, 
            your one-stop destination for all your shopping needs. We are committed 
            to providing a seamless and enjoyable online shopping experience with a 
            wide range of high-quality products across multiple categories. Our goal 
            is to make shopping simple, fast, and reliable for everyone, whether you're 
            browsing for daily essentials or exploring the latest trends.
          </p>

          <p className="text-gray-600 text-lg mb-6 leading-relaxed">
            We focus on delivering value through carefully selected products, 
            secure payment options, and timely delivery services. Customer 
            satisfaction is at the heart of everything we do.
          </p>

          <p className="text-gray-600 text-lg leading-relaxed">
            With a passion for innovation and user experience, we continuously 
            improve our platform to serve you better every day.
          </p>
        </motion.div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-6 mt-12">

          {[ "🚀 Fast Delivery", "💰 Best Prices", "🔒 Secure Payment" ].map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15 }}
              whileHover={{ scale: 1.05 }}
              className="bg-white border border-gray-100 p-6 rounded-xl text-center cursor-pointer"
            >
              <h3 className="font-semibold text-lg mb-2">{item}</h3>
              <p className="text-gray-500 text-sm">
                Experience smooth and reliable service designed for your convenience.
              </p>
            </motion.div>
          ))}

        </div>

      </div>
    </div>
  );
};

export default About;