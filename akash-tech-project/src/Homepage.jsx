import React, { useState, useEffect } from "react";
import { products, categories } from "./data/products";

// Automatic detailed specifications generator for every device
function getProductSpecifications(product) {
  if (product.specs) return product.specs;

  const baseSpecs = {
    Brand: product.brand,
    Model: product.name,
    Category: product.category,
    "Customer Rating": `${product.rating} / 5.0 ★`,
    "In The Box": `${product.name}, Charging Cable, User Manual, Warranty Card`,
    Warranty: "1 Year Manufacturer Official Warranty",
  };

  const categorySpecific = {
    Mobiles: {
      Display: "6.7-inch Super Retina / AMOLED 120Hz LTPO Display",
      Processor: "Flagship Octa-Core 5G Chipset",
      "RAM & Storage": "8GB / 12GB RAM • 256GB / 512GB UFS Storage",
      Camera: "Pro Triple Rear Camera with OIS + 4K 60fps Video",
      Battery: "5000mAh All-Day Battery with Fast Charging",
      Network: "Dual SIM 5G, Wi-Fi 6E/7, Bluetooth 5.3, NFC, USB-C",
    },
    Laptops: {
      Processor: "Latest Gen Multi-Core High-Performance CPU",
      "Memory & Storage": "16GB DDR5 / Unified RAM • 512GB / 1TB NVMe SSD",
      Display: "14-inch / 15.6-inch Anti-Glare High Refresh Rate Display",
      Graphics: "Integrated / Dedicated NVIDIA GeForce RTX Graphics",
      "Battery & Charging": "Up to 12–18 Hours Backup with Fast Adapter",
      Ports: "Thunderbolt / USB-C, USB 3.2, HDMI, 3.5mm Audio Jack",
    },
    Audio: {
      "Driver Unit": "Custom High-Excursion Dynamic Audio Drivers",
      Connectivity: "Bluetooth 5.3 with Multipoint Pairing",
      "Noise Control": "Active Noise Cancellation (ANC) & Transparency Mode",
      "Battery Life": "Up to 30 Hours Playback with Quick Charge",
      "Water Resistance": "IPX5 / IP67 Dust & Splash Resistant",
      Microphone: "Built-in HD Voice Isolation Microphones",
    },
    Tablets: {
      Display: "11-inch / 12.4-inch High-Resolution Liquid / AMOLED Display",
      Processor: "Desktop-Class Multi-Core Tablet Chipset",
      "Stylus Support": "Supports Magnetic Stylus & Magic Keyboard",
      Speakers: "Quad Stereo Speakers with Dolby Atmos",
      Battery: "Up to 10–14 Hours Video & Productivity Backup",
    },
    Gaming: {
      Resolution: "Up to 4K Ultra HD @ 120fps HDR Output",
      Storage: "Ultra-High-Speed Custom NVMe SSD",
      Audio: "3D Spatial Tempest Surround Audio",
      Controller: "Haptic Feedback & Adaptive Trigger Wireless Controller",
    },
    Monitors: {
      "Panel Type": "IPS / Curved VA Anti-Glare Gaming & Creator Panel",
      "Refresh Rate": "165Hz / 180Hz Ultra-Smooth Refresh Rate",
      "Response Time": "1ms GtG Low Motion Blur",
      "Color Gamut": "99% sRGB / DCI-P3 Wide Color Accuracy",
      Connectivity: "HDMI 2.1, DisplayPort 1.4, USB Hub, Audio Out",
    },
    "Smart TVs": {
      Resolution: "4K Ultra HD (3840 × 2160) HDR10+ & Dolby Vision",
      "Smart OS": "Google TV / Tizen / webOS with Voice Remote",
      Sound: "30W–40W Dolby Atmos Cinematic Speakers",
      Connectivity: "3× HDMI (eARC), 2× USB, Dual-Band Wi-Fi, Bluetooth",
    },
    Cameras: {
      Sensor: "High-Resolution CMOS Sensor with Advanced Image Processor",
      "Video Recording": "4K 30p / 60p HDR Uncropped Video Recording",
      Autofocus: "Real-Time Eye & Subject Tracking Autofocus",
      Connectivity: "Wi-Fi, Bluetooth, USB-C, Micro HDMI, SD UHS-II Slot",
    },
    Wearables: {
      Display: "Always-On Retina / AMOLED Sapphire Crystal Display",
      Sensors: "Heart Rate, SpO2 Blood Oxygen, ECG, Sleep & Stress Monitor",
      "Water Resistance": "5ATM / IP68 Swimproof & Dust Resistant",
      Navigation: "Built-in Multi-Band GPS & Workout Tracking",
    },
    "Smart Home": {
      "Voice Assistant": "Hands-Free Far-Field Smart Voice Recognition",
      Connectivity: "Dual-Band Wi-Fi, Bluetooth Low Energy, Matter Smart Hub",
      Audio: "360° Room-Filling Crisp Directional Speaker",
    },
    Accessories: {
      Build: "Premium Ergonomic & Durable Matte Finish",
      Compatibility: "Windows, macOS, iPadOS, Android & Linux",
      Connectivity: "Plug & Play USB-C / Wireless Bluetooth 5.3",
    },
  };

  return {
    ...baseSpecs,
    ...(categorySpecific[product.category] || {}),
  };
}

