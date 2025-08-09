import React, { useState, useEffect } from 'react'

const App = () => {
  // State to manage the open/closed state of the mobile menu
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  // State for the main product image
  const [mainImageIndex, setMainImageIndex] = useState(0);

  // State to control the visibility of the image lightbox
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  // State for the cart dropdown
  const [isCartDropdownOpen, setIsCartDropdownOpen] = useState(false);

  // State to manage the items in the cart
  const [cartItems, setCartItems] = useState([]);

  // State to manage the quantity of the item to add to cart
  const [itemQuantity, setItemQuantity] = useState(0);

  // Use local paths for images, referencing them from the public folder
  const mainImages = [
    '/image-product-1.jpg',
    '/image-product-2.jpg',
    '/image-product-3.jpg',
    '/image-product-4.jpg',
  ];
  const thumbnails = [
    '/image-product-1-thumbnail.jpg',
    '/image-product-2-thumbnail.jpg',
    '/image-product-3-thumbnail.jpg',
    '/image-product-4-thumbnail.jpg',
  ];

  // This useEffect hook handles the body overflow by adding a CSS class.
  // We're now also using overscroll-behavior-y: contain to ensure a robust fix
  // for mobile devices.
  useEffect(() => {
    if (isMenuOpen || isCartDropdownOpen || isLightboxOpen) {
      document.body.classList.add('overflow-hidden');
    } else {
      document.body.classList.remove('overflow-hidden');
    }
    // Cleanup function to ensure the class is removed when the component unmounts
    return () => {
      document.body.classList.remove('overflow-hidden');
    };
  }, [isMenuOpen, isCartDropdownOpen, isLightboxOpen]);

  // Function to handle moving to the previous image
  const handlePrevious = () => {
    setMainImageIndex((prevIndex) => (prevIndex === 0 ? mainImages.length - 1 : prevIndex - 1));
  };

  // Function to handle moving to the next image
  const handleNext = () => {
    setMainImageIndex((prevIndex) => (prevIndex === mainImages.length - 1 ? 0 : prevIndex + 1));
  };

  // Function to add an item to the cart
  const handleAddToCart = () => {
    if (itemQuantity === 0) {
      // Don't add to cart if quantity is 0
      return;
    }
    
    const productName = 'Fall Limited Edition Sneakers';
    const productPrice = 125.00;
    const productImage = '/image-product-1-thumbnail.jpg';

    // Check if the item is already in the cart
    const existingItem = cartItems.find(item => item.name === productName);
    if (existingItem) {
      // If it exists, update the quantity
      setCartItems(cartItems.map(item =>
        item.name === productName ? { ...item, quantity: item.quantity + itemQuantity } : item
      ));
    } else {
      // If not, add the new item with the selected quantity
      setCartItems([...cartItems, {
        name: productName,
        price: productPrice,
        image: productImage,
        quantity: itemQuantity
      }]);
    }
    
    // Reset the quantity counter
    setItemQuantity(0);
  };
  
  // Function to increment the quantity, not exceeding 1
  const handleIncrement = () => {
    setItemQuantity((prevQuantity) => (prevQuantity < 1 ? prevQuantity + 1 : prevQuantity));
  };
  
  // Function to decrement the quantity, not going below 0
  const handleDecrement = () => {
    setItemQuantity((prevQuantity) => (prevQuantity > 0 ? prevQuantity - 1 : prevQuantity));
  };

  // Function to calculate the total price of the cart
  const calculateTotal = () => {
    return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0).toFixed(2);
  };
  
  // Function to remove an item from the cart
  const handleRemoveFromCart = (itemName) => {
    setCartItems(cartItems.filter(item => item.name !== itemName));
  };

  return (
    <div className='font-inter'>
      {/* CSS to import the Inter font and apply it globally */}
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;700&display=swap');
          .font-inter {
            font-family: 'Inter', sans-serif;
          }
          /* This class is applied to the body element via the useEffect hook */
          body.overflow-hidden {
            overflow: hidden;
            overscroll-behavior-y: contain;
          }
        `}
      </style>
      
      {/* The main navigation container. */}
      <nav className='bg-white py-6 px-4 md:px-20 flex justify-between items-center border-b border-gray-200'>

        {/* Left side: Logo and navigation links */}
        <div className='flex items-center space-x-4 md:space-x-12'>
          {/* Mobile hamburger menu icon - visible on small screens only */}
          <button onClick={() => setIsMenuOpen(true)} className="md:hidden text-gray-600">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>

          {/* Logo */}
          <div><img src="/logo.svg" alt="LOGO" className='h-6 md:h-8' /></div>

          {/* Desktop Navigation Links - hidden on small screens */}
          <ul className="hidden md:flex space-x-8 h-full">
            <li className='relative group'>
              <a href="/" className="text-gray-600 transition-colors duration-300">Collections</a>
              <div className="absolute inset-x-0 -bottom-4 h-1 bg-orange-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
            </li>
            <li className='relative group'>
              <a href="/about" className="text-gray-600 transition-colors duration-300">Men</a>
              <div className="absolute inset-x-0 -bottom-4 h-1 bg-orange-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
            </li>
            <li className='relative group'>
              <a href="/contact" className="text-gray-600 transition-colors duration-300">Women</a>
              <div className="absolute inset-x-0 -bottom-4 h-1 bg-orange-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
            </li>
            <li className='relative group'>
              <a href="/contact" className="text-gray-600 transition-colors duration-300">About</a>
              <div className="absolute inset-x-0 -bottom-4 h-1 bg-orange-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
            </li>
            <li className='relative group'>
              <a href="/contact" className="text-gray-600 transition-colors duration-300">Contact</a>
              <div className="absolute inset-x-0 -bottom-4 h-1 bg-orange-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
            </li>
          </ul>
        </div>

        {/* Right side: Icons and avatar */}
        <div className='flex items-center space-x-6 md:space-x-10 relative'>
          <button onClick={() => setIsCartDropdownOpen(!isCartDropdownOpen)} className="relative p-1">
            <img src="/icon-cart.svg" alt="Cart" className='h-5 md:h-6' />
            {cartItems.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-orange-500 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">
                {cartItems.length}
              </span>
            )}
          </button>
          <a href="/Avatar" className="text-blue-500 hover:text-orange">
            <img src="/image-avatar.png" alt="AVATAR" className='h-8 w-8 rounded-full border-2 border-transparent hover:border-orange-500 transition-colors duration-300' />
          </a>
        </div>
      </nav>

      {/* Cart Dropdown and Overlay */}
      {isCartDropdownOpen && (
        <>
          {/* Click-away overlay to close the cart */}
          <div className="fixed inset-0 z-40" onClick={() => setIsCartDropdownOpen(false)}></div>
          
          {/* The cart dropdown itself */}
          <div className="absolute right-4 md:right-20 top-20 mt-2 w-80 bg-white rounded-lg shadow-2xl z-50">
            <div className="flex justify-between items-center p-4 border-b">
              <h3 className="font-bold text-gray-800">Cart</h3>
              <button onClick={() => setIsCartDropdownOpen(false)} className="text-gray-400 hover:text-gray-600">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="p-4">
              {cartItems.length === 0 ? (
                <p className="text-gray-500 text-center py-8">Your cart is empty.</p>
              ) : (
                <>
                  <div className="space-y-4">
                    {cartItems.map((item, index) => (
                      <div key={index} className="flex items-center space-x-4">
                        <img src={item.image} alt={item.name} className="w-12 h-12 rounded-md" />
                        <div className="flex-grow">
                          <p className="text-gray-600">{item.name}</p>
                          <p className="text-gray-500">
                            ${item.price.toFixed(2)} x {item.quantity} 
                            <span className="font-bold text-gray-800"> ${ (item.price * item.quantity).toFixed(2) }</span>
                          </p>
                        </div>
                        <button onClick={() => handleRemoveFromCart(item.name)} className="text-gray-400 hover:text-gray-600">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 flex justify-between items-center text-lg font-bold">
                    <span>Total:</span>
                    <span>${calculateTotal()}</span>
                  </div>
                  <button className="mt-4 w-full bg-orange-500 text-white font-bold py-3 rounded-lg hover:bg-orange-600 transition-colors duration-300">
                    Checkout
                  </button>
                </>
              )}
            </div>
          </div>
        </>
      )}

      {/* Main Content Section */}
      <main className="container mx-auto mt-16 p-4">
        <div className="flex flex-col md:flex-row items-center justify-center md:space-x-16">
          
          {/* Left-hand side: Product Images */}
          <div className="md:w-1/2">
            <img 
              src={mainImages[mainImageIndex]} 
              alt="Main Product" 
              className="w-full h-auto rounded-lg shadow-lg cursor-pointer"
              onClick={() => setIsLightboxOpen(true)}
            />
            <div className="flex justify-center mt-4 space-x-4">
              {thumbnails.map((thumbnail, index) => (
                <img 
                  key={index}
                  src={thumbnail}
                  alt={`Thumbnail ${index + 1}`}
                  onClick={() => setMainImageIndex(index)}
                  className={`w-20 h-20 rounded-lg cursor-pointer transition-opacity duration-300
                    ${mainImageIndex === index ? 'opacity-100 border-2 border-orange-500' : 'opacity-70 hover:opacity-100'}`}
                />
              ))}
            </div>
          </div>

          {/* Right-hand side: Product Details */}
          <div className="md:w-1/2 mt-8 md:mt-0 px-4 md:px-0">
            <h2 className="text-sm font-bold text-orange-500 uppercase tracking-widest">Sneaker Company</h2>
            <h1 className="text-4xl md:text-5xl font-bold mt-2">Fall Limited Edition Sneakers</h1>
            <p className="mt-6 text-gray-600 leading-relaxed">
              These low-profile sneakers are your perfect casual wear companion. Featuring a durable rubber outer sole, they'll withstand everything the weather can offer.
            </p>
            <div className="mt-6 flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <span className="text-3xl font-bold">$125.00</span>
                <span className="bg-orange-100 text-orange-500 font-bold px-3 py-1 rounded-full">50%</span>
              </div>
              <span className="text-gray-400 font-bold line-through">$250.00</span>
            </div>
            
            {/* Quantity Selector and Add to Cart Button */}
            <div className="mt-8 flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-4">
              {/* Quantity Selector */}
              <div className="flex items-center justify-between w-full md:w-auto bg-gray-100 rounded-lg py-2 px-4">
                <button onClick={handleDecrement} className="text-orange-500 font-bold text-xl px-2">
                  -
                </button>
                <span className="text-gray-800 font-bold px-6">{itemQuantity}</span>
                <button onClick={handleIncrement} className="text-orange-500 font-bold text-xl px-2">
                  +
                </button>
              </div>

              {/* Add to Cart Button */}
              <button 
                onClick={handleAddToCart}
                disabled={itemQuantity === 0}
                className={`w-full md:w-auto flex-grow flex items-center justify-center space-x-2 
                           bg-orange-500 text-white font-bold py-4 rounded-lg shadow-lg 
                           transition-colors duration-300
                           ${itemQuantity > 0 ? 'hover:bg-orange-600' : 'opacity-50 cursor-not-allowed'}`}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 fill-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.158 1.697.707 1.697H17.5M17 17a2 2 0 100 4 2 2 0 000-4zm-8 0a2 2 0 100 4 2 2 0 000-4z" />
                </svg>
                <span>Add to cart</span>
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-75 z-40 md:hidden" 
          onClick={() => setIsMenuOpen(false)}
        ></div>
      )}

      {/* Mobile Menu Panel */}
      <div 
        className={`fixed inset-y-0 left-0 w-3/4 bg-white p-6 transform transition-transform duration-300 z-50 md:hidden
          ${isMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}
      >
        <button onClick={() => setIsMenuOpen(false)} className="text-gray-600 mb-8">
            <img src="/icon-close.svg" alt="Close" className='h-6 w-6' />
        </button>
        <ul className="flex flex-col space-y-4 text-lg font-bold">
          <li><a href="/" className="text-gray-800">Collections</a></li>
          <li><a href="/about" className="text-gray-800">Men</a></li>
          <li><a href="/contact" className="text-gray-800">Women</a></li>
          <li><a href="/contact" className="text-gray-800">About</a></li>
          <li><a href="/contact" className="text-gray-800">Contact</a></li>
        </ul>
      </div>
      
      {/* Image Lightbox (visible on desktop) */}
      {isLightboxOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-75 z-50 flex items-center justify-center" 
          style={{ backdropFilter: 'blur(4px)' }}
        >
          <div className="relative">
            {/* Close button */}
            <button onClick={() => setIsLightboxOpen(false)} className="absolute -top-10 right-0 text-white hover:text-orange-500">
              <img src="/icon-close.svg" alt="Close" className='h-6 w-6' />
            </button>

            {/* Main image in lightbox */}
            <img 
              src={mainImages[mainImageIndex]} 
              alt="Product in Lightbox" 
              className="w-full max-w-xl h-auto rounded-lg"
            />
            
            {/* Navigation buttons */}
            <button 
              onClick={handlePrevious} 
              className="absolute left-0 top-1/2 transform -translate-y-1/2 -ml-6 bg-white rounded-full p-3 shadow-md hover:bg-gray-100"
            >
              <img src="/icon-previous.svg" alt="Previous" className='h-6 w-6' />
            </button>
            <button 
              onClick={handleNext} 
              className="absolute right-0 top-1/2 transform -translate-y-1/2 -mr-6 bg-white rounded-full p-3 shadow-md hover:bg-gray-100"
            >
              <img src="/icon-next.svg" alt="Next" className='h-6 w-6' />
            </button>
            
            {/* Thumbnails in lightbox */}
            <div className="flex justify-center mt-6 space-x-4">
              {thumbnails.map((thumbnail, index) => (
                <img 
                  key={index}
                  src={thumbnail}
                  alt={`Lightbox Thumbnail ${index + 1}`}
                  onClick={() => setMainImageIndex(index)}
                  className={`w-20 h-20 rounded-lg cursor-pointer transition-opacity duration-300
                    ${mainImageIndex === index ? 'opacity-100 border-2 border-orange-500' : 'opacity-70 hover:opacity-100'}`}
                />
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
