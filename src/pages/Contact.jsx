import React from "react";
import { motion } from "framer-motion";

const Contact = () => {
  return (
    <div className="bg-white min-h-screen py-12 px-4 md:px-16 lg:px-24">
      <div className="container mx-auto max-w-4xl">

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold text-center mb-10 text-gray-800"
        >
          Contact Us
        </motion.h1>

        <div className="grid md:grid-cols-2 gap-8">

          {/* Left Info */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100"
          >
            <h2 className="text-xl font-semibold mb-4">Get in Touch</h2>

            <p className="text-gray-600 mb-4">
              We'd love to hear from you!
            </p>

            <p className="text-gray-600 mb-2">📧 support@eshop.com</p>
            <p className="text-gray-600 mb-2">📞 +91 9876543210</p>
            <p className="text-gray-600">📍 India</p>
          </motion.div>

          {/* Form */}
         <motion.form
  initial={{ opacity: 0, x: 60 }}
  animate={{ opacity: 1, x: 0 }}
  transition={{ duration: 0.6 }}
  className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 space-y-4"
>

  <input
    type="text"
    placeholder="Your Name"
    className="w-full border border-gray-200 p-3 rounded-lg outline-none focus:outline-none focus:ring-0"
  />

  <input
    type="email"
    placeholder="Your Email"
    className="w-full border border-gray-200 p-3 rounded-lg outline-none focus:outline-none focus:ring-0"
  />

  <textarea
    rows="5"
    placeholder="Your Message"
    className="w-full border border-gray-200 p-3 rounded-lg outline-none focus:outline-none focus:ring-0 resize-none"
  ></textarea>

  <motion.button
    whileHover={{ scale: 1.08 }}
    whileTap={{ scale: 0.95 }}
    className="w-full bg-red-600 text-white py-3 hover:bg-red-700 "
  >
    Send Message
  </motion.button>

</motion.form>

        </div>

      </div>
    </div>
  );
};

export default Contact;