function ProductCard({ product, onOpenProduct, onAddToCart }) {
  return (
    <div className="product-card">
      <div className="product-image" onClick={() => onOpenProduct(product)}>
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          onError={(e) => {
            e.currentTarget.src =
              "https://images.unsplash.com/photo-1518770660439-4636190af475?w=600";
          }}
        />
        <span className="rating-badge">★ {product.rating}</span>
      </div>
      <div className="card-body">
        <p className="product-brand">
          {product.brand} • {product.category}
        </p>
        <h3 onClick={() => onOpenProduct(product)}>{product.name}</h3>
        <h2>₹{product.price.toLocaleString("en-IN")}</h2>
      </div>
      <div className="card-actions">
        <button onClick={() => onAddToCart(product, 1)}>Add to Cart</button>
        <button className="view-button" onClick={() => onOpenProduct(product)}>
          View Details
        </button>
      </div>
    </div>
  );
}

function HomePage() {
  const [activePage, setActivePage] = useState("home");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedBrand, setSelectedBrand] = useState("All");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [detailsQty, setDetailsQty] = useState(1);
  const [search, setSearch] = useState("");
  const [toastMsg, setToastMsg] = useState("");

  // Persistent Cart
  const [cartItems, setCartItems] = useState(() => {
    const saved = localStorage.getItem("akash_cart");
    return saved ? JSON.parse(saved) : [];
  });

  // Persistent Orders
  const [orders, setOrders] = useState(() => {
    const saved = localStorage.getItem("akash_orders");
    return saved ? JSON.parse(saved) : [];
  });

  // Real Location State
  const [locationText, setLocationText] = useState(() => {
    return localStorage.getItem("akash_location") || "Select Delivery Location";
  });
  const [detectingLoc, setDetectingLoc] = useState(false);

  // Checkout Form State
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("UPI / PhonePe / GPay");

  useEffect(() => {
    localStorage.setItem("akash_cart", JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    localStorage.setItem("akash_orders", JSON.stringify(orders));
  }, [orders]);

  function showToast(msg) {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(""), 3000);
  }

  // Real Browser Geolocation + Reverse Geocoding
  function detectRealLocation() {
    if (!navigator.geolocation) {
      showToast("Geolocation is not supported by your browser.");
      return;
    }

    setDetectingLoc(true);
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        try {
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`
          );
          const data = await res.json();
          const addr = data.address || {};
          const area =
            addr.suburb || addr.neighbourhood || addr.road || addr.town || "";
          const city = addr.city || addr.state_district || addr.state || "";
          const postcode = addr.postcode || "";

          const formattedShort =
            [city, postcode].filter(Boolean).join(" - ") || "Location Detected";
          const formattedFull =
            data.display_name ||
            [area, city, postcode].filter(Boolean).join(", ");

          setLocationText(formattedShort);
          setDeliveryAddress(formattedFull);
          localStorage.setItem("akash_location", formattedShort);
          showToast(`Location updated: ${formattedShort}`);
        } catch {
          const coordsStr = `Lat: ${latitude.toFixed(4)}, Lng: ${longitude.toFixed(4)}`;
          setLocationText(coordsStr);
          setDeliveryAddress(coordsStr);
          showToast("GPS coordinates detected!");
        } finally {
          setDetectingLoc(false);
        }
      },
      () => {
        setDetectingLoc(false);
        showToast(
          "Location permission denied. Please allow location access in browser."
        );
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  }

  const availableBrands = [
    "All",
    ...new Set(
      products
        .filter(
          (p) => selectedCategory === "All" || p.category === selectedCategory
        )
        .map((p) => p.brand)
    ),
  ];

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      selectedCategory === "All" || product.category === selectedCategory;

    const matchesBrand =
      selectedBrand === "All" || product.brand === selectedBrand;

    const query = search.trim().toLowerCase();
    if (!query) return matchesCategory && matchesBrand;

    const searchableText =
      `${product.name} ${product.brand} ${product.category} ${product.description}`.toLowerCase();
    const keywords = query.split(/\s+/);
    const matchesSearch = keywords.every((word) => searchableText.includes(word));

    return matchesCategory && matchesBrand && matchesSearch;
  });

  function openCategory(category) {
    setSelectedCategory(category);
    setSelectedBrand("All");
    setSearch("");
    setActivePage("products");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function openProduct(product) {
    setSelectedProduct(product);
    setDetailsQty(1);
    setActivePage("details");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function addToCart(product, quantityToAdd = 1, redirectToCart = false) {
    setCartItems((prevItems) => {
      const existingIndex = prevItems.findIndex(
        (item) => item.id === product.id
      );
      if (existingIndex > -1) {
        return prevItems.map((item, idx) =>
          idx === existingIndex
            ? { ...item, qty: item.qty + quantityToAdd }
            : item
        );
      }
      return [...prevItems, { ...product, qty: quantityToAdd }];
    });

    showToast(`✓ ${quantityToAdd} × ${product.name} added to cart`);

    if (redirectToCart) {
      setActivePage("cart");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function updateQty(productId, delta) {
    setCartItems((prevItems) =>
      prevItems
        .map((item) =>
          item.id === productId ? { ...item, qty: item.qty + delta } : item
        )
        .filter((item) => item.qty > 0)
    );
  }

  function deleteCartItem(productId) {
    setCartItems((prevItems) =>
      prevItems.filter((item) => item.id !== productId)
    );
  }

  const totalItemCount = cartItems.reduce((sum, item) => sum + item.qty, 0);
  const totalCartPrice = cartItems.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  function handleRealPlaceOrder(e) {
    e.preventDefault();
    if (
      !customerName.trim() ||
      !customerPhone.trim() ||
      !deliveryAddress.trim()
    ) {
      showToast("Please fill Name, Phone Number, and Delivery Address.");
      return;
    }

    const newOrder = {
      orderId: "ATS-" + Math.floor(100000 + Math.random() * 900000),
      date: new Date().toLocaleString("en-IN", {
        dateStyle: "medium",
        timeStyle: "short",
      }),
      customerName,
      customerPhone,
      deliveryAddress,
      paymentMethod,
      items: cartItems,
      totalAmount: totalCartPrice,
      status: "Confirmed & Preparing for Dispatch",
    };

    setOrders((prev) => [newOrder, ...prev]);
    setCartItems([]);
    setActivePage("orders");
    showToast(`🎉 Order ${newOrder.orderId} placed successfully!`);
  }

  function handleProceedOrder(orderId) {
    setOrders((prevOrders) =>
      prevOrders.map((order) =>
        order.orderId === orderId
          ? { ...order, status: "Proceeded to Shipping" }
          : order
      )
    );
    showToast(`✓ Order #${orderId} proceeded to shipping.`);
  }

  function handleCancelOrder(orderId) {
    setOrders((prevOrders) =>
      prevOrders.map((order) =>
        order.orderId === orderId
          ? { ...order, status: "Order Cancelled" }
          : order
      )
    );
    showToast(`Order #${orderId} has been cancelled.`);
  }

  function handleRemoveOrder(orderId) {
    setOrders((prevOrders) =>
      prevOrders.filter((order) => order.orderId !== orderId)
    );
    showToast(`Order #${orderId} removed from history.`);
  }

  const productSpecs = selectedProduct
    ? getProductSpecifications(selectedProduct)
    : {};

  return (
    <div>
      {toastMsg && <div className="toast-banner">{toastMsg}</div>}

      {/* NAVBAR */}
      <nav className="navbar">
        <div className="nav-left">
          <h2 onClick={() => setActivePage("home")}>Akash Tech Store</h2>
          <button
            className="location-pill"
            onClick={detectRealLocation}
            title="Click to detect your live GPS location"
          >
            📍 {detectingLoc ? "Detecting GPS..." : locationText}
          </button>
        </div>

        <input
          className="search-box"
          type="text"
          placeholder="Search mobiles, laptops, headphones, PS5, Sony, Apple..."
          value={search}
          onChange={(e) => {
            const value = e.target.value;
            setSearch(value);
            if (value.trim() !== "") {
              setSelectedCategory("All");
              setSelectedBrand("All");
              if (activePage !== "products") {
                setActivePage("products");
              }
            }
          }}
        />

        <ul>
          <li>
            <button onClick={() => setActivePage("home")}>Home</button>
          </li>
          <li>
            <button onClick={() => openCategory("All")}>
              All Devices ({products.length})
            </button>
          </li>
          <li>
            <button onClick={() => setActivePage("orders")}>
              Orders ({orders.length})
            </button>
          </li>
          <li>
            <button
              className="nav-cart-btn"
              onClick={() => setActivePage("cart")}
            >
              🛒 Cart ({totalItemCount})
            </button>
          </li>
        </ul>
      </nav>

      {/* HOME PAGE */}
      {activePage === "home" && (
        <div>
          <section className="hero">
            <h1>Akash Tech Store</h1>
            <p>
              All Flagship Smartphones, Laptops, Audio, Gaming & Smart Electronics
              with Live GPS Delivery
            </p>
            <div className="hero-actions">
              <button onClick={() => openCategory("All")}>
                Explore All {products.length} Devices
              </button>
              <button className="hero-loc-btn" onClick={detectRealLocation}>
                📍 {detectingLoc ? "Detecting..." : "Set Live Delivery Location"}
              </button>
            </div>
          </section>

          <section className="category-section">
            <h1>Shop By Category</h1>
            <div className="category-container">
              {categories.slice(1).map((category) => (
                <button
                  className="category-button"
                  key={category}
                  onClick={() => openCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>
          </section>

          <section className="home-products">
            <h1>Trending Electronics</h1>
            <div className="product-container">
              {products.slice(0, 8).map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onOpenProduct={openProduct}
                  onAddToCart={addToCart}
                />
              ))}
            </div>
            <button onClick={() => openCategory("All")}>
              View All {products.length} Electronic Devices
            </button>
          </section>
        </div>
      )}

      {/* ALL PRODUCTS & SEARCH PAGE */}
      {activePage === "products" && (
        <section className="products-section">
          <h1>
            {search
              ? `Search Results for "${search}"`
              : `${selectedCategory} ${
                  selectedBrand !== "All" ? `• ${selectedBrand}` : "Electronics"
                }`}
          </h1>
          <h3>Showing {filteredProducts.length} devices</h3>

          <div className="category-container">
            {categories.map((category) => (
              <button
                key={category}
                className={`category-button ${
                  selectedCategory === category ? "active" : ""
                }`}
                onClick={() => openCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="brand-filter-bar">
            <span className="brand-filter-label">Filter by Company:</span>
            {availableBrands.map((brand) => (
              <button
                key={brand}
                className={`brand-chip ${
                  selectedBrand === brand ? "active" : ""
                }`}
                onClick={() => setSelectedBrand(brand)}
              >
                {brand}
              </button>
            ))}
          </div>

          <div className="product-container">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onOpenProduct={openProduct}
                onAddToCart={addToCart}
              />
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="empty-cart">
              No devices matched "{search}". Try searching another brand or
              category.
            </div>
          )}
        </section>
      )}

      {/* PRODUCT DETAILS PAGE WITH FULL SPECIFICATIONS & QUANTITY SELECTOR */}
      {activePage === "details" && selectedProduct && (
        <section className="details-section">
          <button
            className="back-button"
            onClick={() => setActivePage("products")}
          >
            ← Back to Products
          </button>

          <div className="details-card">
            <img
              src={selectedProduct.image}
              alt={selectedProduct.name}
              onError={(e) => {
                e.currentTarget.src =
                  "https://images.unsplash.com/photo-1518770660439-4636190af475?w=600";
              }}
            />
            <div>
              <p className="details-meta">
                {selectedProduct.brand} • {selectedProduct.category} • ★{" "}
                {selectedProduct.rating}
              </p>
              <h1>{selectedProduct.name}</h1>
              <h2>₹{selectedProduct.price.toLocaleString("en-IN")}</h2>
              <p className="details-desc">{selectedProduct.description}</p>

              <p className="delivery-est">
                🚚 Fast Delivery to: <strong>{locationText}</strong>
              </p>

              {/* QUANTITY SELECTOR + ADD TO CART (GOES TO CART) */}
              <div className="details-purchase-row">
                <div className="details-qty-box">
                  <span className="qty-label">Qty:</span>
                  <button
                    type="button"
                    onClick={() => setDetailsQty((q) => Math.max(1, q - 1))}
                  >
                    -
                  </button>
                  <span>{detailsQty}</span>
                  <button
                    type="button"
                    onClick={() => setDetailsQty((q) => q + 1)}
                  >
                    +
                  </button>
                </div>

                <button
                  className="details-add-btn"
                  onClick={() => addToCart(selectedProduct, detailsQty, true)}
                >
                  Add {detailsQty > 1 ? `${detailsQty} Items ` : ""}to Cart (₹
                  {(selectedProduct.price * detailsQty).toLocaleString("en-IN")}
                  )
                </button>
              </div>
            </div>
          </div>

          {/* FULL SPECIFICATIONS TABLE ON THE SAME PAGE */}
          <div className="specs-section-card">
            <h2>All Specifications — {selectedProduct.name}</h2>
            <div className="specs-table">
              {Object.entries(productSpecs).map(([specKey, specValue]) => (
                <div className="spec-row" key={specKey}>
                  <span className="spec-key">{specKey}</span>
                  <span className="spec-value">{specValue}</span>
                </div>
              ))}
            </div>
          </div>

          <h2 className="related-title">Related Devices</h2>
          <div className="product-container">
            {products
              .filter(
                (product) =>
                  product.category === selectedProduct.category &&
                  product.id !== selectedProduct.id
              )
              .map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onOpenProduct={openProduct}
                  onAddToCart={addToCart}
                />
              ))}
          </div>
        </section>
      )}

      {/* CART & REAL CHECKOUT PAGE */}
      {activePage === "cart" && (
        <section className="products-section">
          <h1>My Shopping Cart</h1>
          <h3>Total Items: {totalItemCount}</h3>

          {cartItems.length === 0 ? (
            <div className="empty-cart">
              <p>Your cart is empty!</p>
              <button
                className="checkout-button"
                style={{ marginTop: "16px" }}
                onClick={() => openCategory("All")}
              >
                Browse Devices
              </button>
            </div>
          ) : (
            <div className="cart-checkout-grid">
              <div className="cart-container">
                {cartItems.map((product) => (
                  <div
                    className="cart-item"
                    key={product.id}
                    onClick={() => openProduct(product)}
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      onError={(e) => {
                        e.currentTarget.src =
                          "https://images.unsplash.com/photo-1518770660439-4636190af475?w=600";
                      }}
                    />

                    <div className="cart-info">
                      <h3>{product.name}</h3>
                      <p>{product.brand}</p>
                      <p>
                        Unit Price: ₹{product.price.toLocaleString("en-IN")}
                      </p>
                      <h3>
                        Subtotal: ₹
                        {(product.price * product.qty).toLocaleString("en-IN")}
                      </h3>

                      <div
                        className="qty-controls"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <button onClick={() => updateQty(product.id, -1)}>
                          -
                        </button>
                        <span>{product.qty}</span>
                        <button onClick={() => updateQty(product.id, 1)}>
                          +
                        </button>
                      </div>
                    </div>

                    <button
                      className="delete-button"
                      onClick={(e) => {
                        e.stopPropagation();
                        deleteCartItem(product.id);
                      }}
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>

              {/* REAL DELIVERY & ORDER FORM */}
              <form className="checkout-panel" onSubmit={handleRealPlaceOrder}>
                <h2>Delivery & Checkout</h2>

                <label>Full Name *</label>
                <input
                  type="text"
                  placeholder="Enter your full name"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  required
                />

                <label>Mobile Number *</label>
                <input
                  type="tel"
                  placeholder="10-digit mobile number"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  required
                />

                <div className="address-label-row">
                  <label>Delivery Address *</label>
                  <button
                    type="button"
                    className="gps-mini-btn"
                    onClick={detectRealLocation}
                  >
                    📍 {detectingLoc ? "Locating..." : "Use Live GPS"}
                  </button>
                </div>
                <textarea
                  rows="3"
                  placeholder="House No, Street, Area, City, Pincode"
                  value={deliveryAddress}
                  onChange={(e) => setDeliveryAddress(e.target.value)}
                  required
                />

                <label>Payment Method</label>
                <select
                  value={paymentMethod}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                >
                  <option value="UPI / PhonePe / GPay">
                    UPI / PhonePe / GPay
                  </option>
                  <option value="Credit / Debit Card">
                    Credit / Debit Card
                  </option>
                  <option value="Cash on Delivery (COD)">
                    Cash on Delivery (COD)
                  </option>
                </select>

                <div className="bill-box">
                  <div>
                    <span>Items ({totalItemCount})</span>
                    <span>₹{totalCartPrice.toLocaleString("en-IN")}</span>
                  </div>
                  <div>
                    <span>Delivery Charges</span>
                    <span className="free-tag">FREE</span>
                  </div>
                  <div className="grand-total-row">
                    <span>Total Payable</span>
                    <span>₹{totalCartPrice.toLocaleString("en-IN")}</span>
                  </div>
                </div>

                <button type="submit" className="checkout-button full-width">
                  Confirm & Place Order
                </button>
              </form>
            </div>
          )}
        </section>
      )}

      {/* MY ORDERS PAGE */}
      {activePage === "orders" && (
        <section className="products-section">
          <h1>My Orders ({orders.length})</h1>
          <h3>Track, proceed, or cancel your placed orders</h3>

          {orders.length === 0 ? (
            <div className="empty-cart">
              No orders placed yet. Add devices to your cart and place an order!
            </div>
          ) : (
            <div className="orders-list">
              {orders.map((order) => {
                const isCancelled = order.status === "Order Cancelled";
                const isProceeded = order.status === "Proceeded to Shipping";

                return (
                  <div className="order-card" key={order.orderId}>
                    <div className="order-header">
                      <div>
                        <span className="order-id">Order #{order.orderId}</span>
                        <p className="order-date">Placed on {order.date}</p>
                      </div>
                      <span
                        className={`order-status-badge ${
                          isCancelled
                            ? "cancelled"
                            : isProceeded
                            ? "proceeded"
                            : ""
                        }`}
                      >
                        {order.status}
                      </span>
                    </div>

                    <div className="order-delivery-box">
                      <p>
                        <strong>Customer:</strong> {order.customerName} (
                        {order.customerPhone})
                      </p>
                      <p>
                        <strong>📍 Delivery Location:</strong>{" "}
                        {order.deliveryAddress}
                      </p>
                      <p>
                        <strong>💳 Payment:</strong> {order.paymentMethod}
                      </p>
                    </div>

                    <div className="order-items-mini">
                      {order.items.map((item) => (
                        <div key={item.id} className="order-mini-row">
                          <div className="order-item-left">
                            <img
                              src={item.image}
                              alt={item.name}
                              className="order-thumb"
                              onError={(e) => {
                                e.currentTarget.src =
                                  "https://images.unsplash.com/photo-1518770660439-4636190af475?w=600";
                              }}
                            />
                            <span>
                              {item.name} × {item.qty}
                            </span>
                          </div>
                          <span>
                            ₹{(item.price * item.qty).toLocaleString("en-IN")}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="order-footer-bar">
                      <div className="order-actions">
                        {!isCancelled && !isProceeded && (
                          <button
                            className="proceed-order-btn"
                            onClick={() => handleProceedOrder(order.orderId)}
                          >
                            Proceed
                          </button>
                        )}

                        {!isCancelled && (
                          <button
                            className="cancel-order-btn"
                            onClick={() => handleCancelOrder(order.orderId)}
                          >
                            Order Cancelled
                          </button>
                        )}

                        <button
                          className="remove-order-btn"
                          onClick={() => handleRemoveOrder(order.orderId)}
                        >
                          Remove
                        </button>
                      </div>

                      <div className="order-footer-total">
                        Total Paid: ₹{order.totalAmount.toLocaleString("en-IN")}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      )}
    </div>
  );
}

export default HomePage;